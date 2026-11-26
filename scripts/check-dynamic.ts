/**
 * Проверки динамических QR и аккаунтов.
 *
 * Гоняем и чистую логику, и живой HTTP через тот же обработчик, что
 * работает на Vercel: без моков и без внешней базы — файл во временном
 * каталоге.
 *
 *   npm run check:dynamic
 */
import { createServer, type Server } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHandler } from "../src/server/router";
import { FileStore } from "../src/server/store";
import { issueLicense, verifyLicense } from "../src/server/license";
import {
  hashPassword,
  login,
  loginWithGoogle,
  register,
  userBySession,
  verifyPassword,
  validateEmail,
} from "../src/server/auth";
import {
  ApiError,
  createCode,
  deleteCode,
  handleScan,
  listCodes,
  normalizeUrl,
  updateCode,
  validateSlug,
} from "../src/server/codes";

let passed = 0;
const failures: string[] = [];

function check(name: string, ok: boolean, detail = ""): void {
  if (ok) {
    passed += 1;
    return;
  }
  failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

async function throws(name: string, run: () => Promise<unknown>, code: string): Promise<void> {
  try {
    await run();
    failures.push(`${name} — ошибки не было, ждали ${code}`);
  } catch (error) {
    const actual = error instanceof ApiError || error instanceof Error ? (error as { code?: string }).code ?? "raw" : "raw";
    check(name, actual === code, `получили ${actual}`);
  }
}

function throwsSync(name: string, run: () => unknown, code: string): void {
  try {
    run();
    failures.push(`${name} — ошибки не было, ждали ${code}`);
  } catch (error) {
    const actual = (error as { code?: string }).code ?? "raw";
    check(name, actual === code, `получили ${actual}`);
  }
}

const dir = mkdtempSync(join(tmpdir(), "qrix-dyn-"));
const store = new FileStore(join(dir, "db.json"));
const base = "https://qr-ix.com";
const secret = "test-secret";

async function logic(): Promise<void> {
  // --- адреса и слаги ---------------------------------------------------
  check("url: https как есть", normalizeUrl("https://example.com/a") === "https://example.com/a");
  throwsSync("url: javascript отклонён", () => normalizeUrl("javascript:alert(1)"), "url_scheme");
  check("slug: свой слаг приведён к нижнему регистру", validateSlug("Promo-2026") === "promo-2026");
  throwsSync("slug: занятое слово", () => validateSlug("api"), "slug_reserved");

  // --- пароли -----------------------------------------------------------
  const hash = hashPassword("правильный-пароль");
  check("пароль: верный проходит", verifyPassword("правильный-пароль", hash));
  check("пароль: неверный не проходит", !verifyPassword("другой", hash));
  check("пароль: соль у каждого своя", hashPassword("x1234567") !== hashPassword("x1234567"));

  // --- аккаунты ---------------------------------------------------------
  const email = "owner@example.com";
  const first = await register(store, { email, password: "секрет12345" });
  check("регистрация: пользователь создан", Boolean(first.user.id));
  check("регистрация: план free", first.user.plan === "free");
  check("регистрация: хеш пароля не равен паролю", first.user.passHash !== "секрет12345");
  check("регистрация: сессия открыта", (await userBySession(store, first.token))?.id === first.user.id);
  await throws(
    "регистрация: повторная почта",
    () => register(store, { email, password: "секрет12345" }),
    "email_taken"
  );
  await throws(
    "регистрация: короткий пароль",
    () => register(store, { email: "b@example.com", password: "123" }),
    "password_short"
  );
  await throws(
    "регистрация: плохая почта",
    () => register(store, { email: "не-почта", password: "12345678" }),
    "email_invalid"
  );
  check("почта: нормализуется", validateEmail(" Owner@Example.COM ") === "owner@example.com");

  const badLogin = await login(store, { email, password: "неверный" }).catch((e) => e);
  check("вход: неверный пароль", badLogin instanceof Error, String(badLogin));
  const good = await login(store, { email, password: "секрет12345" });
  check("вход: верный пароль", good.user.id === first.user.id);

  const google = await loginWithGoogle(store, {
    googleId: "g-123",
    email: "gmail@example.com",
    name: "Гость",
  });
  check("google: аккаунт создан", Boolean(google.user.id));
  const again = await loginWithGoogle(store, { googleId: "g-123", email: "gmail@example.com" });
  check("google: повторный вход в тот же аккаунт", again.user.id === google.user.id);

  // --- коды принадлежат аккаунту ----------------------------------------
  const firstCode = await createCode(
    store,
    { url: "example.com/one" },
    { userId: first.user.id, baseUrl: base }
  );
  check("создание: слаг из 7 символов", firstCode.code.slug.length === 7);
  check("создание: владелец записан", firstCode.code.ownerId === first.user.id);
  check("создание: у аккаунта один код", (await listCodes(store, first.user.id, base)).length === 1);

  await createCode(store, { url: "https://example.com/two" }, { userId: first.user.id, baseUrl: base });
  await createCode(store, { url: "https://example.com/three" }, { userId: first.user.id, baseUrl: base });
  await throws(
    "лимит: четвёртый код без лицензии",
    () => createCode(store, { url: "https://example.com/four" }, { userId: first.user.id, baseUrl: base }),
    "limit_reached"
  );

  const license = issueLicense({ v: 1, id: "order-1", plan: "pro", issued: 1 }, secret);
  check("лицензия: подпись сходится", verifyLicense(license, secret).ok);
  check("лицензия: подделка не проходит", !verifyLicense(`${license}x`, secret).ok);

  const paid = await createCode(
    store,
    { url: "https://example.com/four" },
    {
      userId: first.user.id,
      license: { v: 1, id: "order-1", plan: "pro", issued: 1 },
      baseUrl: base,
    }
  );
  check("лицензия: четвёртый код создан", Boolean(paid.code.slug));
  check("лицензия: код помечен", paid.code.license === "order-1");

  // --- чужой аккаунт ----------------------------------------------------
  await throws(
    "чужой аккаунт: правка запрещена",
    () => updateCode(store, firstCode.code.slug, google.user.id, { url: "https://evil.example" }),
    "forbidden"
  );
  await throws(
    "чужой аккаунт: удаление запрещено",
    () => deleteCode(store, firstCode.code.slug, google.user.id),
    "forbidden"
  );
  check(
    "чужой аккаунт: список пуст",
    (await listCodes(store, google.user.id, base)).length === 0
  );

  // --- правка и сканы ----------------------------------------------------
  const updated = await updateCode(store, firstCode.code.slug, first.user.id, {
    url: "https://example.com/renamed",
  });
  check("правка: адрес заменён", updated.url === "https://example.com/renamed");

  const scan = await handleScan(store, firstCode.code.slug, {
    visitorId: "visitor-a",
    country: "DE",
    userAgent: "Mozilla/5.0 (iPhone)",
  });
  check("скан: редирект на новый адрес", scan.kind === "redirect" && scan.url === "https://example.com/renamed");
  await handleScan(store, firstCode.code.slug, { visitorId: "visitor-a" });
  const after = await store.getCode(firstCode.code.slug);
  check("скан: счётчик вырос дважды", after?.scans === 2, String(after?.scans));

  // --- виды содержимого --------------------------------------------------
  const textCode = await createCode(
    store,
    { url: "Текст внутри кода", kind: "text" },
    { userId: first.user.id, license: { v: 1, id: "order-1", plan: "pro", issued: 1 }, baseUrl: base }
  );
  const textScan = await handleScan(store, textCode.code.slug, { visitorId: "v-text" });
  check(
    "вид text: отдаёт страницу",
    textScan.kind === "page" && textScan.payload === "Текст внутри кода",
    JSON.stringify(textScan)
  );

  // --- удаление ----------------------------------------------------------
  await deleteCode(store, firstCode.code.slug, first.user.id);
  check("удаление: код исчез", (await store.getCode(firstCode.code.slug)) === null);
  check(
    "удаление: из списка аккаунта ушёл",
    !(await listCodes(store, first.user.id, base)).some((c) => c.slug === firstCode.code.slug)
  );
}

type Cookie = { name: string; value: string; raw: string };

function parseCookie(res: Response): Cookie | null {
  const raw = res.headers.get("set-cookie");
  if (!raw) return null;
  const first = raw.split(";")[0];
  const [name, ...rest] = first.split("=");
  return { name, value: rest.join("="), raw };
}

async function http(): Promise<void> {
  const handler = createHandler({
    QR_DB_FILE: join(dir, "http.json"),
    QR_LICENSE_SECRET: secret,
    QR_IP_SALT: "salt",
    QR_BASE_URL: "http://127.0.0.1:0",
  });

  const server: Server = createServer((req, res) => {
    handler(req, res).catch(() => {
      res.writeHead(500);
      res.end();
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  const origin = `http://127.0.0.1:${port}`;

  try {
    check("api: health", (await fetch(`${origin}/api/health`)).status === 200);
    check(
      "api: коды без входа закрыты",
      (await fetch(`${origin}/api/codes`)).status === 401
    );

    // регистрация даёт cookie сессии
    const reg = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "http@example.com", password: "секрет12345" }),
    });
    const cookie = parseCookie(reg);
    check("api: регистрация 201", reg.status === 201, String(reg.status));
    check("api: cookie сессии выставлена", Boolean(cookie?.value));
    check("api: cookie httponly", Boolean(cookie?.raw.includes("HttpOnly")));

    const auth = { Cookie: cookie ? `${cookie.name}=${cookie.value}` : "" };

    const me = await fetch(`${origin}/api/auth/me`, { headers: auth });
    check("api: /me по cookie", me.status === 200);
    check(
      "api: вход без cookie закрыт",
      (await fetch(`${origin}/api/auth/me`)).status === 401
    );

    const created = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...auth },
      body: JSON.stringify({ url: "https://example.com/http" }),
    });
    const payload = (await created.json()) as { code: { slug: string; shortUrl: string } };
    check("api: создание 201", created.status === 201, String(created.status));

    const list = await fetch(`${origin}/api/codes`, { headers: auth });
    const listed = (await list.json()) as { codes: { slug: string }[] };
    check("api: список содержит код", listed.codes.some((c) => c.slug === payload.code.slug));

    const scan = await fetch(`${origin}/d/${payload.code.slug}`, { redirect: "manual" });
    check("api: редирект 302", scan.status === 302, String(scan.status));

    const patched = await fetch(`${origin}/api/codes/${payload.code.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...auth },
      body: JSON.stringify({ url: "https://example.com/next" }),
    });
    check("api: правка 200", patched.status === 200, String(patched.status));

    const stats = await fetch(`${origin}/api/codes/${payload.code.slug}/stats`, { headers: auth });
    const statsBody = (await stats.json()) as { total: number };
    check("api: статистика считает сканы", statsBody.total >= 1, String(statsBody.total));

    // текст отдаёт страницу
    const textCreated = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...auth },
      body: JSON.stringify({ url: "Текст для сканера", kind: "text" }),
    });
    const textBody = (await textCreated.json()) as { code: { slug: string } };
    const textScan = await fetch(`${origin}/d/${textBody.code.slug}`, { redirect: "manual" });
    const textHtml = await textScan.text();
    check("api: text отдаёт 200", textScan.status === 200, String(textScan.status));
    check("api: страница содержит текст", textHtml.includes("Текст для сканера"));
    check("api: страница закрыта от индексации", textHtml.includes('content="noindex"'));

    // мутация без JSON-типа отклоняется
    check(
      "api: текстовая форма отклонена",
      (
        await fetch(`${origin}/api/codes`, {
          method: "POST",
          headers: { "Content-Type": "text/plain", ...auth },
          body: JSON.stringify({ url: "https://example.com/x" }),
        })
      ).status === 415
    );

    // выход гасит сессию
    await fetch(`${origin}/api/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...auth },
    });
    check(
      "api: после выхода /me закрыт",
      (await fetch(`${origin}/api/auth/me`, { headers: auth })).status === 401
    );
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

try {
  await logic();
  await http();
} catch (error) {
  failures.push(`непойманная ошибка: ${error instanceof Error ? error.message : String(error)}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

console.log(failures.length ? failures.map((f) => `✗ ${f}`).join("\n") : "");
console.log(`\nПройдено: ${passed}. Провалов: ${failures.length}.`);
if (failures.length) process.exitCode = 1;
