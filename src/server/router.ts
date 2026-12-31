/**
 * HTTP-роутер динамических кодов.
 *
 * Один и тот же обработчик работает и в serverless-функции Vercel, и в
 * локальном сервере (`npm run dev:api`), поэтому весь разбор запроса живёт
 * здесь, а не в платформенной обёртке.
 */
import { createHash } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import {
  ApiError,
  codeStats,
  createCode,
  deleteCode,
  handleScan,
  listCodes,
  normalizePayload,
  publicCode,
  requireOwner,
  updateCode,
} from "./codes";
import {
  AuthError,
  changePassword,
  confirmPasswordReset,
  endSession,
  login,
  loginWithGoogle,
  loginWithProvider,
  publicUser,
  requestPasswordReset,
  normalizeEmail,
  register,
  userBySession,
  validateEmail,
  validatePassword,
} from "./auth";
import type { CodeKind } from "./schema";
import { CODE_KINDS, SESSION_DAYS } from "./schema";
import { verifyLicense, type LicensePayload } from "./license";
import { sendResetEmail } from "./mail";
import {
  applyPayment,
  billingState,
  createInvoice,
  verifyWebhook,
} from "./billing";
import { isPeriod, isPlanId, priceFor } from "../shared/plans";
import { createStore, dayKey, type Store } from "./store";
import { renderEmptyQuery, renderSearchResults, searchSite } from "./search";
import { handleMcp, mcpHeaders, MCP_SERVER_CARD } from "./mcp";
import { handleA2A } from "./a2a";

type Env = Record<string, string | undefined>;

export type Handler = (req: IncomingMessage, res: ServerResponse) => Promise<void>;

/** Заголовок с лицензией. */
const LICENSE_HEADER = "x-qrix-license";

/** Cookie сессии: httponly, чтобы её не достал скрипт на странице. */
const SESSION_COOKIE = "qrix_session";

function readCookie(req: IncomingMessage, name: string): string {
  const raw = header(req, "cookie");
  if (!raw) return "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

/** Secure ставим всегда, кроме локальной разработки по http. */
function cookieFor(token: string, maxAge: number, host: string): string {
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
  ];
  if (!local) parts.push("Secure");
  return parts.join("; ");
}

/** Сколько кодов можно создать за час с одного адреса. */
const CREATE_LIMIT = 20;
/** Сколько запросов к API допускается за минуту. */
const API_LIMIT = 120;

/** Заголовки, которые нужны любому ответу сервиса. */
function securityHeaders(res: ServerResponse): void {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
}

function json(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    // API не должен попадать в сниппеты и не должен индексироваться
    "X-Robots-Tag": "noindex",
    "Content-Length": Buffer.byteLength(payload),
  });
  res.end(payload);
}

async function readJson(req: IncomingMessage, limit = 8192): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk as Buffer;
    size += buf.length;
    // тела больше 8 КБ здесь быть не может
    if (size > limit) throw new ApiError(413, "too_large", "Слишком большое тело запроса");
    chunks.push(buf);
  }
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as Record<string, unknown>;
  } catch {
    throw new ApiError(400, "bad_json", "Тело запроса — не JSON");
  }
}

/** Сырое тело запроса: нужно для проверки подписи вебхука. */
async function readText(req: IncomingMessage, limit = 32 * 1024): Promise<string> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk as Buffer;
    size += buf.length;
    if (size > limit) throw new ApiError(413, "too_large", "Слишком большое тело запроса");
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function header(req: IncomingMessage, name: string): string {
  const value = req.headers[name];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

/** Адрес клиента из заголовков прокси. Сам адрес нигде не сохраняется. */
function clientIp(req: IncomingMessage): string {
  const forwarded = header(req, "x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = header(req, "x-real-ip");
  if (real) return real;
  return req.socket.remoteAddress ?? "0.0.0.0";
}

/**
 * Хеш адреса с суточной солью: одного и того же человека можно отличить
 * в пределах дня, но восстановить адрес из базы нельзя.
 */
function visitorId(ip: string, salt: string, now = Date.now()): string {
  return createHash("sha256").update(`${salt}|${dayKey(now)}|${ip}`).digest("hex").slice(0, 24);
}

function baseUrlOf(req: IncomingMessage, env: Env): string {
  if (env.QR_BASE_URL) return env.QR_BASE_URL.replace(/\/+$/, "");
  const host = header(req, "x-forwarded-host") || header(req, "host") || "qr-ix.com";
  // локально схема http: иначе ссылка в разработке получится нерабочей
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
  const proto = header(req, "x-forwarded-proto") || (local ? "http" : "https");
  return `${proto}://${host}`;
}

function hostOf(value: string): string {
  try {
    return new URL(value).hostname;
  } catch {
    return "qr-ix.com";
  }
}

/** Проверенная лицензия из заголовка, если секрет настроен. */
function readLicense(req: IncomingMessage, env: Env): LicensePayload | undefined {
  const token = header(req, LICENSE_HEADER);
  if (!token) return undefined;
  const secret = env.QR_LICENSE_SECRET;
  // без секрета лицензии не проверяются: значит, платный режим ещё не включён
  if (!secret) return undefined;
  const check = verifyLicense(token, secret);
  if (!check.ok) {
    if (check.reason === "expired") {
      throw new ApiError(402, "license_expired", "Срок лицензии истёк");
    }
    throw new ApiError(402, "license_invalid", "Лицензия не подходит");
  }
  return check.payload;
}

function str(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

/** Тело запроса на мутацию должно быть JSON: простая защита от CSRF. */
function requireJson(req: IncomingMessage): void {
  const type = header(req, "content-type");
  if (req.method === "GET") return;
  if (!type.includes("application/json")) {
    throw new ApiError(415, "json_required", "Нужен Content-Type: application/json");
  }
}

/**
 * Собирает обработчик с привязанным хранилищем. Вызывается один раз на
 * холодный старт функции.
 */
export function createHandler(env: Env): Handler {
  const store: Store = createStore(env);
  const salt = env.QR_IP_SALT || "qrix-dev-salt";
  const selfHost = hostOf(env.QR_BASE_URL || "https://qr-ix.com");

  return async function handler(req, res) {
    securityHeaders(res);
    const method = req.method ?? "GET";
    const url = new URL(req.url ?? "/", "http://local");
    let path = url.pathname.replace(/\/+$/, "") || "/";

    // Vercel сохраняет исходный путь запроса при rewrite в функцию, поэтому
    // публичные адреса из vercel.json приводим к маршрутам API здесь же.
    if (path === "/.well-known/search") path = "/api/search";
    if (path === "/mcp") path = "/api/mcp";
    if (path === "/mcp/server-card") path = "/api/mcp-card";
    if (path === "/a2a") path = "/api/a2a";

    try {
      // --- редирект динамического кода ---------------------------------
      const scan = path.match(/^\/(?:api\/d|d)\/([A-Za-z0-9-]{1,64})$/);
      if (scan && method === "GET") {
        const slug = scan[1].toLowerCase();
        const limit = await store.rateLimit(`scan:${visitorId(clientIp(req), salt)}`, 120, 60);
        if (!limit.ok) {
          res.writeHead(429, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Too many requests");
          return;
        }

        const result = await handleScan(store, slug, {
          visitorId: visitorId(clientIp(req), salt),
          country: header(req, "x-vercel-ip-country") || undefined,
          userAgent: header(req, "user-agent"),
        });

        if (result.kind === "redirect") {
          res.writeHead(302, {
            Location: result.url,
            // сканы не кешируем: иначе счётчик врёт, а смену ссылки не видно
            "Cache-Control": "no-store, max-age=0",
            "X-Robots-Tag": "noindex, nofollow",
          });
          res.end();
          return;
        }
        if (result.kind === "page") {
          res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          });
          res.end(payloadPage(result.codeKind, result.payload, slug));
          return;
        }
        if (result.kind === "paused") {
          res.writeHead(410, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
          res.end(pausedPage());
          return;
        }
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(notFoundPage());
        return;
      }

      // --- API ----------------------------------------------------------
      if (path.startsWith("/api/")) {
        const ip = clientIp(req);
        const limit = await store.rateLimit(`api:${visitorId(ip, salt)}`, API_LIMIT, 60);
        if (!limit.ok) throw new ApiError(429, "rate_limited", "Слишком много запросов, подождите минуту");

        const base = baseUrlOf(req, env);
        const host = header(req, "x-forwarded-host") || header(req, "host") || "qr-ix.com";
        const token = readCookie(req, SESSION_COOKIE);
        const me = token ? await userBySession(store, token) : null;

        if (path === "/api/health" && method === "GET") {
          json(res, 200, {
            ok: true,
            store: store.kind,
            google: Boolean(env.GOOGLE_CLIENT_ID),
            github: Boolean(env.GITHUB_CLIENT_ID),
          });
          return;
        }

        // --- поиск по сайту для AI-агентов ----------------------------
        if (path === "/api/search" && (method === "GET" || method === "HEAD")) {
          const query = url.searchParams.get("q") ?? "";
          const rawLimit = Number(url.searchParams.get("limit") ?? "8");
          const limit = Number.isFinite(rawLimit) ? rawLimit : 8;
          const body = query.trim()
            ? renderSearchResults(query, searchSite(query, limit))
            : renderEmptyQuery();
          res.writeHead(200, {
            "Content-Type": "text/markdown; charset=utf-8",
            "Content-Length": Buffer.byteLength(body),
            "Cache-Control": "no-store",
            "Accept-Query": "q",
            "Access-Control-Allow-Origin": "*",
            "Vary": "Accept",
          });
          res.end(method === "HEAD" ? undefined : body);
          return;
        }

        // --- MCP-сервер над гайдами -----------------------------------
        if (path === "/api/a2a") {
          if (method === "GET") {
            res.writeHead(405, {
              "Content-Type": "application/json; charset=utf-8",
              "Allow": "POST",
            });
            res.end(JSON.stringify({ error: "Use POST for A2A JSON-RPC requests" }));
            return;
          }
          if (method !== "POST") {
            res.writeHead(405, { "Allow": "POST" });
            res.end();
            return;
          }
          const payload = await readJson(req, 64 * 1024);
          const result = handleA2A(payload);
          if (result.body === null) {
            res.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8" });
            res.end();
            return;
          }
          const body = JSON.stringify(result.body);
          res.writeHead(result.status, {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Content-Length": Buffer.byteLength(body),
          });
          res.end(body);
          return;
        }

        if (path === "/api/mcp-card" && method === "GET") {
          const body = JSON.stringify(MCP_SERVER_CARD);
          res.writeHead(200, {
            "Content-Type": "application/mcp-server-card+json; charset=utf-8",
            "Content-Length": Buffer.byteLength(body),
            "Cache-Control": "public, max-age=3600",
            "Access-Control-Allow-Origin": "*",
          });
          res.end(body);
          return;
        }

        if (path === "/api/mcp") {
          if (method === "OPTIONS") {
            res.writeHead(204, mcpHeaders());
            res.end();
            return;
          }
          if (method === "GET") {
            // SSE-поток сервер не предлагает: по спецификации это 405.
            const body = JSON.stringify({
              jsonrpc: "2.0",
              id: null,
              error: { code: -32000, message: "Use POST for MCP requests" },
            });
            res.writeHead(405, {
              ...mcpHeaders(),
              "Allow": "POST",
              "Content-Length": Buffer.byteLength(body),
            });
            res.end(body);
            return;
          }
          if (method !== "POST") {
            res.writeHead(405, { ...mcpHeaders(), "Allow": "POST, GET, OPTIONS" });
            res.end();
            return;
          }
          const payload = await readJson(req, 64 * 1024);
          const result = handleMcp(payload);
          if (result.body === null) {
            res.writeHead(result.status, mcpHeaders());
            res.end();
            return;
          }
          const body = JSON.stringify(result.body);
          res.writeHead(result.status, {
            ...mcpHeaders(),
            "Content-Length": Buffer.byteLength(body),
          });
          res.end(body);
          return;
        }

        // --- вход и регистрация -------------------------------------
        if (path === "/api/auth/register" && method === "POST") {
          requireJson(req);
          // перебор регистраций с одного адреса
          const rl = await store.rateLimit(`reg:${visitorId(ip, salt)}`, 10, 3600);
          if (!rl.ok) throw new ApiError(429, "reg_limited", "Слишком много попыток, подождите час");
          const body = await readJson(req);
          const email = validateEmail(str(body.email) ?? "");
          const password = validatePassword(str(body.password) ?? "");
          const result = await register(store, { email, password });
          res.setHeader("Set-Cookie", cookieFor(result.token, SESSION_DAYS * 86400, host));
          json(res, 201, { user: publicUser(result.user) });
          return;
        }

        if (path === "/api/auth/login" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          const email = normalizeEmail(str(body.email) ?? "");
          // защита от подбора: 10 попыток на адрес за 15 минут
          const rl = await store.rateLimit(`login:${email}:${visitorId(ip, salt)}`, 10, 900);
          if (!rl.ok) throw new ApiError(429, "login_limited", "Слишком много попыток входа");
          const result = await login(store, { email, password: str(body.password) ?? "" });
          res.setHeader("Set-Cookie", cookieFor(result.token, SESSION_DAYS * 86400, host));
          json(res, 200, { user: publicUser(result.user) });
          return;
        }

        if (path === "/api/auth/logout" && method === "POST") {
          requireJson(req);
          if (token) await endSession(store, token);
          res.setHeader("Set-Cookie", cookieFor("", 0, host));
          json(res, 200, { ok: true });
          return;
        }

        if (path === "/api/auth/me" && method === "GET") {
          if (!me) throw new ApiError(401, "unauthorized", "Нужен вход");
          json(res, 200, { user: publicUser(me) });
          return;
        }

        // --- Google OAuth --------------------------------------------
        if (path === "/api/auth/google" && method === "GET") {
          if (!env.GOOGLE_CLIENT_ID) {
            throw new ApiError(501, "google_off", "Вход через Google не настроен");
          }
          const state = randomState();
          const redirect = `${base}/api/auth/google/callback`;
          const target =
            "https://accounts.google.com/o/oauth2/v2/auth?" +
            new URLSearchParams({
              client_id: env.GOOGLE_CLIENT_ID,
              redirect_uri: redirect,
              response_type: "code",
              scope: "openid email profile",
              state,
              access_type: "online",
              prompt: "select_account",
            }).toString();
          res.writeHead(302, {
            Location: target,
            "Set-Cookie": `qrix_oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`,
            "Cache-Control": "no-store",
          });
          res.end();
          return;
        }

        if (path === "/api/auth/google/callback" && method === "GET") {
          const code = url.searchParams.get("code") ?? "";
          const state = url.searchParams.get("state") ?? "";
          const expected = readCookie(req, "qrix_oauth_state");
          if (!code || !state || !expected || state !== expected) {
            throw new ApiError(400, "oauth_state", "Сессия входа истекла, попробуйте снова");
          }
          if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
            throw new ApiError(501, "google_off", "Вход через Google не настроен");
          }
          const profile = await googleProfile(code, `${base}/api/auth/google/callback`, env);
          const result = await loginWithGoogle(store, profile);
          res.writeHead(302, {
            Location: `${base}/dynamic`,
            "Set-Cookie": cookieFor(result.token, SESSION_DAYS * 86400, host),
            "Cache-Control": "no-store",
          });
          res.end();
          return;
        }

        // --- GitHub OAuth -------------------------------------------
        if (path === "/api/auth/github" && method === "GET") {
          if (!env.GITHUB_CLIENT_ID) {
            throw new ApiError(501, "github_off", "Вход через GitHub не настроен");
          }
          const state = randomState();
          const redirect = `${base}/api/auth/github/callback`;
          const target =
            "https://github.com/login/oauth/authorize?" +
            new URLSearchParams({
              client_id: env.GITHUB_CLIENT_ID,
              redirect_uri: redirect,
              scope: "read:user user:email",
              state,
              allow_signup: "true",
            }).toString();
          res.writeHead(302, {
            Location: target,
            "Set-Cookie": `qrix_oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`,
            "Cache-Control": "no-store",
          });
          res.end();
          return;
        }

        if (path === "/api/auth/github/callback" && method === "GET") {
          const code = url.searchParams.get("code") ?? "";
          const state = url.searchParams.get("state") ?? "";
          const expected = readCookie(req, "qrix_oauth_state");
          if (!code || !state || !expected || state !== expected) {
            throw new ApiError(400, "oauth_state", "Сессия входа истекла, попробуйте снова");
          }
          if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
            throw new ApiError(501, "github_off", "Вход через GitHub не настроен");
          }
          const profile = await githubProfile(code, `${base}/api/auth/github/callback`, env);
          const result = await loginWithProvider(store, "github", profile);
          res.writeHead(302, {
            Location: `${base}/`,
            "Set-Cookie": cookieFor(result.token, SESSION_DAYS * 86400, host),
            "Cache-Control": "no-store",
          });
          res.end();
          return;
        }

        // --- коды: всё требует входа ---------------------------------
        const requireUser = () => {
          if (!me) throw new ApiError(401, "unauthorized", "Нужен вход в аккаунт");
          return me;
        };

        // --- пароль: смена и сброс -----------------------------------
        if (path === "/api/auth/password" && method === "POST") {
          requireJson(req);
          const user = requireUser();
          const body = await readJson(req);
          await changePassword(store, user, str(body.current) ?? "", str(body.next) ?? "");
          json(res, 200, { ok: true });
          return;
        }

        if (path === "/api/auth/reset/request" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          const email = (str(body.email) ?? "").trim().toLowerCase();
          // отвечаем одинаково, даже если адреса нет: не раскрываем аккаунты
          const reset = await requestPasswordReset(store, email);
          const token = reset.token;
          if (token) {
            const link = `${base}/reset?token=${encodeURIComponent(token)}`;
            const mail = await sendResetEmail(env, email, link);
            const dev = env.NODE_ENV !== "production" || env.QR_RESET_DEBUG === "1";
            json(res, 200, { ok: true, sent: mail.sent, devToken: dev ? token : undefined });
            return;
          }
          json(res, 200, { ok: true, sent: false });
          return;
        }

        if (path === "/api/auth/reset/confirm" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          await confirmPasswordReset(store, str(body.token) ?? "", str(body.next) ?? "");
          json(res, 200, { ok: true });
          return;
        }


        // --- тарифы и счета ------------------------------------------
        if (path === "/api/billing/me" && method === "GET") {
          const user = requireUser();
          json(res, 200, await billingState(store, user));
          return;
        }

        if (path === "/api/billing/invoices" && method === "GET") {
          const user = requireUser();
          json(res, 200, { invoices: await store.userInvoices(user.id) });
          return;
        }

        if (path === "/api/billing/invoice" && method === "POST") {
          requireJson(req);
          const user = requireUser();
          const body = await readJson(req);
          if (!isPlanId(body.plan) || body.plan === "free") {
            throw new ApiError(400, "plan_invalid", "Выберите платный тариф");
          }
          if (!isPeriod(body.period)) {
            throw new ApiError(400, "period_invalid", "Период: month или year");
          }

          const rl = await store.rateLimit(`invoice:${user.id}`, 10, 3600);
          if (!rl.ok) throw new ApiError(429, "invoice_limited", "Слишком много счетов за час");

          const invoice = await createInvoice(store, user, body.plan, body.period);
          json(res, 201, {
            invoice,
            // ссылку на оплату добавит BTCPay; пока кабинет показывает сумму
            checkoutUrl: null,
            price: priceFor(body.plan, body.period),
          });
          return;
        }

        if (path === "/api/billing/webhook" && method === "POST") {
          // подпись проверяем по сырому телу, поэтому читаем его строкой
          const raw = await readText(req);
          const signature = header(req, "x-qrix-signature");
          const secret = env.QR_BILLING_SECRET ?? "";
          if (!verifyWebhook(raw, signature, secret)) {
            throw new ApiError(401, "signature", "Подпись вебхука не сходится");
          }

          let payload: Record<string, unknown>;
          try {
            payload = JSON.parse(raw) as Record<string, unknown>;
          } catch {
            throw new ApiError(400, "bad_json", "Тело вебхука — не JSON");
          }

          const invoiceId = str(payload.invoiceId);
          if (!invoiceId) throw new ApiError(400, "invoice_required", "Нужен invoiceId");
          if (payload.status !== "paid") {
            throw new ApiError(400, "status_invalid", "Поддерживается только paid");
          }

          const result = await applyPayment(store, invoiceId, str(payload.providerId));
          json(res, 200, {
            ok: true,
            duplicate: result.duplicate,
            plan: result.user.plan,
            until: result.user.until,
          });
          return;
        }

        if (path === "/api/codes" && method === "GET") {
          const user = requireUser();
          json(res, 200, { codes: await listCodes(store, user.id, base) });
          return;
        }

        if (path === "/api/codes" && method === "POST") {
          requireJson(req);
          const user = requireUser();
          const body = await readJson(req);
          const value = str(body.url);
          if (!value) throw new ApiError(400, "url_required", "Нужно содержимое кода");

          const createLimit = await store.rateLimit(`create:${user.id}`, CREATE_LIMIT, 3600);
          if (!createLimit.ok) {
            throw new ApiError(429, "create_limited", "Слишком много новых кодов за час");
          }

          const rawKind = str(body.kind);
          const kind: CodeKind =
            rawKind && CODE_KINDS.includes(rawKind as CodeKind) ? (rawKind as CodeKind) : "link";
          const license = readLicense(req, env);
          const billing = await billingState(store, user);
          const result = await createCode(
            store,
            { url: value, kind, slug: str(body.slug) },
            {
              userId: user.id,
              license,
              codesLimit: billing.limits.codes,
              allowCustomSlug: billing.limits.customSlug,
              baseUrl: base,
              selfHost,
            }
          );

          json(res, 201, {
            code: publicCode(result.code, base),
            licensed: Boolean(license),
          });
          return;
        }

        const single = path.match(/^\/api\/codes\/([A-Za-z0-9-]{1,64})(\/stats)?$/);
        if (single) {
          const user = requireUser();
          const slug = single[1].toLowerCase();
          const wantsStats = Boolean(single[2]);

          if (wantsStats && method === "GET") {
            json(res, 200, await codeStats(store, slug, user.id));
            return;
          }

          if (method === "GET") {
            const code = await requireOwner(store, slug, user.id);
            json(res, 200, { code: publicCode(code, base) });
            return;
          }

          if (method === "DELETE") {
            await deleteCode(store, slug, user.id);
            json(res, 200, { ok: true });
            return;
          }

          if (method === "PATCH") {
            requireJson(req);
            const existing = await requireOwner(store, slug, user.id);
            const body = await readJson(req);
            const patch: { url?: string; paused?: boolean } = {};
            if (typeof body.url === "string") {
              patch.url = normalizePayload(existing.kind ?? "link", body.url, selfHost);
            }
            if (typeof body.paused === "boolean") patch.paused = body.paused;
            const code = await updateCode(store, slug, user.id, patch, selfHost);
            json(res, 200, { code: publicCode(code, base) });
            return;
          }

          throw new ApiError(405, "method", "Метод не поддерживается");
        }

        throw new ApiError(404, "no_route", "Нет такого маршрута");
      }

      throw new ApiError(404, "no_route", "Нет такого маршрута");
    } catch (error) {
      // ошибки аутентификации — такой же предсказуемый ответ, а не 500
      if (error instanceof ApiError || error instanceof AuthError) {
        json(res, error.status, { error: error.code, message: error.message });
        return;
      }
      console.error("[dynamic]", error);
      json(res, 500, { error: "server", message: "Внутренняя ошибка" });
    }
  };
}

/** Названия видов — для заголовка страницы. */
const KIND_TITLES: Record<CodeKind, string> = {
  link: "Ссылка",
  text: "Текст",
  contact: "Контакт",
  email: "Письмо",
  wifi: "Wi-Fi",
  crypto: "Криптоплатёж",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Страница для не-ссылок.
 *
 * Сканер показывает ссылку, а не текст: содержимое живёт здесь и его можно
 * поменять после печати. Для текста и контактов этого достаточно, для
 * Wi-Fi и крипты — честная замена родному поведению, поэтому содержимое
 * показано как есть и его можно скопировать.
 */
function payloadPage(kind: CodeKind, payload: string, slug: string): string {
  const safe = escapeHtml(payload);
  const title = KIND_TITLES[kind];
  const hint =
    kind === "wifi"
      ? "Название сети и пароль — как в самом коде. Скопируйте пароль, если страница открыта на этом же телефоне."
      : kind === "crypto"
        ? "Платёжные данные как в самом коде. Откройте кошелёк и вставьте строку или отсканируйте её."
        : kind === "email"
          ? "Адрес и тема письма — как в самом коде."
          : kind === "contact"
            ? "Контакт как в самом коде: имя, телефон, почта, компания."
            : "Текст, который зашит в код. Его можно изменить, не перепечатывая код.";

  return `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} — Qrix</title>
<style>
  :root{color-scheme:dark}
  html,body{margin:0;background:#030304;color:#f4f5f6;
    font:16px/1.55 "Google Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  main{max-width:34rem;margin:0 auto;padding:3rem 1.25rem 4rem}
  .brand{display:flex;align-items:center;gap:.6rem;margin-bottom:2rem;color:#9aa0a6;font-size:.9rem}
  .dot{width:1.5rem;height:1.5rem;border-radius:.45rem;background:#d1fe17}
  h1{font-size:1.5rem;font-weight:500;margin:0 0 .5rem}
  p.hint{color:#9aa0a6;margin:0 0 1.5rem;font-size:.92rem}
  .card{background:#0f1113;border:1px solid #24262a;border-radius:1rem;padding:1.1rem}
  pre{margin:0;white-space:pre-wrap;word-break:break-word;
    font:0.95rem/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:#f4f5f6}
  .row{display:flex;gap:.6rem;margin-top:1rem;flex-wrap:wrap}
  button,a{appearance:none;border:1px solid #34363b;background:#16181c;color:#f4f5f6;
    border-radius:.7rem;padding:.65rem 1rem;font:inherit;font-size:.9rem;cursor:pointer;
    text-decoration:none;transition:background .2s}
  button:hover,a:hover{background:#1d2024}
  .primary{background:#d1fe17;border-color:#d1fe17;color:#0a0c05}
  .primary:hover{background:#c3ef0c}
  .foot{margin-top:2rem;font-size:.82rem;color:#6b6e73}
  .foot a{background:none;border:0;padding:0;color:#9aa0a6;text-decoration:underline}
</style></head>
<body><main>
  <div class="brand"><span class="dot"></span> Qrix · динамический код</div>
  <h1>${title}</h1>
  <p class="hint">${hint}</p>
  <div class="card"><pre id="value">${safe}</pre>
    <div class="row">
      <button class="primary" id="copy" type="button">Скопировать</button>
      <a href="https://qr-ix.com/">Сделать свой код</a>
    </div>
  </div>
  <p class="foot">Код <code>${escapeHtml(slug)}</code> можно переназначить в любой момент — напечатанный код останется тем же.</p>
</main>
<script>
  var button = document.getElementById('copy');
  button.addEventListener('click', function () {
    var text = document.getElementById('value').textContent || '';
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = 'Скопировано';
      setTimeout(function () { button.textContent = 'Скопировать'; }, 1500);
    });
  });
</script>
</body></html>`;
}

/** Случайный state для OAuth: связывает редирект с этой попыткой входа. */
function randomState(): string {
  return createHash("sha256")
    .update(`${Date.now()}:${Math.random()}:${process.hrtime.bigint()}`)
    .digest("hex")
    .slice(0, 32);
}

/** Обменивает код Google на профиль: почта, идентификатор и имя. */
async function googleProfile(
  code: string,
  redirectUri: string,
  env: Env
): Promise<{ googleId: string; email: string; name?: string }> {
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID ?? "",
      client_secret: env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }).toString(),
  });
  if (!tokenRes.ok) {
    throw new ApiError(401, "google_token", "Google не подтвердил вход");
  }
  const tokens = (await tokenRes.json()) as { access_token?: string };
  if (!tokens.access_token) throw new ApiError(401, "google_token", "Google не подтвердил вход");

  const infoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  if (!infoRes.ok) throw new ApiError(401, "google_profile", "Не удалось получить профиль Google");

  const info = (await infoRes.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    email_verified?: boolean;
  };
  if (!info.sub || !info.email) {
    throw new ApiError(401, "google_profile", "В профиле Google нет почты");
  }
  if (info.email_verified === false) {
    throw new ApiError(403, "google_email", "Почта в Google не подтверждена");
  }
  return { googleId: info.sub, email: info.email, name: info.name };
}

/** Профиль GitHub: id, почта и имя. Почту берём только подтверждённую. */
async function githubProfile(
  code: string,
  redirectUri: string,
  env: Env
): Promise<{ providerId: string; email: string; name?: string }> {
  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: redirectUri,
    }),
  });
  if (!tokenRes.ok) throw new ApiError(401, "github_token", "GitHub не подтвердил вход");
  const token = (await tokenRes.json()) as { access_token?: string; error?: string };
  if (!token.access_token) throw new ApiError(401, "github_token", "GitHub не подтвердил вход");

  const auth = { Authorization: `Bearer ${token.access_token}`, Accept: "application/vnd.github+json" };
  const userRes = await fetch("https://api.github.com/user", { headers: auth });
  if (!userRes.ok) throw new ApiError(401, "github_profile", "Не удалось получить профиль GitHub");
  const user = (await userRes.json()) as { id?: number; login?: string; name?: string | null };

  // почта может быть скрыта в профиле — тогда берём из списка адресов
  let email = "";
  const emailsRes = await fetch("https://api.github.com/user/emails", { headers: auth });
  if (emailsRes.ok) {
    const emails = (await emailsRes.json()) as { email: string; primary: boolean; verified: boolean }[];
    email = emails.find((e) => e.primary && e.verified)?.email ?? "";
  }
  if (!email && user.login) {
    // GitHub всегда выдаёт служебный адрес для аккаунтов со скрытой почтой
    email = `${user.id}+${user.login}@users.noreply.github.com`;
  }
  if (!user.id || !email) throw new ApiError(401, "github_profile", "В профиле GitHub нет почты");

  return { providerId: String(user.id), email, name: user.name ?? user.login ?? undefined };
}

function shell(title: string, text: string): string {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} — Qrix</title>
<style>
  html,body{margin:0;height:100%}
  body{display:grid;place-items:center;background:#030304;color:#f4f5f6;
    font:16px/1.5 "Google Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  main{max-width:28rem;padding:2rem;text-align:center}
  h1{font-size:1.5rem;font-weight:500;margin:0 0 .75rem}
  p{color:#9aa0a6;margin:0 0 1.5rem}
  a{display:inline-block;padding:.8rem 1.6rem;border-radius:.9rem;background:#d1fe17;
    color:#0b0c0e;text-decoration:none;font-weight:500}
</style></head>
<body><main><h1>${title}</h1><p>${text}</p><a href="https://qr-ix.com/">Qrix</a></main></body></html>`;
}

function notFoundPage(): string {
  return shell("Код не найден", "Возможно, он удалён или в адресе опечатка.");
}

function pausedPage(): string {
  return shell("Код отключён", "Владелец временно остановил этот код.");
}
