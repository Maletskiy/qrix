/**
 * Схема динамического QR.
 *
 * Статический код хранит данные в себе: перепечатал — значит заново.
 * Динамический хранит короткий адрес, а сервер по нему редиректит на
 * настоящую ссылку. Поэтому ссылку можно менять после печати и считать сканы.
 *
 * Что здесь важно:
 * - у кода нет «аккаунта»: при создании выдаётся ключ, на сервере лежит
 *   только его SHA-256. Потерял ключ — код продолжает работать, но менять
 *   ссылку больше нельзя;
 * - IP сканирующего не храним: только хеш с суточной солью, чтобы не
 *   считать один и тот же телефон сто раз за день.
 */

/** Версия записи. Меняется, если поля перестанут быть совместимыми. */
export const SCHEMA_VERSION = 1;

/** Сколько кодов даёт бесплатный режим без лицензии. */

/** Длина машинного слага: 7 символов ≈ 3,5 трлн комбинаций. */
export const SLUG_LENGTH = 7;

/** Алфавит без похожих символов: 0/O, 1/l/I не нужны в адресе. */
export const SLUG_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";

/** Предельная длина адреса назначения. */
export const MAX_URL_LENGTH = 2048;

/** Сканы храним по дням; сколько дней держим статистику. */
export const STATS_RETENTION_DAYS = 90;

/** Что зашито в динамический код: ссылка ведёт редиректом, остальное — страницей. */
export type CodeKind = "link" | "text" | "contact" | "email" | "wifi" | "crypto";

/** Все виды, которые принимает сервер. */
export const CODE_KINDS: CodeKind[] = ["link", "text", "contact", "email", "wifi", "crypto"];

/** Предельная длина содержимого страницы (не ссылки). */
export const MAX_PAYLOAD_LENGTH = 4096;

import type { BillingPeriod, PlanId } from "../shared/plans";

export type Code = {
  v: number;
  slug: string;
  /** Владелец кода: без аккаунта динамических кодов больше нет. */
  ownerId: string;
  /** Вид содержимого. У старых записей поля нет — считаем ссылкой. */
  kind?: CodeKind;
  /**
   * Что зашито в код. Для ссылки — адрес, для остального — готовая строка
   * формата (WIFI:, MECARD:, mailto:, bip21:), её же и показываем.
   * Меняется владельцем когда угодно.
   */
  url: string;
  createdAt: number;
  updatedAt: number;
  /** Всего переходов. Счётчик увеличивается при каждом скане. */
  scans: number;
  /** Отпечаток лицензии, если код создан в платном режиме. */
  license?: string;
  /** Выключенный код отдаёт страницу «код отключён», а не 404. */
  paused?: boolean;
};

/** Один день статистики: без IP и без полных user-agent. */
export type DayStats = {
  /** Сканы за день. */
  scans: number;
  /** Код страны из заголовка Vercel; пусто, если его нет. */
  countries: Record<string, number>;
  /** Телефон или компьютер — грубая группа, не модель устройства. */
  devices: Record<string, number>;
};

/** Аккаунт владельца кодов. */
export type User = {
  v: number;
  id: string;
  email: string;
  /** scrypt-хеш пароля; пусто у аккаунтов только с Google. */
  passHash?: string;
  /** Идентификатор Google-аккаунта, если вход был через него. */
  googleId?: string;
  /** Идентификатор GitHub-аккаунта, если вход был через него. */
  githubId?: string;
  name?: string;
  plan: PlanId;
  /** До какого времени оплачен тариф; пусто у бесплатного. */
  until?: number;
  createdAt: number;
};

/** Сессия: в базе лежит только хеш токена. */
export type Session = {
  userId: string;
  createdAt: number;
  expiresAt: number;
};

export const SESSION_DAYS = 30;

/**
 * Счёт на оплату тарифа.
 *
 * Провайдер пока не подключён: счёт создаётся на сервере, оплата отмечается
 * вебхуком. Когда появится BTCPay, добавится `providerId` и ссылка на оплату,
 * а модель счёта не изменится.
 */
export type Invoice = {
  v: 1;
  id: string;
  userId: string;
  plan: PlanId;
  period: BillingPeriod;
  /** Сумма в центах США: 500 = $5.00. */
  amount: number;
  currency: "USDT";
  status: "pending" | "paid" | "cancelled" | "expired";
  createdAt: number;
  paidAt?: number;
  /** До какого времени будет действовать тариф после оплаты. */
  until: number;
  /** Идентификатор платежа у провайдера (BTCPay), когда он появится. */
  providerId?: string;
};

export type CreateInput = {
  url: string;
  /** Вид содержимого; по умолчанию ссылка. */
  kind?: CodeKind;
  /** Свой слаг вместо случайного. */
  slug?: string;
};

export type UpdateInput = {
  url?: string;
  paused?: boolean;
};

export type PublicCode = {
  slug: string;
  kind: CodeKind;
  /** Владелец; наружу не отдаём, нужен только внутри. */
  owner?: boolean;
  url: string;
  createdAt: number;
  updatedAt: number;
  scans: number;
  paused: boolean;
  shortUrl: string;
};
