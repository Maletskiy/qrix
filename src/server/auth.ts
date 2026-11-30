/**
 * Аккаунты, пароли и сессии.
 *
 * Пароль храним только как scrypt-хеш с солью: восстановить его нельзя,
 * а сравнение идёт без утечки времени. Сессия — случайный токен в
 * httponly-cookie; в базе лежит его SHA-256, поэтому украденная база не
 * даёт войти.
 */
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { Session, User } from "./schema";
import { SESSION_DAYS } from "./schema";
import type { Store } from "./store";

/** Параметры scrypt: N=16384, r=8, p=1 — разумно для serverless. */
const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LEN = 32;

export class AuthError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string
  ) {
    super(message);
  }
}

/** Единый вид адреса: нижний регистр и без пробелов. */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function validateEmail(value: string): string {
  const email = normalizeEmail(value);
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email) || email.length > 254) {
    throw new AuthError(400, "email_invalid", "Это не похоже на адрес почты");
  }
  return email;
}

export function validatePassword(value: string): string {
  if (value.length < 8) {
    throw new AuthError(400, "password_short", "Пароль короче 8 символов");
  }
  if (value.length > 200) {
    throw new AuthError(400, "password_long", "Слишком длинный пароль");
  }
  return value;
}

/** scrypt$N$r$p$соль$хеш — формат самодостаточный, параметры можно менять. */
export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, KEY_LEN, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
  });
  return [
    "scrypt",
    SCRYPT_N,
    SCRYPT_R,
    SCRYPT_P,
    salt.toString("base64"),
    hash.toString("base64"),
  ].join("$");
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, saltB64, hashB64] = parts;
  const salt = Buffer.from(saltB64, "base64");
  const expected = Buffer.from(hashB64, "base64");
  const actual = scryptSync(password, salt, expected.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p),
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/** Хеш токена сессии: в базе лежит только он. */
export function tokenHash(token: string): string {
  return createHash("sha256").update(`qrix-session:${token}`).digest("hex");
}

export function newUserId(): string {
  return `u_${randomBytes(9).toString("base64url")}`;
}

export function newSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

/** Создаёт пользователя и сессию; возвращает токен для cookie. */
export async function register(
  store: Store,
  input: { email: string; password?: string; googleId?: string; name?: string }
): Promise<{ user: User; token: string }> {
  const email = validateEmail(input.email);

  const existing = await store.getUserByEmail(email);
  if (existing) {
    // аккаунт, созданный через Google, можно «донастроить» паролем
    if (existing.googleId && !existing.passHash && input.password) {
      existing.passHash = hashPassword(validatePassword(input.password));
      await store.putUser(existing);
      return { user: existing, token: await startSession(store, existing.id) };
    }
    throw new AuthError(409, "email_taken", "Такая почта уже зарегистрирована");
  }

  const user: User = {
    v: 1,
    id: newUserId(),
    email,
    passHash: input.password ? hashPassword(validatePassword(input.password)) : undefined,
    googleId: input.googleId,
    name: input.name,
    plan: "free",
    createdAt: Date.now(),
  };

  await store.putUser(user);
  await store.setEmailIndex(email, user.id);

  return { user, token: await startSession(store, user.id) };
}

/** Проверяет почту и пароль. Одинаковый ответ на «нет такого» и «пароль не тот». */
export async function login(
  store: Store,
  input: { email: string; password: string }
): Promise<{ user: User; token: string }> {
  const email = normalizeEmail(input.email);
  const user = await store.getUserByEmail(email);

  if (!user || !user.passHash || !verifyPassword(input.password, user.passHash)) {
    throw new AuthError(401, "credentials", "Почта или пароль не подходят");
  }

  return { user, token: await startSession(store, user.id) };
}

export type Provider = "google" | "github";

/**
 * Аккаунт по внешнему провайдеру.
 *
 * Сначала ищем по почте: если человек уже регистрировался паролем, вход
 * через Google или GitHub просто привязывается к тому же аккаунту, а не
 * создаёт второй с той же почтой.
 */
export async function loginWithProvider(
  store: Store,
  provider: Provider,
  input: { providerId: string; email: string; name?: string }
): Promise<{ user: User; token: string }> {
  const email = validateEmail(input.email);

  const byEmail = await store.getUserByEmail(email);
  if (byEmail) {
    const field = provider === "google" ? "googleId" : "githubId";
    if (!byEmail[field]) {
      byEmail[field] = input.providerId;
      if (input.name && !byEmail.name) byEmail.name = input.name;
      await store.putUser(byEmail);
    }
    return { user: byEmail, token: await startSession(store, byEmail.id) };
  }

  const user: User = {
    v: 1,
    id: newUserId(),
    email,
    [provider === "google" ? "googleId" : "githubId"]: input.providerId,
    name: input.name,
    plan: "free",
    createdAt: Date.now(),
  };
  await store.putUser(user);
  await store.setEmailIndex(email, user.id);
  return { user, token: await startSession(store, user.id) };
}

/** Совместимая обёртка: тесты и старый код зовут её по имени. */
export function loginWithGoogle(
  store: Store,
  input: { googleId: string; email: string; name?: string }
): Promise<{ user: User; token: string }> {
  return loginWithProvider(store, "google", {
    providerId: input.googleId,
    email: input.email,
    name: input.name,
  });
}

/** Новая сессия на 30 дней. */
export async function startSession(store: Store, userId: string): Promise<string> {
  const token = newSessionToken();
  const now = Date.now();
  const session: Session = {
    userId,
    createdAt: now,
    expiresAt: now + SESSION_DAYS * 86400_000,
  };
  await store.putSession(tokenHash(token), session);
  return token;
}

/** Пользователь по токену cookie; null, если сессии нет или она истекла. */
export async function userBySession(store: Store, token: string): Promise<User | null> {
  if (!token) return null;
  const session = await store.getSession(tokenHash(token));
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    await store.deleteSession(tokenHash(token));
    return null;
  }
  return store.getUser(session.userId);
}

export async function endSession(store: Store, token: string): Promise<void> {
  if (token) await store.deleteSession(tokenHash(token));
}

/** Публичная карточка пользователя: без хешей и служебных полей. */
export function publicUser(user: User): { id: string; email: string; name?: string; plan: string } {
  return { id: user.id, email: user.email, name: user.name, plan: user.plan };
}
