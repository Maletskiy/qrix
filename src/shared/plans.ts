/**
 * Тарифы Qrix — единственный источник правды.
 *
 * Файл общий: сервер считает по нему лимиты, интерфейс показывает цены.
 * Если цена или лимит меняются, меняются здесь и проверяются тестами —
 * расхождению между лендингом и API взяться неоткуда.
 */

export type PlanId = "free" | "pro" | "business";
export type BillingPeriod = "month" | "year";

export type PlanLimits = {
  /** Сколько динамических кодов можно держать одновременно. */
  codes: number;
  /** Сколько дней хранится статистика. */
  statsDays: number;
  /** Сколько человек может работать в одном аккаунте. */
  users: number;
  /** Свой короткий адрес вместо случайного. */
  customSlug: boolean;
  /** Массовое создание из CSV. */
  bulk: boolean;
  /** Доступ к API и вебхукам. */
  api: boolean;
};

export type PlanDef = {
  id: PlanId;
  /** Цена в центах США за месяц; 0 — бесплатный. */
  priceMonth: number;
  /** Цена в центах за год; 0 — бесплатный. */
  priceYear: number;
  /** Скидка за год в процентах — для подписи на лендинге. */
  yearDiscount: number;
  limits: PlanLimits;
};

export const PLANS: Record<PlanId, PlanDef> = {
  free: {
    id: "free",
    priceMonth: 0,
    priceYear: 0,
    yearDiscount: 0,
    limits: { codes: 3, statsDays: 30, users: 1, customSlug: false, bulk: false, api: false },
  },
  pro: {
    id: "pro",
    priceMonth: 500,
    priceYear: 4800,
    yearDiscount: 20,
    limits: { codes: 50, statsDays: 365, users: 1, customSlug: true, bulk: false, api: false },
  },
  business: {
    id: "business",
    priceMonth: 1500,
    priceYear: 14400,
    yearDiscount: 20,
    limits: { codes: 300, statsDays: 730, users: 5, customSlug: true, bulk: true, api: true },
  },
};

export const PLAN_ORDER: PlanId[] = ["free", "pro", "business"];

export function isPlanId(value: unknown): value is PlanId {
  return value === "free" || value === "pro" || value === "business";
}

export function isPeriod(value: unknown): value is BillingPeriod {
  return value === "month" || value === "year";
}

export function planLimits(plan: PlanId): PlanLimits {
  return PLANS[plan].limits;
}

/** Цена в центах за выбранный период. */
export function priceFor(plan: PlanId, period: BillingPeriod): number {
  return period === "year" ? PLANS[plan].priceYear : PLANS[plan].priceMonth;
}

/** Цена строкой для интерфейса и счетов: 500 → "5.00". */
export function priceLabel(cents: number): string {
  return (cents / 100).toFixed(2);
}

/** Сколько миллисекунд длится период. */
export function periodMs(period: BillingPeriod): number {
  return period === "year" ? 365 * 86400_000 : 30 * 86400_000;
}

/** Следующий срок оплаты: продлеваем от текущего, если он ещё не истёк. */
export function nextUntil(currentUntil: number | undefined, period: BillingPeriod, now: number): number {
  const base = currentUntil && currentUntil > now ? currentUntil : now;
  return base + periodMs(period);
}
