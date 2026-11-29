/**
 * Проверки тарифов, счетов и выдачи доступа.
 *
 * Часть проверок — на чистой логике, часть — через живой HTTP, чтобы
 * поймать и правила лимитов, и подпись вебхука.
 *
 *   npm run check:billing
 */
import { createServer, type Server } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHandler } from "../src/server/router";
import { FileStore } from "../src/server/store";
import { createCode } from "../src/server/codes";
import {
  applyPayment,
  billingState,
  createInvoice,
  effectivePlan,
  isPayable,
  signWebhook,
  verifyWebhook,
} from "../src/server/billing";
import { PLANS, planLimits, priceFor } from "../src/shared/plans";

let passed = 0;
const failures: string[] = [];

function ok(name: string, condition: boolean, detail = ""): void {
  if (condition) {
    passed += 1;
    return;
  }
  failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

const dir = mkdtempSync(join(tmpdir(), "qrix-billing-"));
const store = new FileStore(join(dir, "db.json"));
const SECRET = "billing-secret";

function user(id: string, plan: "free" | "pro" | "business" = "free", until?: number) {
  return { v: 1, id, email: `${id}@example.com`, plan, until, createdAt: Date.now() };
}

async function logic(): Promise<void> {
  // --- тарифы -----------------------------------------------------------
  ok("цены: pro $5", priceFor("pro", "month") === 500);
  ok("цены: pro год $48", priceFor("pro", "year") === 4800);
  ok("цены: business $15", priceFor("business", "month") === 1500);
  ok("лимиты: free 3 кода", planLimits("free").codes === 3);
  ok("лимиты: pro 50 кодов", planLimits("pro").codes === 50);
  ok("лимиты: business 300 кодов", planLimits("business").codes === 300);
  ok("скидка за год 20%", PLANS.pro.yearDiscount === 20);

  // --- действующий тариф ------------------------------------------------
  const now = Date.now();
  ok("free остаётся free", effectivePlan(user("u1"), now) === "free");
  ok(
    "pro без срока считается free",
    effectivePlan(user("u2", "pro"), now) === "free"
  );
  ok(
    "pro со сроком в будущем действует",
    effectivePlan(user("u3", "pro", now + 86400_000), now) === "pro"
  );
  ok(
    "просроченный pro падает в free",
    effectivePlan(user("u4", "pro", now - 1000), now) === "free"
  );

  // --- счёт -------------------------------------------------------------
  const owner = user("owner");
  await store.putUser(owner);

  const month = await createInvoice(store, owner, "pro", "month", now);
  ok("счёт: статус pending", month.status === "pending");
  ok("счёт: сумма 500", month.amount === 500);
  ok("счёт: срок через 30 дней", month.until === now + 30 * 86400_000);
  ok("счёт: можно оплатить", isPayable(month, now));

  const year = await createInvoice(store, owner, "pro", "year", now);
  ok("годовой счёт: 4800", year.amount === 4800);
  ok("годовой срок: 365 дней", year.until === now + 365 * 86400_000);

  const list = await store.userInvoices(owner.id);
  ok("счета аккаунта: два", list.length === 2, String(list.length));

  // --- бесплатный тариф не выставляется ---------------------------------
  const freeFail = await createInvoice(store, owner, "free", "month", now).catch((e) => e);
  ok("free: счёт не создаётся", freeFail instanceof Error);

  // --- оплата и продление -----------------------------------------------
  const paid = await applyPayment(store, month.id, "btcpay-1", now);
  ok("оплата: не дубль", paid.duplicate === false);
  ok("оплата: план pro", paid.user.plan === "pro");
  ok("оплата: срок из счёта", paid.user.until === month.until);

  const again = await applyPayment(store, month.id, "btcpay-1", now + 1000);
  ok("повторный вебхук: дубль", again.duplicate === true);
  ok("повторный вебхук: срок не удвоился", again.user.until === month.until, String(again.user.until));

  // продление вторым счётом идёт от текущего срока, а не от «сейчас»
  const later = now + 5 * 86400_000;
  await applyPayment(store, year.id, undefined, later);
  const afterRenew = await store.getUser(owner.id);
  ok(
    "продление: срок прибавляется к оплаченному",
    afterRenew?.until === month.until + 365 * 86400_000,
    String(afterRenew?.until)
  );

  // --- лимит кодов по тарифу --------------------------------------------
  const paidUser = (await store.getUser(owner.id))!;
  const state = await billingState(store, paidUser);
  ok("кабинет: план pro", state.plan === "pro");
  ok("кабинет: лимит 50", state.limits.codes === 50);

  const ctx = { userId: paidUser.id, codesLimit: state.limits.codes, allowCustomSlug: true, baseUrl: "https://qr-ix.com" };
  for (let i = 0; i < 4; i++) {
    await createCode(store, { url: `https://example.com/${i}` }, ctx);
  }
  ok("pro: четыре кода создаются", (await billingState(store, paidUser)).usage.codes === 4);

  const poor = user("poor");
  await store.putUser(poor);
  const freeCtx = { userId: poor.id, codesLimit: 3, allowCustomSlug: false, baseUrl: "https://qr-ix.com" };
  for (let i = 0; i < 3; i++) {
    await createCode(store, { url: `https://example.com/f${i}` }, freeCtx);
  }
  const fourth = await createCode(store, { url: "https://example.com/f4" }, freeCtx).catch((e) => e);
  ok("free: четвёртый код отклонён", fourth?.code === "limit_reached", String(fourth?.code));

  const custom = await createCode(store, { url: "https://example.com/x", slug: "moy-kod" }, freeCtx).catch((e) => e);
  ok("free: свой слаг запрещён", custom?.code === "plan_required", String(custom?.code));

  // --- подпись вебхука ---------------------------------------------------
  const body = JSON.stringify({ invoiceId: month.id, status: "paid" });
  ok("подпись: сходится", verifyWebhook(body, signWebhook(body, SECRET), SECRET));
  ok("подпись: чужая не проходит", !verifyWebhook(body, "deadbeef", SECRET));
  ok("подпись: пустая не проходит", !verifyWebhook(body, "", SECRET));
  ok("подпись: другое тело не проходит", !verifyWebhook(body + " ", signWebhook(body, SECRET), SECRET));

  // --- просроченный счёт -------------------------------------------------
  const stale = await createInvoice(store, user("late"), "pro", "month", now);
  ok("счёт: жив сутки", isPayable(stale, now + 23 * 3600_000));
  ok("счёт: протух через сутки", !isPayable(stale, now + 25 * 3600_000));
}

async function http(): Promise<void> {
  const handler = createHandler({
    QR_DB_FILE: join(dir, "http.json"),
    QR_LICENSE_SECRET: "license",
    QR_BILLING_SECRET: SECRET,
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
    const reg = await fetch(`${origin}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "bill@example.com", password: "пароль-12345" }),
    });
    const cookie = (reg.headers.get("set-cookie") ?? "").split(";")[0];
    const auth = { Cookie: cookie, "Content-Type": "application/json" };

    const me = await fetch(`${origin}/api/billing/me`, { headers: auth });
    const meBody = (await me.json()) as { plan: string; limits: { codes: number } };
    ok("http: кабинет free", meBody.plan === "free", meBody.plan);
    ok("http: лимит 3", meBody.limits.codes === 3);

    const noAuth = await fetch(`${origin}/api/billing/me`);
    ok("http: кабинет без входа закрыт", noAuth.status === 401, String(noAuth.status));

    const bad = await fetch(`${origin}/api/billing/invoice`, {
      method: "POST",
      headers: auth,
      body: JSON.stringify({ plan: "free", period: "month" }),
    });
    ok("http: бесплатный тариф не выставляется", bad.status === 400, String(bad.status));

    const created = await fetch(`${origin}/api/billing/invoice`, {
      method: "POST",
      headers: auth,
      body: JSON.stringify({ plan: "pro", period: "month" }),
    });
    const invoice = ((await created.json()) as { invoice: { id: string; amount: number } }).invoice;
    ok("http: счёт создан", created.status === 201, String(created.status));
    ok("http: сумма 500", invoice.amount === 500, String(invoice.amount));

    const unsigned = await fetch(`${origin}/api/billing/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ invoiceId: invoice.id, status: "paid" }),
    });
    ok("http: вебхук без подписи отклонён", unsigned.status === 401, String(unsigned.status));

    const payload = JSON.stringify({ invoiceId: invoice.id, status: "paid" });
    const signed = await fetch(`${origin}/api/billing/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-qrix-signature": signWebhook(payload, SECRET) },
      body: payload,
    });
    ok("http: подписанный вебхук принят", signed.status === 200, String(signed.status));

    const after = await fetch(`${origin}/api/billing/me`, { headers: auth });
    const afterBody = (await after.json()) as { plan: string; limits: { codes: number } };
    ok("http: тариф стал pro", afterBody.plan === "pro", afterBody.plan);
    ok("http: лимит стал 50", afterBody.limits.codes === 50);

    const repeat = await fetch(`${origin}/api/billing/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-qrix-signature": signWebhook(payload, SECRET) },
      body: payload,
    });
    const repeatBody = (await repeat.json()) as { duplicate: boolean };
    ok("http: повтор помечен как дубль", repeatBody.duplicate === true);

    const invoices = await fetch(`${origin}/api/billing/invoices`, { headers: auth });
    const invoicesBody = (await invoices.json()) as { invoices: unknown[] };
    ok("http: счёт в истории", invoicesBody.invoices.length === 1);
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
