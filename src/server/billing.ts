/**
 * Тарифы, счета и выдача доступа.
 *
 * Логика отделена от HTTP: её проверяет `check:billing` без сервера.
 * Оплата приходит вебхуком (сейчас — подписанный запрос, позже BTCPay),
 * счёт становится `paid` ровно один раз, тариф продлевается от текущего
 * срока, а не от «сейчас», чтобы досрочная оплата не сгорала.
 */
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { Invoice, User } from "./schema";
import { nextUntil, planLimits, priceFor, type BillingPeriod, type PlanId } from "../shared/plans";
import { ApiError } from "./codes";
import type { Store } from "./store";

function newInvoiceId(): string {
  return `inv_${randomBytes(9).toString("base64url")}`;
}

/** Счёт, который ещё можно оплатить. */
export function isPayable(invoice: Invoice, now: number): boolean {
  return invoice.status === "pending" && invoice.createdAt + INVOICE_TTL_MS > now;
}

/** Сколько живёт счёт: сутки, чтобы человек успел перевести USDT. */
export const INVOICE_TTL_MS = 24 * 3600_000;

/** Тариф, который действует сейчас: просроченная подписка считается Free. */
export function effectivePlan(user: User, now = Date.now()): PlanId {
  if (user.plan === "free") return "free";
  // платный тариф без срока не действует: срок — часть подписки
  if (!user.until || user.until <= now) return "free";
  return user.plan;
}

/** Создаёт счёт на тариф. Бесплатный тариф счёта не требует. */
export async function createInvoice(
  store: Store,
  user: User,
  plan: PlanId,
  period: BillingPeriod,
  now = Date.now()
): Promise<Invoice> {
  if (plan === "free") {
    throw new ApiError(400, "plan_free", "Бесплатный тариф не требует оплаты");
  }

  const amount = priceFor(plan, period);
  if (amount <= 0) throw new ApiError(400, "price_missing", "У тарифа нет цены");

  const invoice: Invoice = {
    v: 1,
    id: newInvoiceId(),
    userId: user.id,
    plan,
    period,
    amount,
    currency: "USDT",
    status: "pending",
    createdAt: now,
    until: nextUntil(user.until, period, now),
  };

  await store.putInvoice(invoice);
  await store.addUserInvoice(user.id, invoice.id);
  return invoice;
}

/** Подпись вебхука: HMAC-SHA256 по телу запроса. */
export function signWebhook(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("hex");
}

export function verifyWebhook(body: string, signature: string, secret: string): boolean {
  if (!signature || !secret) return false;
  const expected = Buffer.from(signWebhook(body, secret), "utf8");
  const actual = Buffer.from(signature.trim().toLowerCase(), "utf8");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export type PaymentResult = { invoice: Invoice; user: User; duplicate: boolean };

/**
 * Отмечает счёт оплаченным и продлевает тариф.
 *
 * Идемпотентно: повторный вебхук по тому же счёту не продлевает срок
 * второй раз и не выдаёт вторую лицензию.
 */
export async function applyPayment(
  store: Store,
  invoiceId: string,
  providerId?: string,
  now = Date.now()
): Promise<PaymentResult> {
  const invoice = await store.getInvoice(invoiceId);
  if (!invoice) throw new ApiError(404, "invoice_missing", "Счёт не найден");

  const user = await store.getUser(invoice.userId);
  if (!user) throw new ApiError(404, "user_missing", "Аккаунт не найден");

  if (invoice.status === "paid") {
    return { invoice, user, duplicate: true };
  }
  if (invoice.status !== "pending") {
    throw new ApiError(409, "invoice_closed", "Счёт уже закрыт");
  }

  const paid: Invoice = {
    ...invoice,
    status: "paid",
    paidAt: now,
    providerId: providerId ?? invoice.providerId,
  };

  // продлеваем от того, что уже оплачено на момент зачисления: досрочная
  // оплата не сгорает, а счёт, оплаченный с задержкой, не «съедает» дни
  const until = nextUntil(user.until, invoice.period, now);
  const updated: User = { ...user, plan: invoice.plan, until };

  await store.putInvoice({ ...paid, until });
  await store.putUser(updated);

  return { invoice: { ...paid, until }, user: updated, duplicate: false };
}

export type BillingState = {
  plan: PlanId;
  until?: number;
  limits: ReturnType<typeof planLimits>;
  usage: { codes: number };
};

/** Что показать в кабинете: действующий тариф, лимиты и расход. */
export async function billingState(
  store: Store,
  user: User,
  now = Date.now()
): Promise<BillingState> {
  const plan = effectivePlan(user, now);
  const owned = await store.userCodes(user.id);
  let codes = 0;
  for (const slug of owned) {
    if (await store.getCode(slug)) codes += 1;
  }

  return {
    plan,
    until: plan === "free" ? undefined : user.until,
    limits: planLimits(plan),
    usage: { codes },
  };
}

/** Короткий отпечаток счёта для логов: полный id в логи не пишем. */
export function invoiceFingerprint(id: string): string {
  return createHash("sha256").update(id).digest("hex").slice(0, 12);
}
