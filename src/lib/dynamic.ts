/**
 * Клиент динамических QR.
 *
 * Серверная часть живёт в `src/server`, здесь только запросы и локальная
 * память браузера. Ключи доступа к своим кодам хранятся в localStorage:
 * аккаунтов нет, поэтому браузер — единственное место, где ключ и остаётся.
 * Сам ключ уходит на сервер только в заголовке, в адресной строке его нет.
 */


export type DynamicCode = {
  slug: string;
  url: string;
  createdAt: number;
  updatedAt: number;
  scans: number;
  paused: boolean;
  shortUrl: string;

};

export type DayStats = {
  scans: number;
  countries: Record<string, number>;
  devices: Record<string, number>;
};

export type DynamicStats = { total: number; days: Record<string, DayStats> };

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string
  ) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    credentials: "same-origin",
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });

  const text = await res.text();
  const data = text ? (JSON.parse(text) as Record<string, unknown>) : {};

  if (!res.ok) {
    const code = typeof data.error === "string" ? data.error : "http";
    const message =
      typeof data.message === "string" ? data.message : `Ошибка ${res.status}`;
    throw new ApiError(res.status, code, message);
  }

  return data as T;
}

/** Создаёт код в аккаунте текущего пользователя. */
export async function createDynamicCode(input: {
  url: string;
  /** Вид содержимого: ссылка уходит редиректом, остальное отдаёт страницу. */
  kind?: string;
  slug?: string;
  license?: string;
}): Promise<DynamicCode> {
  const body: Record<string, string> = { url: input.url };
  if (input.kind) body.kind = input.kind;
  if (input.slug?.trim()) body.slug = input.slug.trim();

  const result = await request<{ code: DynamicCode }>("/api/codes", {
    method: "POST",
    headers: input.license ? { "x-qrix-license": input.license } : undefined,
    body: JSON.stringify(body),
  });

  return result.code;
}

/** Обновляет адрес назначения или ставит код на паузу. */
export async function updateDynamicCode(
  slug: string,
  patch: { url?: string; paused?: boolean }
): Promise<DynamicCode> {
  const result = await request<{ code: DynamicCode }>(`/api/codes/${slug}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
  return result.code;
}

export async function deleteDynamicCode(slug: string): Promise<void> {
  await request(`/api/codes/${slug}`, { method: "DELETE" });
}

export async function dynamicStats(slug: string): Promise<DynamicStats> {
  return request<DynamicStats>(`/api/codes/${slug}/stats`);
}

/** Список кодов аккаунта. */
export async function refreshDynamicCodes(): Promise<DynamicCode[]> {
  const result = await request<{ codes: DynamicCode[] }>("/api/codes");
  return result.codes;
}

/** Короткая дата для карточки: 26 ноя, без года — коды живут недолго. */
export function shortDate(time: number, lang: string): string {
  try {
    return new Date(time).toLocaleDateString(lang, { day: "numeric", month: "short" });
  } catch {
    return new Date(time).toISOString().slice(0, 10);
  }
}
