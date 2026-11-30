/**
 * Клиент аккаунтов.
 *
 * Сессия живёт в httponly-cookie, поэтому в JavaScript её нет: запросы идут
 * с `credentials: "same-origin"`, а состояние узнаём запросом `/api/auth/me`.
 */

export type Account = {
  id: string;
  email: string;
  name?: string;
  plan: string;
  /** Есть ли пароль: у входа только через Google или GitHub его нет. */
  hasPassword?: boolean;
};

/** Смена пароля из кабинета. */
export async function changePassword(input: {
  current?: string;
  next: string;
}): Promise<void> {
  const res = await fetch("/api/auth/password", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { message?: string };
    throw new AuthError(400, "password", data.message ?? "Не удалось поменять пароль");
  }
}

/** Запрос письма для сброса пароля. */
export async function requestReset(
  email: string
): Promise<{ sent: boolean; devToken?: string }> {
  const res = await fetch("/api/auth/reset/request", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new AuthError(400, "reset", "Не удалось отправить письмо");
  return (await res.json()) as { sent: boolean; devToken?: string };
}

/** Новый пароль по ссылке из письма. */
export async function confirmReset(token: string, next: string): Promise<void> {
  const res = await fetch("/api/auth/reset/confirm", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, next }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { message?: string };
    throw new AuthError(400, "reset", data.message ?? "Ссылка устарела");
  }
}

export class AuthError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string
  ) {
    super(message);
  }
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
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
    const message = typeof data.message === "string" ? data.message : `Ошибка ${res.status}`;
    throw new AuthError(res.status, code, message);
  }
  return data as T;
}

/** Текущий пользователь или null, если не вошёл. */
export async function currentUser(): Promise<Account | null> {
  try {
    const data = await call<{ user: Account }>("/api/auth/me");
    return data.user;
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) return null;
    return null;
  }
}

export async function register(email: string, password: string): Promise<Account> {
  const data = await call<{ user: Account }>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return data.user;
}

export async function login(email: string, password: string): Promise<Account> {
  const data = await call<{ user: Account }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return data.user;
}

export async function logout(): Promise<void> {
  await call("/api/auth/logout", { method: "POST", body: JSON.stringify({}) });
}

export type Providers = { google: boolean; github: boolean };

/** Какие внешние входы настроены на этом развёртывании. */
export async function providersAvailable(): Promise<Providers> {
  try {
    const res = await fetch("/api/health", { credentials: "same-origin" });
    if (!res.ok) return { google: false, github: false };
    const data = (await res.json()) as { google?: boolean; github?: boolean };
    return { google: Boolean(data.google), github: Boolean(data.github) };
  } catch {
    return { google: false, github: false };
  }
}

/** Начать вход через Google: сервер сам уведёт на accounts.google.com. */
export function startGoogle(): void {
  window.location.href = "/api/auth/google";
}

/** Начать вход через GitHub: сервер сам уведёт на github.com. */
export function startGithub(): void {
  window.location.href = "/api/auth/github";
}
