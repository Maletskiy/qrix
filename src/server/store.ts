/**
 * Хранилище динамических кодов.
 *
 * Два адаптера с одним интерфейсом:
 * - `FileStore` — локальная разработка и проверки: один JSON-файл, без сети;
 * - `RedisStore` — прод: Upstash Redis по REST, бесплатного тарифа хватает
 *   на первые сотни кодов.
 *
 * Прод-адаптер говорит с Upstash по REST напрямую: команды уходят одним
 * POST, без клиентской библиотеки в горячем пути.
 */
import { redisConfig } from "../../lib/redis";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import type { Code, DayStats, Invoice, Session, User } from "./schema";

export type RateLimit = { ok: boolean; remaining: number };

export interface Store {
  /** Какое хранилище подключено: видно в /api/health и в логах. */
  readonly kind: "file" | "redis";
  getCode(slug: string): Promise<Code | null>;
  putCode(code: Code): Promise<void>;
  deleteCode(slug: string): Promise<void>;
  /** Слаги, которые принадлежат пользователю. */
  userCodes(userId: string): Promise<string[]>;
  addUserCode(userId: string, slug: string): Promise<void>;
  removeUserCode(userId: string, slug: string): Promise<void>;

  /** Счета на оплату тарифа. */
  putInvoice(invoice: Invoice): Promise<void>;
  getInvoice(id: string): Promise<Invoice | null>;
  addUserInvoice(userId: string, invoiceId: string): Promise<void>;
  userInvoices(userId: string): Promise<Invoice[]>;

  /** Одноразовые токены сброса пароля: хеш → аккаунт и срок. */
  putReset(tokenHash: string, userId: string, expires: number): Promise<void>;
  takeReset(tokenHash: string): Promise<{ userId: string; expires: number } | null>;

  /** Аккаунты и сессии. */
  getUser(id: string): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  putUser(user: User): Promise<void>;
  setEmailIndex(email: string, userId: string): Promise<void>;
  putSession(tokenHash: string, session: Session): Promise<void>;
  getSession(tokenHash: string): Promise<Session | null>;
  deleteSession(tokenHash: string): Promise<void>;
  /** Закрывает все сессии аккаунта: после смены пароля. */
  dropUserSessions(userId: string): Promise<void>;
  /** Атомарно увеличивает общий счётчик и возвращает новое значение. */
  incrScans(slug: string): Promise<number>;
  /** Записывает один уникальный визит в статистику дня: скан, страну, устройство. */
  recordDay(slug: string, day: string, country: string, device: string): Promise<void>;
  /** Дневная статистика за последние `days` дней. */
  days(slug: string, days: number): Promise<Record<string, DayStats>>;
  /** Счётчик с окном: защита от перебора и от накрутки сканов. */
  rateLimit(bucket: string, limit: number, windowSec: number): Promise<RateLimit>;
  /** Отметка «этот посетитель уже учтён сегодня», чтобы не считать повторно. */
  markVisit(slug: string, visitorId: string, ttlSec: number): Promise<boolean>;
}

/** Дата в виде 2026-11-26, по UTC — чтобы не зависеть от часового пояса. */
export function dayKey(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

/** Список дат за последние n дней, включая сегодняшнюю. */
export function lastDays(days: number, now = Date.now()): string[] {
  const out: string[] = [];
  for (let i = days - 1; i >= 0; i--) out.push(dayKey(now - i * 86400000));
  return out;
}

type FileState = {
  codes: Record<string, Code>;
  users: Record<string, User>;
  emails: Record<string, string>;
  sessions: Record<string, Session>;
  userCodes: Record<string, string[]>;
  invoices: Record<string, Invoice>;
  userInvoices: Record<string, string[]>;
  resets: Record<string, { userId: string; expires: number }>;
  days: Record<string, Record<string, DayStats>>;
  visits: Record<string, number>;
  limits: Record<string, { count: number; reset: number }>;
};

/**
 * Файловое хранилище для локальной разработки: всё в памяти процесса,
 * сброс на диск после каждой записи. Многопроцессность не поддерживается —
 * для проверок и `npm run dev` этого достаточно.
 */
export class FileStore implements Store {
  readonly kind = "file" as const;
  private state: FileState;
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private path: string) {
    this.state = this.load();
  }

  private load(): FileState {
    try {
      const raw = readFileSync(this.path, "utf8");
      const parsed = JSON.parse(raw) as Partial<FileState>;
      return {
        codes: parsed.codes ?? {},
        users: parsed.users ?? {},
        emails: parsed.emails ?? {},
        sessions: parsed.sessions ?? {},
        userCodes: parsed.userCodes ?? {},
        invoices: parsed.invoices ?? {},
        userInvoices: parsed.userInvoices ?? {},
        resets: parsed.resets ?? {},
        days: parsed.days ?? {},
        visits: parsed.visits ?? {},
        limits: parsed.limits ?? {},
      };
    } catch {
      return {
        codes: {},
        users: {},
        emails: {},
        sessions: {},
        userCodes: {},
        invoices: {},
        userInvoices: {},
        resets: {},
        days: {},
        visits: {},
        limits: {},
      };
    }
  }

  /** Запись через очередь: параллельные запросы не затирают друг друга. */
  private flush(): Promise<void> {
    const snapshot = JSON.stringify(this.state);
    this.queue = this.queue.then(() => {
      try {
        this.write(snapshot, this.path);
      } catch {
        // на serverless каталог проекта только на чтение: уходим во временный,
        // чтобы предпросмотр не падал. Данные там живут до перезапуска.
        this.path = join(tmpdir(), "qrix-dynamic.json");
        this.write(snapshot, this.path);
      }
    });
    return this.queue as Promise<void>;
  }

  private write(snapshot: string, path: string): void {
    mkdirSync(dirname(path), { recursive: true });
    const tmp = `${path}.tmp`;
    writeFileSync(tmp, snapshot, "utf8");
    renameSync(tmp, path);
  }

  async getCode(slug: string): Promise<Code | null> {
    return this.state.codes[slug] ?? null;
  }

  async putCode(code: Code): Promise<void> {
    this.state.codes[code.slug] = code;
    await this.flush();
  }

  async deleteCode(slug: string): Promise<void> {
    delete this.state.codes[slug];
    delete this.state.days[slug];
    await this.flush();
  }

  async userCodes(userId: string): Promise<string[]> {
    return this.state.userCodes[userId] ?? [];
  }

  async addUserCode(userId: string, slug: string): Promise<void> {
    const list = this.state.userCodes[userId] ?? [];
    if (!list.includes(slug)) list.push(slug);
    this.state.userCodes[userId] = list;
    await this.flush();
  }

  async removeUserCode(userId: string, slug: string): Promise<void> {
    const list = this.state.userCodes[userId] ?? [];
    this.state.userCodes[userId] = list.filter((s) => s !== slug);
    await this.flush();
  }

  async putReset(tokenHash: string, userId: string, expires: number): Promise<void> {
    this.state.resets[tokenHash] = { userId, expires };
    await this.flush();
  }

  async takeReset(tokenHash: string): Promise<{ userId: string; expires: number } | null> {
    const record = this.state.resets[tokenHash];
    if (!record) return null;
    delete this.state.resets[tokenHash];
    await this.flush();
    // просроченный токен не даёт войти, но и не остаётся в базе
    return record.expires > Date.now() ? record : null;
  }

  async dropUserSessions(userId: string): Promise<void> {
    for (const [hash, session] of Object.entries(this.state.sessions)) {
      if (session.userId === userId) delete this.state.sessions[hash];
    }
    await this.flush();
  }

  async putInvoice(invoice: Invoice): Promise<void> {
    this.state.invoices[invoice.id] = invoice;
    await this.flush();
  }

  async getInvoice(id: string): Promise<Invoice | null> {
    return this.state.invoices[id] ?? null;
  }

  async addUserInvoice(userId: string, invoiceId: string): Promise<void> {
    const list = this.state.userInvoices[userId] ?? [];
    if (!list.includes(invoiceId)) list.unshift(invoiceId);
    this.state.userInvoices[userId] = list;
    await this.flush();
  }

  async userInvoices(userId: string): Promise<Invoice[]> {
    const ids = this.state.userInvoices[userId] ?? [];
    return ids.map((id) => this.state.invoices[id]).filter(Boolean);
  }

  async getUser(id: string): Promise<User | null> {
    return this.state.users[id] ?? null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const id = this.state.emails[email.trim().toLowerCase()];
    return id ? (this.state.users[id] ?? null) : null;
  }

  async putUser(user: User): Promise<void> {
    this.state.users[user.id] = user;
    await this.flush();
  }

  async setEmailIndex(email: string, userId: string): Promise<void> {
    this.state.emails[email.trim().toLowerCase()] = userId;
    await this.flush();
  }

  async putSession(tokenHash: string, session: Session): Promise<void> {
    this.state.sessions[tokenHash] = session;
    await this.flush();
  }

  async getSession(tokenHash: string): Promise<Session | null> {
    return this.state.sessions[tokenHash] ?? null;
  }

  async deleteSession(tokenHash: string): Promise<void> {
    delete this.state.sessions[tokenHash];
    await this.flush();
  }

  async incrScans(slug: string): Promise<number> {
    const code = this.state.codes[slug];
    if (!code) return 0;
    code.scans += 1;
    await this.flush();
    return code.scans;
  }

  async recordDay(slug: string, day: string, country: string, device: string): Promise<void> {
    const perSlug = (this.state.days[slug] ??= {});
    const dayStats = (perSlug[day] ??= { scans: 0, countries: {}, devices: {} });
    dayStats.scans += 1;
    dayStats.countries[country] = (dayStats.countries[country] ?? 0) + 1;
    dayStats.devices[device] = (dayStats.devices[device] ?? 0) + 1;
    await this.flush();
  }

  async days(slug: string, count: number): Promise<Record<string, DayStats>> {
    const perSlug = this.state.days[slug] ?? {};
    const out: Record<string, DayStats> = {};
    for (const day of lastDays(count)) {
      if (perSlug[day]) out[day] = perSlug[day];
    }
    return out;
  }

  async rateLimit(bucket: string, limit: number, windowSec: number): Promise<RateLimit> {
    const now = Date.now();
    const entry = this.state.limits[bucket];
    if (!entry || entry.reset < now) {
      this.state.limits[bucket] = { count: 1, reset: now + windowSec * 1000 };
      await this.flush();
      return { ok: true, remaining: limit - 1 };
    }
    entry.count += 1;
    await this.flush();
    return { ok: entry.count <= limit, remaining: Math.max(0, limit - entry.count) };
  }

  async markVisit(slug: string, visitorId: string, ttlSec: number): Promise<boolean> {
    const key = `${slug}:${visitorId}`;
    const now = Date.now();
    const until = this.state.visits[key] ?? 0;
    if (until > now) return false;
    this.state.visits[key] = now + ttlSec * 1000;
    // чистим просроченные, чтобы файл не рос бесконечно
    for (const [k, exp] of Object.entries(this.state.visits)) {
      if (exp < now) delete this.state.visits[k];
    }
    await this.flush();
    return true;
  }
}

/**
 * Upstash Redis по REST.
 *
 * Ключи:
 * - `code:<slug>` — хеш с полями записи;
 * - `owner:<keyHash>` — множество слагов владельца;
 * - `d:<slug>:<day>` — хеш разрезов (scans, c:XX, dev:phone);
 * - `v:<slug>:<visitor>` — отметка уникального визита на сутки;
 * - `rl:<bucket>` — счётчик окна.
 */
export class RedisStore implements Store {
  readonly kind = "redis" as const;

  constructor(
    private readonly url: string,
    private readonly token: string
  ) {}

  /** Выполняет несколько команд одним запросом — так быстрее и дешевле. */
  private async pipeline(commands: unknown[][]): Promise<unknown[]> {
    const res = await fetch(`${this.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
    });
    if (!res.ok) throw new Error(`redis: ${res.status} ${await res.text()}`);
    const data = (await res.json()) as { result: unknown }[];
    return data.map((row) => row.result);
  }

  private async single(command: unknown[]): Promise<unknown> {
    const [result] = await this.pipeline([command]);
    return result;
  }

  async getCode(slug: string): Promise<Code | null> {
    const rows = (await this.single(["HGETALL", `code:${slug}`])) as string[] | null;
    if (!rows || rows.length === 0) return null;
    const map: Record<string, string> = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      v: Number(map.v ?? 1),
      slug,
      // старые записи без поля считаем ссылкой
      kind: (map.kind as Code["kind"]) ?? "link",
      url: map.url,
      ownerId: map.ownerId ?? "",
      createdAt: Number(map.createdAt ?? 0),
      updatedAt: Number(map.updatedAt ?? 0),
      scans: Number(map.scans ?? 0),
      license: map.license || undefined,
      paused: map.paused === "1",
    };
  }

  async putCode(code: Code): Promise<void> {
    await this.pipeline([
      [
        "HSET",
        `code:${code.slug}`,
        "v",
        String(code.v),
        "kind",
        code.kind ?? "link",
        "url",
        code.url,
        "ownerId",
        code.ownerId,
        "createdAt",
        String(code.createdAt),
        "updatedAt",
        String(code.updatedAt),
        "scans",
        String(code.scans),
        "paused",
        code.paused ? "1" : "0",
        ...(code.license ? ["license", code.license] : []),
      ],
      ["SADD", `ucodes:${code.ownerId}`, code.slug],
    ]);
  }

  async deleteCode(slug: string): Promise<void> {
    const code = await this.getCode(slug);
    const commands: unknown[][] = [["DEL", `code:${slug}`]];
    if (code?.ownerId) commands.push(["SREM", `ucodes:${code.ownerId}`, slug]);
    await this.pipeline(commands);
  }

  async userCodes(userId: string): Promise<string[]> {
    const rows = (await this.single(["SMEMBERS", `ucodes:${userId}`])) as string[] | null;
    return rows ?? [];
  }

  async addUserCode(userId: string, slug: string): Promise<void> {
    await this.single(["SADD", `ucodes:${userId}`, slug]);
  }

  async removeUserCode(userId: string, slug: string): Promise<void> {
    await this.single(["SREM", `ucodes:${userId}`, slug]);
  }

  async putReset(tokenHash: string, userId: string, expires: number): Promise<void> {
    await this.single(["SET", `reset:${tokenHash}`, JSON.stringify({ userId, expires }), "PX", String(30 * 60_000)]);
  }

  async takeReset(tokenHash: string): Promise<{ userId: string; expires: number } | null> {
    const raw = (await this.single(["GETDEL", `reset:${tokenHash}`])) as string | null;
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as { userId: string; expires: number };
      return parsed.expires > Date.now() ? parsed : null;
    } catch {
      return null;
    }
  }

  async dropUserSessions(userId: string): Promise<void> {
    const list = (await this.single(["SMEMBERS", `usess:${userId}`])) as string[] | null;
    const commands: unknown[][] = [];
    for (const hash of list ?? []) commands.push(["DEL", `sess:${hash}`]);
    commands.push(["DEL", `usess:${userId}`]);
    await this.pipeline(commands);
  }

  async putInvoice(invoice: Invoice): Promise<void> {
    const fields: string[] = [
      "v",
      String(invoice.v),
      "id",
      invoice.id,
      "userId",
      invoice.userId,
      "plan",
      invoice.plan,
      "period",
      invoice.period,
      "amount",
      String(invoice.amount),
      "currency",
      invoice.currency,
      "status",
      invoice.status,
      "createdAt",
      String(invoice.createdAt),
      "until",
      String(invoice.until),
    ];
    if (invoice.paidAt) fields.push("paidAt", String(invoice.paidAt));
    if (invoice.providerId) fields.push("providerId", invoice.providerId);
    await this.single(["HSET", `inv:${invoice.id}`, ...fields]);
  }

  async getInvoice(id: string): Promise<Invoice | null> {
    const rows = (await this.single(["HGETALL", `inv:${id}`])) as string[] | null;
    if (!rows || rows.length === 0) return null;
    const map: Record<string, string> = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      v: 1,
      id,
      userId: map.userId,
      plan: map.plan as Invoice["plan"],
      period: map.period as Invoice["period"],
      amount: Number(map.amount ?? 0),
      currency: "USDT",
      status: (map.status as Invoice["status"]) ?? "pending",
      createdAt: Number(map.createdAt ?? 0),
      paidAt: map.paidAt ? Number(map.paidAt) : undefined,
      until: Number(map.until ?? 0),
      providerId: map.providerId || undefined,
    };
  }

  async addUserInvoice(userId: string, invoiceId: string): Promise<void> {
    await this.single(["LPUSH", `uinv:${userId}`, invoiceId]);
  }

  async userInvoices(userId: string): Promise<Invoice[]> {
    const ids = (await this.single(["LRANGE", `uinv:${userId}`, "0", "99"])) as string[] | null;
    const out: Invoice[] = [];
    for (const id of ids ?? []) {
      const invoice = await this.getInvoice(id);
      if (invoice) out.push(invoice);
    }
    return out;
  }

  async getUser(id: string): Promise<User | null> {
    const rows = (await this.single(["HGETALL", `user:${id}`])) as string[] | null;
    if (!rows || rows.length === 0) return null;
    const map: Record<string, string> = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      v: Number(map.v ?? 1),
      id,
      email: map.email,
      passHash: map.passHash || undefined,
      googleId: map.googleId || undefined,
      githubId: map.githubId || undefined,
      name: map.name || undefined,
      plan: (map.plan as User["plan"]) ?? "free",
      until: map.until ? Number(map.until) : undefined,
      createdAt: Number(map.createdAt ?? 0),
    };
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const id = (await this.single(["GET", `email:${email.trim().toLowerCase()}`])) as string | null;
    return id ? this.getUser(id) : null;
  }

  async putUser(user: User): Promise<void> {
    const fields: (string | number)[] = [
      "v",
      user.v,
      "email",
      user.email,
      "plan",
      user.plan,
      "createdAt",
      user.createdAt,
    ];
    if (user.passHash) fields.push("passHash", user.passHash);
    if (user.googleId) fields.push("googleId", user.googleId);
    if (user.githubId) fields.push("githubId", user.githubId);
    if (user.name) fields.push("name", user.name);
    if (user.until) fields.push("until", String(user.until));
    await this.single(["HSET", `user:${user.id}`, ...fields]);
  }

  async setEmailIndex(email: string, userId: string): Promise<void> {
    await this.single(["SET", `email:${email.trim().toLowerCase()}`, userId]);
  }

  async putSession(tokenHash: string, session: Session): Promise<void> {
    const ttl = Math.max(60, Math.floor((session.expiresAt - Date.now()) / 1000));
    await this.pipeline([
      [
        "HSET",
        `sess:${tokenHash}`,
        "userId",
        session.userId,
        "createdAt",
        String(session.createdAt),
        "expiresAt",
        String(session.expiresAt),
      ],
      ["EXPIRE", `sess:${tokenHash}`, ttl],
      ["SADD", `usess:${session.userId}`, tokenHash],
      ["EXPIRE", `usess:${session.userId}`, ttl],
    ]);
  }

  async getSession(tokenHash: string): Promise<Session | null> {
    const rows = (await this.single(["HGETALL", `sess:${tokenHash}`])) as string[] | null;
    if (!rows || rows.length === 0) return null;
    const map: Record<string, string> = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      userId: map.userId,
      createdAt: Number(map.createdAt ?? 0),
      expiresAt: Number(map.expiresAt ?? 0),
    };
  }

  async deleteSession(tokenHash: string): Promise<void> {
    await this.single(["DEL", `sess:${tokenHash}`]);
  }

  async incrScans(slug: string): Promise<number> {
    return Number(await this.single(["HINCRBY", `code:${slug}`, "scans", 1]));
  }

  async recordDay(slug: string, day: string, country: string, device: string): Promise<void> {
    const key = `d:${slug}:${day}`;
    await this.pipeline([
      ["HINCRBY", key, "scans", 1],
      ["HINCRBY", key, `c:${country}`, 1],
      ["HINCRBY", key, `dev:${device}`, 1],
      ["EXPIRE", key, 60 * 60 * 24 * 120],
    ]);
  }

  async days(slug: string, count: number): Promise<Record<string, DayStats>> {
    const keys = lastDays(count);
    const rows = (await this.pipeline(keys.map((day) => ["HGETALL", `d:${slug}:${day}`]))) as
      | (string[] | null)[]
      | null;
    const out: Record<string, DayStats> = {};
    keys.forEach((day, index) => {
      const raw = rows?.[index];
      if (!raw || raw.length === 0) return;
      const stats: DayStats = { scans: 0, countries: {}, devices: {} };
      for (let i = 0; i < raw.length; i += 2) {
        const field = raw[i];
        const value = Number(raw[i + 1]);
        if (field === "scans") stats.scans = value;
        else if (field.startsWith("c:")) stats.countries[field.slice(2)] = value;
        else if (field.startsWith("dev:")) stats.devices[field.slice(4)] = value;
      }
      out[day] = stats;
    });
    return out;
  }

  async rateLimit(bucket: string, limit: number, windowSec: number): Promise<RateLimit> {
    const key = `rl:${bucket}`;
    const count = Number(await this.single(["INCR", key]));
    if (count === 1) await this.single(["EXPIRE", key, windowSec]);
    return { ok: count <= limit, remaining: Math.max(0, limit - count) };
  }

  async markVisit(slug: string, visitorId: string, ttlSec: number): Promise<boolean> {
    const result = await this.single(["SET", `v:${slug}:${visitorId}`, "1", "NX", "EX", ttlSec]);
    return result === "OK";
  }
}

/** Выбор адаптера по окружению: есть Redis — используем его, иначе файл. */
export function createStore(env: Record<string, string | undefined>): Store {
  // имена берём через redisConfig: он понимает и UPSTASH_*, и старые QR_DB_*
  const config = redisConfig(env);
  if (config) return new RedisStore(config.url.replace(/\/+$/, ""), config.token);
  return new FileStore(env.QR_DB_FILE || ".qrix/dynamic.json");
}
