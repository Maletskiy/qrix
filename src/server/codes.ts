/**
 * Логика динамических кодов: создание, правка, скан.
 *
 * Здесь нет HTTP — только чистые операции над хранилищем, поэтому всё
 * проверяется обычным скриптом, без поднятия сервера.
 */
import { randomBytes } from "node:crypto";
import type { LicensePayload } from "./license";
import {
  CODE_KINDS,
  MAX_PAYLOAD_LENGTH,
  MAX_URL_LENGTH,
  SCHEMA_VERSION,
  SLUG_ALPHABET,
  SLUG_LENGTH,
  type Code,
  type CodeKind,
  type CreateInput,
  type DayStats,
  type PublicCode,
  type UpdateInput,
} from "./schema";
import { planLimits } from "../shared/plans";
import { dayKey, type Store } from "./store";

/** Ошибка уровня API: код и HTTP-статус задаются здесь, а не в роутере. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string
  ) {
    super(message);
  }
}

/** Слова, которые нельзя занимать под код: они уже заняты сайтом. */
const RESERVED = new Set([
  "api",
  "d",
  "ru",
  "en",
  "fr",
  "de",
  "es",
  "admin",
  "app",
  "new",
  "edit",
  "stats",
  "login",
  "billing",
  "pro",
  "about",
  "help",
]);

export function randomSlug(): string {
  const bytes = randomBytes(SLUG_LENGTH);
  let out = "";
  for (let i = 0; i < SLUG_LENGTH; i++) out += SLUG_ALPHABET[bytes[i] % SLUG_ALPHABET.length];
  return out;
}

/** Пользовательский слаг: строчные латинские буквы, цифры и дефис. */
export function validateSlug(value: string): string {
  const slug = value.trim().toLowerCase();
  if (slug.length < 3 || slug.length > 32) {
    throw new ApiError(400, "slug_length", "Слаг должен быть от 3 до 32 символов");
  }
  if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(slug)) {
    throw new ApiError(400, "slug_symbols", "Только латинские буквы, цифры и дефис");
  }
  if (RESERVED.has(slug)) throw new ApiError(409, "slug_reserved", "Этот адрес занят");
  return slug;
}

/**
 * Проверяет адрес назначения. Разрешены только http и https:
 * `javascript:` и `data:` в редиректе — дыра, а не ссылка.
 */
/** Проверяет содержимое по виду: ссылка — адрес, остальное — непустая строка. */
export function normalizePayload(kind: CodeKind, input: string, selfHost?: string): string {
  if (kind === "link") return normalizeUrl(input, selfHost);
  const value = input.trim();
  if (!value) throw new ApiError(400, "payload_empty", "Содержимое пустое");
  if (value.length > MAX_PAYLOAD_LENGTH) {
    throw new ApiError(400, "payload_long", `Содержимое длиннее ${MAX_PAYLOAD_LENGTH} символов`);
  }
  return value;
}

export function normalizeUrl(input: string, selfHost = "qr-ix.com"): string {
  const raw = input.trim();
  if (!raw) throw new ApiError(400, "url_empty", "Нужен адрес, куда вести код");

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    // без схемы считаем, что человек имел в виду https
    try {
      parsed = new URL(`https://${raw}`);
    } catch {
      throw new ApiError(400, "url_invalid", "Это не похоже на адрес");
    }
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new ApiError(400, "url_scheme", "Поддерживаются только http и https");
  }
  if (parsed.href.length > MAX_URL_LENGTH) {
    throw new ApiError(400, "url_long", `Адрес длиннее ${MAX_URL_LENGTH} символов`);
  }
  // код на себя — это петля редиректов
  if (parsed.hostname === selfHost || parsed.hostname.endsWith(`.${selfHost}`)) {
    if (parsed.pathname.startsWith("/d/")) {
      throw new ApiError(400, "url_loop", "Нельзя вести динамический код на другой динамический код");
    }
  }

  return parsed.href;
}

/** Грубая группа устройства: телефон, планшет, компьютер. */
export function deviceClass(userAgent: string): "phone" | "tablet" | "desktop" {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk/.test(ua)) return "tablet";
  if (/mobi|iphone|ipod|android.*mobile|windows phone/.test(ua)) return "phone";
  return "desktop";
}

export type CreateContext = {
  /** Аккаунт владельца: без него динамический код не создать. */
  userId: string;
  /** Сколько кодов разрешено тарифом; по умолчанию — бесплатный. */
  codesLimit?: number;
  /** Разрешён ли свой короткий адрес на этом тарифе. */
  allowCustomSlug?: boolean;
  /** Проверенная лицензия. */
  license?: LicensePayload;
  /** Код страны из заголовков хостинга — только для статистики. */
  now?: number;
  baseUrl: string;
  selfHost?: string;
};

export type CreateResult = { code: Code };

/** Создаёт код, принадлежащий аккаунту. */
export async function createCode(
  store: Store,
  input: CreateInput,
  ctx: CreateContext
): Promise<CreateResult> {
  const now = ctx.now ?? Date.now();
  const kind: CodeKind = input.kind && CODE_KINDS.includes(input.kind) ? input.kind : "link";
  const url = normalizePayload(kind, input.url, ctx.selfHost);
  if (!ctx.userId) throw new ApiError(401, "auth_required", "Нужен вход в аккаунт");

  if (input.slug && ctx.allowCustomSlug === false) {
    throw new ApiError(403, "plan_required", "Свой короткий адрес доступен на платном тарифе");
  }

  if (!ctx.license) {
    const owned = await store.userCodes(ctx.userId);
    // считаем только живые коды: удалённые не должны держать лимит
    let alive = 0;
    for (const slug of owned) {
      if (await store.getCode(slug)) alive += 1;
    }
    const limit = ctx.codesLimit ?? planLimits("free").codes;
    if (alive >= limit) {
      throw new ApiError(402, "limit_reached", `На этом тарифе доступно ${limit} кодов`);
    }
  }

  let slug: string;
  if (input.slug) {
    slug = validateSlug(input.slug);
    if (await store.getCode(slug)) {
      throw new ApiError(409, "slug_taken", "Этот адрес уже занят");
    }
  } else {
    // 6 попыток: вероятность коллизии на 7 символах ничтожна
    for (let i = 0; i < 6; i++) {
      const candidate = randomSlug();
      if (!(await store.getCode(candidate))) {
        slug = candidate;
        break;
      }
    }
    if (!slug!) throw new ApiError(500, "slug_failed", "Не удалось подобрать адрес");
  }

  const code: Code = {
    v: SCHEMA_VERSION,
    slug,
    kind,
    url,
    ownerId: ctx.userId,
    createdAt: now,
    updatedAt: now,
    scans: 0,
    paused: false,
    ...(ctx.license ? { license: ctx.license.id } : {}),
  };

  await store.putCode(code);
  await store.addUserCode(ctx.userId, slug);

  return { code };
}

/** Загружает код и проверяет, что он принадлежит этому аккаунту. */
export async function requireOwner(store: Store, slug: string, userId: string): Promise<Code> {
  const code = await store.getCode(slug);
  if (!code) throw new ApiError(404, "not_found", "Код не найден");
  if (code.ownerId !== userId) {
    throw new ApiError(403, "forbidden", "Этот код принадлежит другому аккаунту");
  }
  return code;
}

export async function updateCode(
  store: Store,
  slug: string,
  userId: string,
  patch: UpdateInput,
  selfHost?: string
): Promise<Code> {
  const code = await requireOwner(store, slug, userId);
  if (patch.url !== undefined) {
    code.url = normalizePayload(code.kind ?? "link", patch.url, selfHost);
  }
  if (patch.paused !== undefined) code.paused = Boolean(patch.paused);
  code.updatedAt = Date.now();
  await store.putCode(code);
  return code;
}

export async function deleteCode(store: Store, slug: string, userId: string): Promise<void> {
  const code = await requireOwner(store, slug, userId);
  await store.deleteCode(slug);
  await store.removeUserCode(code.ownerId, slug);
}

/** Все коды аккаунта, свежие сверху. */
export async function listCodes(store: Store, userId: string, baseUrl: string): Promise<PublicCode[]> {
  const slugs = await store.userCodes(userId);
  const out: PublicCode[] = [];
  for (const slug of slugs) {
    const code = await store.getCode(slug);
    if (code && code.ownerId === userId) out.push(publicCode(code, baseUrl));
  }
  return out.sort((a, b) => b.createdAt - a.createdAt);
}

export function publicCode(code: Code, baseUrl: string): PublicCode {
  return {
    slug: code.slug,
    kind: code.kind ?? "link",
    url: code.url,
    createdAt: code.createdAt,
    updatedAt: code.updatedAt,
    scans: code.scans,
    paused: Boolean(code.paused),
    shortUrl: `${baseUrl.replace(/\/+$/, "")}/d/${code.slug}`,
  };
}

export type ScanContext = {
  /** Хеш IP с суточной солью: сам адрес не хранится. */
  visitorId: string;
  country?: string;
  userAgent?: string;
  now?: number;
};

export type ScanResult =
  | { kind: "redirect"; url: string }
  | { kind: "page"; codeKind: CodeKind; payload: string }
  | { kind: "paused" }
  | { kind: "missing" };

/**
 * Обрабатывает скан: считает переход и говорит, куда вести.
 * Повторный скан того же человека в те же сутки не раздувает статистику,
 * но общий счётчик растёт всегда — это число сканов, а не людей.
 */
export async function handleScan(
  store: Store,
  slug: string,
  ctx: ScanContext
): Promise<ScanResult> {
  const code = await store.getCode(slug);
  if (!code) return { kind: "missing" };
  if (code.paused) return { kind: "paused" };

  const now = ctx.now ?? Date.now();
  await store.incrScans(slug);

  const fresh = await store.markVisit(slug, ctx.visitorId, 60 * 60 * 24);
  if (fresh) {
      await store.recordDay(
      slug,
      dayKey(now),
      ctx.country || "??",
      deviceClass(ctx.userAgent ?? "")
    );
  }

  // ссылка уходит редиректом; остальное показывает страницу с содержимым
  const codeKind = code.kind ?? "link";
  if (codeKind === "link") return { kind: "redirect", url: code.url };
  return { kind: "page", codeKind, payload: code.url };
}

export type Stats = {
  total: number;
  days: Record<string, DayStats>;
};

export async function codeStats(
  store: Store,
  slug: string,
  userId: string,
  days = 30
): Promise<Stats> {
  const code = await requireOwner(store, slug, userId);
  return { total: code.scans, days: await store.days(slug, days) };
}
