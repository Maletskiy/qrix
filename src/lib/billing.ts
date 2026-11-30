/**
 * Клиент тарифов: состояние подписки, счета.
 *
 * Сессия в httponly-cookie, поэтому все запросы идут с учётными данными
 * и без токенов в JavaScript.
 */

export type PlanId = "free" | "pro" | "business";
export type BillingPeriod = "month" | "year";

export type PlanLimits = {
  codes: number;
  statsDays: number;
  users: number;
  customSlug: boolean;
  bulk: boolean;
  api: boolean;
};

export type BillingState = {
  plan: PlanId;
  until?: number;
  limits: PlanLimits;
  usage: { codes: number };
};

export type Invoice = {
  id: string;
  plan: PlanId;
  period: BillingPeriod;
  amount: number;
  currency: "USDT";
  status: "pending" | "paid" | "cancelled" | "expired";
  createdAt: number;
  paidAt?: number;
  until: number;
};

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: "same-origin",
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const text = await res.text();
  const data = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  if (!res.ok) {
    const message = typeof data.message === "string" ? data.message : `Ошибка ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

export function billingState(): Promise<BillingState> {
  return call<BillingState>("/api/billing/me");
}

export function listInvoices(): Promise<Invoice[]> {
  return call<{ invoices: Invoice[] }>("/api/billing/invoices").then((r) => r.invoices);
}

export function createInvoice(
  plan: PlanId,
  period: BillingPeriod
): Promise<{ invoice: Invoice; checkoutUrl: string | null }> {
  return call<{ invoice: Invoice; checkoutUrl: string | null }>("/api/billing/invoice", {
    method: "POST",
    body: JSON.stringify({ plan, period }),
  });
}

/** Цена в центах строкой: 500 → «5.00». */
export function money(cents: number): string {
  return (cents / 100).toFixed(2);
}

/** Дата срока в человеческом виде. */
export function dateLabel(ms?: number): string {
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
