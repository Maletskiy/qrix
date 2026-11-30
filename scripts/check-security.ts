/**
 * Проверки безопасности HTTP-слоя.
 *
 * Гоняем настоящий обработчик на локальном сервере и смотрим на реальные
 * ответы: экранирование пользовательского текста, отсутствие открытого
 * редиректа, флаги cookie, поведение без авторизации и лимиты.
 *
 * Запуск: npm run check:security
 */
import { createServer, type Server } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHandler } from "../src/server/router";

let passed = 0;
const failures: string[] = [];

function ok(name: string, condition: boolean, detail = ""): void {
  if (condition) {
    passed += 1;
    return;
  }
  failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

const dir = mkdtempSync(join(tmpdir(), "qrix-sec-"));

async function main(): Promise<void> {
  const handler = createHandler({
    QR_DB_FILE: join(dir, "db.json"),
    QR_LICENSE_SECRET: "secret",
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
  const port = (server.address() as { port: number }).port;
  const origin = `http://127.0.0.1:${port}`;

  try {
    // --- доступ без авторизации ------------------------------------------
    for (const [method, path] of [
      ["GET", "/api/codes"],
      ["POST", "/api/codes"],
      ["GET", "/api/codes/abc/stats"],
      ["DELETE", "/api/codes/abc"],
    ] as const) {
      const res = await fetch(`${origin}${path}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: method === "GET" ? undefined : "{}",
      });
      ok(`${method} ${path} без входа → 401`, res.status === 401, String(res.status));
    }

    // --- регистрация и cookie --------------------------------------------
    const reg = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "sec@example.com", password: "пароль-12345" }),
    });
    const setCookie = reg.headers.get("set-cookie") ?? "";
    ok("cookie: HttpOnly", /HttpOnly/i.test(setCookie));
    ok("cookie: SameSite=Lax", /SameSite=Lax/i.test(setCookie));
    ok("cookie: без Secure на localhost", !/Secure/i.test(setCookie));
    ok("cookie: Path=/", /Path=\//.test(setCookie));

    const cookie = setCookie.split(";")[0];
    const auth = { Cookie: cookie, "Content-Type": "application/json" };

    // --- XSS в странице кода ---------------------------------------------
    const xss = `<img src=x onerror="alert(1)"><script>alert(2)</script>`;
    const created = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: auth,
      body: JSON.stringify({ url: xss, kind: "text" }),
    });
    const body = (await created.json()) as { code: { slug: string } };
    const page = await fetch(`${origin}/d/${body.code.slug}`);
    const html = await page.text();

    ok("xss: тег не попадает в разметку как тег", !/<img src=x/.test(html));
    ok("xss: script не выполняется", !/<script>alert\(2\)<\/script>/.test(html));
    ok("xss: текст экранирован", html.includes("&lt;img src=x"));
    ok("xss: страница закрыта от индексации", html.includes('content="noindex"'));

    // --- открытый редирект ------------------------------------------------
    const jsUrl = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: auth,
      body: JSON.stringify({ url: "javascript:alert(1)" }),
    });
    ok("javascript: отклонён", jsUrl.status === 400, String(jsUrl.status));

    const dataUrl = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: auth,
      body: JSON.stringify({ url: "data:text/html,<h1>x</h1>" }),
    });
    ok("data: отклонён", dataUrl.status === 400, String(dataUrl.status));

    const link = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: auth,
      body: JSON.stringify({ url: "https://example.com/ok" }),
    });
    const linkBody = (await link.json()) as { code: { slug: string } };
    const redirect = await fetch(`${origin}/d/${linkBody.code.slug}`, { redirect: "manual" });
    ok("редирект: 302", redirect.status === 302, String(redirect.status));
    ok(
      "редирект: только http(s)",
      /^https?:\/\//i.test(redirect.headers.get("location") ?? ""),
      redirect.headers.get("location") ?? "нет"
    );

    // --- неверный пароль — это 401, а не 500 -----------------------------
    const wrong = await fetch(`${origin}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "sec@example.com", password: "совсем-неверный" }),
    });
    const wrongBody = (await wrong.json()) as { error?: string };
    ok("неверный пароль: 401", wrong.status === 401, String(wrong.status));
    ok("неверный пароль: код credentials", wrongBody.error === "credentials", String(wrongBody.error));

    const badEmail = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "не-почта", password: "пароль-12345" }),
    });
    ok("плохая почта: 400", badEmail.status === 400, String(badEmail.status));

    // --- перебор пароля ---------------------------------------------------
    let limited = false;
    for (let i = 0; i < 14; i++) {
      const attempt = await fetch(`${origin}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "sec@example.com", password: "неверный" }),
      });
      if (attempt.status === 429) {
        limited = true;
        break;
      }
    }
    ok("перебор пароля упирается в 429", limited);

    // --- чужой код --------------------------------------------------------
    const other = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "other@example.com", password: "пароль-12345" }),
    });
    const otherCookie = (other.headers.get("set-cookie") ?? "").split(";")[0];

    const steal = await fetch(`${origin}/api/codes/${linkBody.code.slug}`, {
      headers: { Cookie: otherCookie, "Content-Type": "application/json" },
      method: "PATCH",
      body: JSON.stringify({ url: "https://evil.example" }),
    });
    ok("чужой код: правка запрещена", steal.status === 403, String(steal.status));

    const stealRead = await fetch(`${origin}/api/codes/${linkBody.code.slug}`, {
      headers: { Cookie: otherCookie },
    });
    ok("чужой код: чтение запрещено", stealRead.status === 403, String(stealRead.status));

    // --- инъекция в слаг --------------------------------------------------
    const weird = await fetch(`${origin}/api/codes/%3Cscript%3E`, { headers: { Cookie: cookie } });
    ok("некорректный слаг не ломает API", weird.status === 404, String(weird.status));

    // --- заголовки ответов ------------------------------------------------
    const health = await fetch(`${origin}/api/health`);
    ok("api: Cache-Control no-store", /no-store/.test(health.headers.get("cache-control") ?? ""));
    ok("api: нет утечки стека", !/at\s+\w+\s+\(/.test(await health.text()));

    // --- мутации только JSON ---------------------------------------------
    const form = await fetch(`${origin}/api/codes`, {
      method: "POST",
      headers: { Cookie: cookie, "Content-Type": "text/plain" },
      body: JSON.stringify({ url: "https://example.com/x" }),
    });
    ok("не-JSON мутация отклонена", form.status === 415, String(form.status));

    // --- сброс пароля ------------------------------------------------------
    const resetUser = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "reset@example.com", password: "старый-пароль" }),
    });
    const resetCookie = (resetUser.headers.get("set-cookie") ?? "").split(";")[0];

    const resetReq = (await (
      await fetch(`${origin}/api/auth/reset/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "reset@example.com" }),
      })
    ).json()) as { ok: boolean; devToken?: string };
    ok("сброс: запрос принят", resetReq.ok === true);
    ok("сброс: токен выдан в разработке", Boolean(resetReq.devToken));

    const unknownReset = (await (
      await fetch(`${origin}/api/auth/reset/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "нет-такой@example.com" }),
      })
    ).json()) as { ok: boolean; devToken?: string };
    ok("сброс: чужая почта не выдаёт токен", unknownReset.ok === true && !unknownReset.devToken);

    const badReset = await fetch(`${origin}/api/auth/reset/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "мусор", next: "новый-пароль" }),
    });
    ok("сброс: мусорный токен отклонён", badReset.status === 400, String(badReset.status));

    const goodReset = await fetch(`${origin}/api/auth/reset/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: resetReq.devToken, next: "новый-пароль" }),
    });
    ok("сброс: токен сработал", goodReset.status === 200, String(goodReset.status));

    const reuseReset = await fetch(`${origin}/api/auth/reset/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: resetReq.devToken, next: "ещё-пароль" }),
    });
    ok("сброс: токен одноразовый", reuseReset.status === 400, String(reuseReset.status));

    const oldLogin2 = await fetch(`${origin}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "reset@example.com", password: "старый-пароль" }),
    });
    ok("сброс: старый пароль не работает", oldLogin2.status === 401, String(oldLogin2.status));

    const oldSession = await fetch(`${origin}/api/auth/me`, { headers: { Cookie: resetCookie } });
    ok("сброс: старые сессии закрыты", oldSession.status === 401, String(oldSession.status));

    // --- смена пароля из кабинета ------------------------------------------
    const reg2 = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "change@example.com", password: "пароль-12345" }),
    });
    const cookie2 = (reg2.headers.get("set-cookie") ?? "").split(";")[0];

    const wrongCurrent = await fetch(`${origin}/api/auth/password`, {
      method: "POST",
      headers: { Cookie: cookie2, "Content-Type": "application/json" },
      body: JSON.stringify({ current: "неверный", next: "новый-пароль" }),
    });
    ok("смена пароля: неверный текущий — 401", wrongCurrent.status === 401, String(wrongCurrent.status));

    const shortNext = await fetch(`${origin}/api/auth/password`, {
      method: "POST",
      headers: { Cookie: cookie2, "Content-Type": "application/json" },
      body: JSON.stringify({ current: "пароль-12345", next: "корот" }),
    });
    ok("смена пароля: короткий новый — 400", shortNext.status === 400, String(shortNext.status));

    const changed = await fetch(`${origin}/api/auth/password`, {
      method: "POST",
      headers: { Cookie: cookie2, "Content-Type": "application/json" },
      body: JSON.stringify({ current: "пароль-12345", next: "совсем-новый-пароль" }),
    });
    ok("смена пароля: успешная", changed.status === 200, String(changed.status));

    const newLogin2 = await fetch(`${origin}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "change@example.com", password: "совсем-новый-пароль" }),
    });
    ok("смена пароля: новый работает", newLogin2.status === 200, String(newLogin2.status));

    // --- заголовки безопасности ------------------------------------------
    const payload = await fetch(`${origin}/d/${body.code.slug}`);
    ok("страница кода: nosniff", payload.headers.get("x-content-type-options") === "nosniff");
    ok(
      "страница кода: referrer-policy",
      payload.headers.get("referrer-policy") === "strict-origin-when-cross-origin"
    );
    ok("страница кода: запрет iframe", payload.headers.get("x-frame-options") === "DENY");
    ok("страница кода: permissions-policy", Boolean(payload.headers.get("permissions-policy")));

    // --- выключенный код не раскрывает данные -----------------------------
    await fetch(`${origin}/api/codes/${linkBody.code.slug}`, {
      method: "PATCH",
      headers: auth,
      body: JSON.stringify({ paused: true }),
    });
    const paused = await fetch(`${origin}/d/${linkBody.code.slug}`, { redirect: "manual" });
    ok("пауза: 410", paused.status === 410, String(paused.status));
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

try {
  await main();
} catch (error) {
  failures.push(`непойманная ошибка: ${error instanceof Error ? error.message : String(error)}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

console.log(failures.length ? failures.map((f) => `✗ ${f}`).join("\n") : "");
console.log(`\nПройдено: ${passed}. Провалов: ${failures.length}.`);
if (failures.length) process.exitCode = 1;
