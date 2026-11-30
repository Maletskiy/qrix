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
};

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
