// src/server/router.ts
import { createHash as createHash3 } from "node:crypto";

// src/server/codes.ts
import { randomBytes } from "node:crypto";

// src/server/schema.ts
var SCHEMA_VERSION = 1;
var SLUG_LENGTH = 7;
var SLUG_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
var MAX_URL_LENGTH = 2048;
var CODE_KINDS = ["link", "text", "contact", "email", "wifi", "crypto"];
var MAX_PAYLOAD_LENGTH = 4096;
var SESSION_DAYS = 30;

// src/shared/plans.ts
var PLANS = {
  free: {
    id: "free",
    priceMonth: 0,
    priceYear: 0,
    yearDiscount: 0,
    limits: { codes: 3, statsDays: 30, users: 1, customSlug: false, bulk: false, api: false }
  },
  pro: {
    id: "pro",
    priceMonth: 500,
    priceYear: 4800,
    yearDiscount: 20,
    limits: { codes: 50, statsDays: 365, users: 1, customSlug: true, bulk: false, api: false }
  },
  business: {
    id: "business",
    priceMonth: 1500,
    priceYear: 14400,
    yearDiscount: 20,
    limits: { codes: 300, statsDays: 730, users: 5, customSlug: true, bulk: true, api: true }
  }
};
function isPlanId(value) {
  return value === "free" || value === "pro" || value === "business";
}
function isPeriod(value) {
  return value === "month" || value === "year";
}
function planLimits(plan) {
  return PLANS[plan].limits;
}
function priceFor(plan, period) {
  return period === "year" ? PLANS[plan].priceYear : PLANS[plan].priceMonth;
}
function periodMs(period) {
  return period === "year" ? 365 * 864e5 : 30 * 864e5;
}
function nextUntil(currentUntil, period, now) {
  const base = currentUntil && currentUntil > now ? currentUntil : now;
  return base + periodMs(period);
}

// node_modules/@upstash/redis/chunk-HJPPKKDO.mjs
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var error_exports = {};
__export(error_exports, {
  UpstashError: () => UpstashError,
  UpstashJSONParseError: () => UpstashJSONParseError,
  UrlError: () => UrlError
});
var UpstashError = class extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "UpstashError";
  }
};
var UrlError = class extends Error {
  constructor(url) {
    super(
      `Upstash Redis client was passed an invalid URL. You should pass a URL starting with https. Received: "${url}". `
    );
    this.name = "UrlError";
  }
};
var UpstashJSONParseError = class extends UpstashError {
  constructor(body, options) {
    const truncatedBody = body.length > 200 ? body.slice(0, 200) + "..." : body;
    super(`Unable to parse response body: ${truncatedBody}`, options);
    this.name = "UpstashJSONParseError";
  }
};
var MAX_BUFFER_SIZE = 1024 * 1024;

// node_modules/@upstash/redis/nodejs.mjs
var BUILD = /* @__PURE__ */ Symbol("build");
var TextFieldBuilder = class _TextFieldBuilder {
  _noTokenize;
  _noStem;
  _from;
  constructor(noTokenize = { noTokenize: false }, noStem = { noStem: false }, from = { from: null }) {
    this._noTokenize = noTokenize;
    this._noStem = noStem;
    this._from = from;
  }
  noTokenize() {
    return new _TextFieldBuilder({ noTokenize: true }, this._noStem, this._from);
  }
  noStem() {
    return new _TextFieldBuilder(this._noTokenize, { noStem: true }, this._from);
  }
  from(field) {
    return new _TextFieldBuilder(this._noTokenize, this._noStem, { from: field });
  }
  [BUILD]() {
    return {
      type: "TEXT",
      ...this._noTokenize.noTokenize ? { noTokenize: true } : {},
      ...this._noStem.noStem ? { noStem: true } : {},
      ...this._from.from ? { from: this._from.from } : {}
    };
  }
};
var NumericFieldBuilder = class _NumericFieldBuilder {
  type;
  _from;
  constructor(type, from = { from: null }) {
    this.type = type;
    this._from = from;
  }
  from(field) {
    return new _NumericFieldBuilder(this.type, { from: field });
  }
  [BUILD]() {
    return this._from.from ? {
      type: this.type,
      fast: true,
      from: this._from.from
    } : {
      type: this.type,
      fast: true
    };
  }
};
var BoolFieldBuilder = class _BoolFieldBuilder {
  _fast;
  _from;
  constructor(fast = { fast: false }, from = { from: null }) {
    this._fast = fast;
    this._from = from;
  }
  fast() {
    return new _BoolFieldBuilder({ fast: true }, this._from);
  }
  from(field) {
    return new _BoolFieldBuilder(this._fast, { from: field });
  }
  [BUILD]() {
    const hasFast = this._fast.fast;
    const hasFrom = Boolean(this._from.from);
    if (hasFast && hasFrom) {
      return {
        type: "BOOL",
        fast: true,
        from: this._from.from
      };
    }
    if (hasFast) {
      return {
        type: "BOOL",
        fast: true
      };
    }
    if (hasFrom) {
      return {
        type: "BOOL",
        from: this._from.from
      };
    }
    return { type: "BOOL" };
  }
};
var DateFieldBuilder = class _DateFieldBuilder {
  _fast;
  _from;
  constructor(fast = { fast: false }, from = { from: null }) {
    this._fast = fast;
    this._from = from;
  }
  fast() {
    return new _DateFieldBuilder({ fast: true }, this._from);
  }
  from(field) {
    return new _DateFieldBuilder(this._fast, { from: field });
  }
  [BUILD]() {
    const hasFast = this._fast.fast;
    const hasFrom = Boolean(this._from.from);
    if (hasFast && hasFrom) {
      return {
        type: "DATE",
        fast: true,
        from: this._from.from
      };
    }
    if (hasFast) {
      return {
        type: "DATE",
        fast: true
      };
    }
    if (hasFrom) {
      return {
        type: "DATE",
        from: this._from.from
      };
    }
    return { type: "DATE" };
  }
};
var HybridFieldBuilder = class _HybridFieldBuilder {
  _noStem;
  _from;
  constructor(noStem = { noStem: false }, from = { from: null }) {
    this._noStem = noStem;
    this._from = from;
  }
  noStem() {
    return new _HybridFieldBuilder({ noStem: true }, this._from);
  }
  from(field) {
    return new _HybridFieldBuilder(this._noStem, { from: field });
  }
  [BUILD]() {
    return {
      type: "HYBRID",
      ...this._noStem.noStem ? { noStem: true } : {},
      ...this._from.from ? { from: this._from.from } : {}
    };
  }
};
var KeywordFieldBuilder = class {
  [BUILD]() {
    return { type: "KEYWORD" };
  }
};
var FacetFieldBuilder = class {
  [BUILD]() {
    return { type: "FACET" };
  }
};
if (typeof atob === "undefined") {
  global.atob = (b64) => Buffer.from(b64, "base64").toString("utf8");
}

// lib/redis.ts
function read(env, ...names) {
  for (const name of names) {
    const value = env[name];
    if (value && value.trim()) return value.trim();
  }
  return void 0;
}
function redisConfig(env = process.env) {
  const url = read(env, "UPSTASH_REDIS_REST_URL", "QR_DB_URL");
  const token = read(env, "UPSTASH_REDIS_REST_TOKEN", "QR_DB_TOKEN");
  return url && token ? { url, token } : null;
}

// src/server/store.ts
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
function dayKey(time) {
  return new Date(time).toISOString().slice(0, 10);
}
function lastDays(days, now = Date.now()) {
  const out = [];
  for (let i = days - 1; i >= 0; i--) out.push(dayKey(now - i * 864e5));
  return out;
}
var FileStore = class {
  constructor(path) {
    this.path = path;
    this.state = this.load();
  }
  path;
  kind = "file";
  state;
  queue = Promise.resolve();
  load() {
    try {
      const raw = readFileSync(this.path, "utf8");
      const parsed = JSON.parse(raw);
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
        limits: parsed.limits ?? {}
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
        limits: {}
      };
    }
  }
  /** Запись через очередь: параллельные запросы не затирают друг друга. */
  flush() {
    const snapshot = JSON.stringify(this.state);
    this.queue = this.queue.then(() => {
      try {
        this.write(snapshot, this.path);
      } catch {
        this.path = join(tmpdir(), "qrix-dynamic.json");
        this.write(snapshot, this.path);
      }
    });
    return this.queue;
  }
  write(snapshot, path) {
    mkdirSync(dirname(path), { recursive: true });
    const tmp = `${path}.tmp`;
    writeFileSync(tmp, snapshot, "utf8");
    renameSync(tmp, path);
  }
  async getCode(slug) {
    return this.state.codes[slug] ?? null;
  }
  async putCode(code) {
    this.state.codes[code.slug] = code;
    await this.flush();
  }
  async deleteCode(slug) {
    delete this.state.codes[slug];
    delete this.state.days[slug];
    await this.flush();
  }
  async userCodes(userId) {
    return this.state.userCodes[userId] ?? [];
  }
  async addUserCode(userId, slug) {
    const list = this.state.userCodes[userId] ?? [];
    if (!list.includes(slug)) list.push(slug);
    this.state.userCodes[userId] = list;
    await this.flush();
  }
  async removeUserCode(userId, slug) {
    const list = this.state.userCodes[userId] ?? [];
    this.state.userCodes[userId] = list.filter((s) => s !== slug);
    await this.flush();
  }
  async putReset(tokenHash2, userId, expires) {
    this.state.resets[tokenHash2] = { userId, expires };
    await this.flush();
  }
  async takeReset(tokenHash2) {
    const record = this.state.resets[tokenHash2];
    if (!record) return null;
    delete this.state.resets[tokenHash2];
    await this.flush();
    return record.expires > Date.now() ? record : null;
  }
  async dropUserSessions(userId) {
    for (const [hash, session] of Object.entries(this.state.sessions)) {
      if (session.userId === userId) delete this.state.sessions[hash];
    }
    await this.flush();
  }
  async putInvoice(invoice) {
    this.state.invoices[invoice.id] = invoice;
    await this.flush();
  }
  async getInvoice(id) {
    return this.state.invoices[id] ?? null;
  }
  async addUserInvoice(userId, invoiceId) {
    const list = this.state.userInvoices[userId] ?? [];
    if (!list.includes(invoiceId)) list.unshift(invoiceId);
    this.state.userInvoices[userId] = list;
    await this.flush();
  }
  async userInvoices(userId) {
    const ids = this.state.userInvoices[userId] ?? [];
    return ids.map((id) => this.state.invoices[id]).filter(Boolean);
  }
  async getUser(id) {
    return this.state.users[id] ?? null;
  }
  async getUserByEmail(email) {
    const id = this.state.emails[email.trim().toLowerCase()];
    return id ? this.state.users[id] ?? null : null;
  }
  async putUser(user) {
    this.state.users[user.id] = user;
    await this.flush();
  }
  async setEmailIndex(email, userId) {
    this.state.emails[email.trim().toLowerCase()] = userId;
    await this.flush();
  }
  async putSession(tokenHash2, session) {
    this.state.sessions[tokenHash2] = session;
    await this.flush();
  }
  async getSession(tokenHash2) {
    return this.state.sessions[tokenHash2] ?? null;
  }
  async deleteSession(tokenHash2) {
    delete this.state.sessions[tokenHash2];
    await this.flush();
  }
  async incrScans(slug) {
    const code = this.state.codes[slug];
    if (!code) return 0;
    code.scans += 1;
    await this.flush();
    return code.scans;
  }
  async recordDay(slug, day, country, device) {
    const perSlug = this.state.days[slug] ??= {};
    const dayStats = perSlug[day] ??= { scans: 0, countries: {}, devices: {} };
    dayStats.scans += 1;
    dayStats.countries[country] = (dayStats.countries[country] ?? 0) + 1;
    dayStats.devices[device] = (dayStats.devices[device] ?? 0) + 1;
    await this.flush();
  }
  async days(slug, count) {
    const perSlug = this.state.days[slug] ?? {};
    const out = {};
    for (const day of lastDays(count)) {
      if (perSlug[day]) out[day] = perSlug[day];
    }
    return out;
  }
  async rateLimit(bucket, limit, windowSec) {
    const now = Date.now();
    const entry2 = this.state.limits[bucket];
    if (!entry2 || entry2.reset < now) {
      this.state.limits[bucket] = { count: 1, reset: now + windowSec * 1e3 };
      await this.flush();
      return { ok: true, remaining: limit - 1 };
    }
    entry2.count += 1;
    await this.flush();
    return { ok: entry2.count <= limit, remaining: Math.max(0, limit - entry2.count) };
  }
  async markVisit(slug, visitorId2, ttlSec) {
    const key = `${slug}:${visitorId2}`;
    const now = Date.now();
    const until = this.state.visits[key] ?? 0;
    if (until > now) return false;
    this.state.visits[key] = now + ttlSec * 1e3;
    for (const [k, exp] of Object.entries(this.state.visits)) {
      if (exp < now) delete this.state.visits[k];
    }
    await this.flush();
    return true;
  }
};
var RedisStore = class {
  constructor(url, token) {
    this.url = url;
    this.token = token;
  }
  url;
  token;
  kind = "redis";
  /** Выполняет несколько команд одним запросом — так быстрее и дешевле. */
  async pipeline(commands) {
    const res = await fetch(`${this.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(commands)
    });
    if (!res.ok) throw new Error(`redis: ${res.status} ${await res.text()}`);
    const data = await res.json();
    return data.map((row) => row.result);
  }
  async single(command) {
    const [result] = await this.pipeline([command]);
    return result;
  }
  async getCode(slug) {
    const rows = await this.single(["HGETALL", `code:${slug}`]);
    if (!rows || rows.length === 0) return null;
    const map = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      v: Number(map.v ?? 1),
      slug,
      // старые записи без поля считаем ссылкой
      kind: map.kind ?? "link",
      url: map.url,
      ownerId: map.ownerId ?? "",
      createdAt: Number(map.createdAt ?? 0),
      updatedAt: Number(map.updatedAt ?? 0),
      scans: Number(map.scans ?? 0),
      license: map.license || void 0,
      paused: map.paused === "1"
    };
  }
  async putCode(code) {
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
        ...code.license ? ["license", code.license] : []
      ],
      ["SADD", `ucodes:${code.ownerId}`, code.slug]
    ]);
  }
  async deleteCode(slug) {
    const code = await this.getCode(slug);
    const commands = [["DEL", `code:${slug}`]];
    if (code?.ownerId) commands.push(["SREM", `ucodes:${code.ownerId}`, slug]);
    await this.pipeline(commands);
  }
  async userCodes(userId) {
    const rows = await this.single(["SMEMBERS", `ucodes:${userId}`]);
    return rows ?? [];
  }
  async addUserCode(userId, slug) {
    await this.single(["SADD", `ucodes:${userId}`, slug]);
  }
  async removeUserCode(userId, slug) {
    await this.single(["SREM", `ucodes:${userId}`, slug]);
  }
  async putReset(tokenHash2, userId, expires) {
    await this.single(["SET", `reset:${tokenHash2}`, JSON.stringify({ userId, expires }), "PX", String(30 * 6e4)]);
  }
  async takeReset(tokenHash2) {
    const raw = await this.single(["GETDEL", `reset:${tokenHash2}`]);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return parsed.expires > Date.now() ? parsed : null;
    } catch {
      return null;
    }
  }
  async dropUserSessions(userId) {
    const list = await this.single(["SMEMBERS", `usess:${userId}`]);
    const commands = [];
    for (const hash of list ?? []) commands.push(["DEL", `sess:${hash}`]);
    commands.push(["DEL", `usess:${userId}`]);
    await this.pipeline(commands);
  }
  async putInvoice(invoice) {
    const fields = [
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
      String(invoice.until)
    ];
    if (invoice.paidAt) fields.push("paidAt", String(invoice.paidAt));
    if (invoice.providerId) fields.push("providerId", invoice.providerId);
    await this.single(["HSET", `inv:${invoice.id}`, ...fields]);
  }
  async getInvoice(id) {
    const rows = await this.single(["HGETALL", `inv:${id}`]);
    if (!rows || rows.length === 0) return null;
    const map = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      v: 1,
      id,
      userId: map.userId,
      plan: map.plan,
      period: map.period,
      amount: Number(map.amount ?? 0),
      currency: "USDT",
      status: map.status ?? "pending",
      createdAt: Number(map.createdAt ?? 0),
      paidAt: map.paidAt ? Number(map.paidAt) : void 0,
      until: Number(map.until ?? 0),
      providerId: map.providerId || void 0
    };
  }
  async addUserInvoice(userId, invoiceId) {
    await this.single(["LPUSH", `uinv:${userId}`, invoiceId]);
  }
  async userInvoices(userId) {
    const ids = await this.single(["LRANGE", `uinv:${userId}`, "0", "99"]);
    const out = [];
    for (const id of ids ?? []) {
      const invoice = await this.getInvoice(id);
      if (invoice) out.push(invoice);
    }
    return out;
  }
  async getUser(id) {
    const rows = await this.single(["HGETALL", `user:${id}`]);
    if (!rows || rows.length === 0) return null;
    const map = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      v: Number(map.v ?? 1),
      id,
      email: map.email,
      passHash: map.passHash || void 0,
      googleId: map.googleId || void 0,
      githubId: map.githubId || void 0,
      name: map.name || void 0,
      plan: map.plan ?? "free",
      until: map.until ? Number(map.until) : void 0,
      createdAt: Number(map.createdAt ?? 0)
    };
  }
  async getUserByEmail(email) {
    const id = await this.single(["GET", `email:${email.trim().toLowerCase()}`]);
    return id ? this.getUser(id) : null;
  }
  async putUser(user) {
    const fields = [
      "v",
      user.v,
      "email",
      user.email,
      "plan",
      user.plan,
      "createdAt",
      user.createdAt
    ];
    if (user.passHash) fields.push("passHash", user.passHash);
    if (user.googleId) fields.push("googleId", user.googleId);
    if (user.githubId) fields.push("githubId", user.githubId);
    if (user.name) fields.push("name", user.name);
    if (user.until) fields.push("until", String(user.until));
    await this.single(["HSET", `user:${user.id}`, ...fields]);
  }
  async setEmailIndex(email, userId) {
    await this.single(["SET", `email:${email.trim().toLowerCase()}`, userId]);
  }
  async putSession(tokenHash2, session) {
    const ttl = Math.max(60, Math.floor((session.expiresAt - Date.now()) / 1e3));
    await this.pipeline([
      [
        "HSET",
        `sess:${tokenHash2}`,
        "userId",
        session.userId,
        "createdAt",
        String(session.createdAt),
        "expiresAt",
        String(session.expiresAt)
      ],
      ["EXPIRE", `sess:${tokenHash2}`, ttl],
      ["SADD", `usess:${session.userId}`, tokenHash2],
      ["EXPIRE", `usess:${session.userId}`, ttl]
    ]);
  }
  async getSession(tokenHash2) {
    const rows = await this.single(["HGETALL", `sess:${tokenHash2}`]);
    if (!rows || rows.length === 0) return null;
    const map = {};
    for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
    return {
      userId: map.userId,
      createdAt: Number(map.createdAt ?? 0),
      expiresAt: Number(map.expiresAt ?? 0)
    };
  }
  async deleteSession(tokenHash2) {
    await this.single(["DEL", `sess:${tokenHash2}`]);
  }
  async incrScans(slug) {
    return Number(await this.single(["HINCRBY", `code:${slug}`, "scans", 1]));
  }
  async recordDay(slug, day, country, device) {
    const key = `d:${slug}:${day}`;
    await this.pipeline([
      ["HINCRBY", key, "scans", 1],
      ["HINCRBY", key, `c:${country}`, 1],
      ["HINCRBY", key, `dev:${device}`, 1],
      ["EXPIRE", key, 60 * 60 * 24 * 120]
    ]);
  }
  async days(slug, count) {
    const keys = lastDays(count);
    const rows = await this.pipeline(keys.map((day) => ["HGETALL", `d:${slug}:${day}`]));
    const out = {};
    keys.forEach((day, index) => {
      const raw = rows?.[index];
      if (!raw || raw.length === 0) return;
      const stats = { scans: 0, countries: {}, devices: {} };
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
  async rateLimit(bucket, limit, windowSec) {
    const key = `rl:${bucket}`;
    const count = Number(await this.single(["INCR", key]));
    if (count === 1) await this.single(["EXPIRE", key, windowSec]);
    return { ok: count <= limit, remaining: Math.max(0, limit - count) };
  }
  async markVisit(slug, visitorId2, ttlSec) {
    const result = await this.single(["SET", `v:${slug}:${visitorId2}`, "1", "NX", "EX", ttlSec]);
    return result === "OK";
  }
};
function createStore(env) {
  const config = redisConfig(env);
  if (config) return new RedisStore(config.url.replace(/\/+$/, ""), config.token);
  return new FileStore(env.QR_DB_FILE || ".qrix/dynamic.json");
}

// src/server/codes.ts
var ApiError = class extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
  status;
  code;
};
var RESERVED = /* @__PURE__ */ new Set([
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
  "help"
]);
function randomSlug() {
  const bytes = randomBytes(SLUG_LENGTH);
  let out = "";
  for (let i = 0; i < SLUG_LENGTH; i++) out += SLUG_ALPHABET[bytes[i] % SLUG_ALPHABET.length];
  return out;
}
function validateSlug(value) {
  const slug = value.trim().toLowerCase();
  if (slug.length < 3 || slug.length > 32) {
    throw new ApiError(400, "slug_length", "\u0421\u043B\u0430\u0433 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442 3 \u0434\u043E 32 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432");
  }
  if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(slug)) {
    throw new ApiError(400, "slug_symbols", "\u0422\u043E\u043B\u044C\u043A\u043E \u043B\u0430\u0442\u0438\u043D\u0441\u043A\u0438\u0435 \u0431\u0443\u043A\u0432\u044B, \u0446\u0438\u0444\u0440\u044B \u0438 \u0434\u0435\u0444\u0438\u0441");
  }
  if (RESERVED.has(slug)) throw new ApiError(409, "slug_reserved", "\u042D\u0442\u043E\u0442 \u0430\u0434\u0440\u0435\u0441 \u0437\u0430\u043D\u044F\u0442");
  return slug;
}
function normalizePayload(kind, input, selfHost) {
  if (kind === "link") return normalizeUrl(input, selfHost);
  const value = input.trim();
  if (!value) throw new ApiError(400, "payload_empty", "\u0421\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043F\u0443\u0441\u0442\u043E\u0435");
  if (value.length > MAX_PAYLOAD_LENGTH) {
    throw new ApiError(400, "payload_long", `\u0421\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 ${MAX_PAYLOAD_LENGTH} \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432`);
  }
  return value;
}
function normalizeUrl(input, selfHost = "qr-ix.com") {
  const raw = input.trim();
  if (!raw) throw new ApiError(400, "url_empty", "\u041D\u0443\u0436\u0435\u043D \u0430\u0434\u0440\u0435\u0441, \u043A\u0443\u0434\u0430 \u0432\u0435\u0441\u0442\u0438 \u043A\u043E\u0434");
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    try {
      parsed = new URL(`https://${raw}`);
    } catch {
      throw new ApiError(400, "url_invalid", "\u042D\u0442\u043E \u043D\u0435 \u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0430\u0434\u0440\u0435\u0441");
    }
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new ApiError(400, "url_scheme", "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E http \u0438 https");
  }
  if (parsed.href.length > MAX_URL_LENGTH) {
    throw new ApiError(400, "url_long", `\u0410\u0434\u0440\u0435\u0441 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 ${MAX_URL_LENGTH} \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432`);
  }
  if (parsed.hostname === selfHost || parsed.hostname.endsWith(`.${selfHost}`)) {
    if (parsed.pathname.startsWith("/d/")) {
      throw new ApiError(400, "url_loop", "\u041D\u0435\u043B\u044C\u0437\u044F \u0432\u0435\u0441\u0442\u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434");
    }
  }
  return parsed.href;
}
function deviceClass(userAgent) {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk/.test(ua)) return "tablet";
  if (/mobi|iphone|ipod|android.*mobile|windows phone/.test(ua)) return "phone";
  return "desktop";
}
async function createCode(store, input, ctx) {
  const now = ctx.now ?? Date.now();
  const kind = input.kind && CODE_KINDS.includes(input.kind) ? input.kind : "link";
  const url = normalizePayload(kind, input.url, ctx.selfHost);
  if (!ctx.userId) throw new ApiError(401, "auth_required", "\u041D\u0443\u0436\u0435\u043D \u0432\u0445\u043E\u0434 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442");
  if (input.slug && ctx.allowCustomSlug === false) {
    throw new ApiError(403, "plan_required", "\u0421\u0432\u043E\u0439 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043D\u0430 \u043F\u043B\u0430\u0442\u043D\u043E\u043C \u0442\u0430\u0440\u0438\u0444\u0435");
  }
  if (!ctx.license) {
    const owned = await store.userCodes(ctx.userId);
    let alive = 0;
    for (const slug2 of owned) {
      if (await store.getCode(slug2)) alive += 1;
    }
    const limit = ctx.codesLimit ?? planLimits("free").codes;
    if (alive >= limit) {
      throw new ApiError(402, "limit_reached", `\u041D\u0430 \u044D\u0442\u043E\u043C \u0442\u0430\u0440\u0438\u0444\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E ${limit} \u043A\u043E\u0434\u043E\u0432`);
    }
  }
  let slug;
  if (input.slug) {
    slug = validateSlug(input.slug);
    if (await store.getCode(slug)) {
      throw new ApiError(409, "slug_taken", "\u042D\u0442\u043E\u0442 \u0430\u0434\u0440\u0435\u0441 \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442");
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const candidate = randomSlug();
      if (!await store.getCode(candidate)) {
        slug = candidate;
        break;
      }
    }
    if (!slug) throw new ApiError(500, "slug_failed", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043E\u0431\u0440\u0430\u0442\u044C \u0430\u0434\u0440\u0435\u0441");
  }
  const code = {
    v: SCHEMA_VERSION,
    slug,
    kind,
    url,
    ownerId: ctx.userId,
    createdAt: now,
    updatedAt: now,
    scans: 0,
    paused: false,
    ...ctx.license ? { license: ctx.license.id } : {}
  };
  await store.putCode(code);
  await store.addUserCode(ctx.userId, slug);
  return { code };
}
async function requireOwner(store, slug, userId) {
  const code = await store.getCode(slug);
  if (!code) throw new ApiError(404, "not_found", "\u041A\u043E\u0434 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  if (code.ownerId !== userId) {
    throw new ApiError(403, "forbidden", "\u042D\u0442\u043E\u0442 \u043A\u043E\u0434 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 \u0434\u0440\u0443\u0433\u043E\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443");
  }
  return code;
}
async function updateCode(store, slug, userId, patch, selfHost) {
  const code = await requireOwner(store, slug, userId);
  if (patch.url !== void 0) {
    code.url = normalizePayload(code.kind ?? "link", patch.url, selfHost);
  }
  if (patch.paused !== void 0) code.paused = Boolean(patch.paused);
  code.updatedAt = Date.now();
  await store.putCode(code);
  return code;
}
async function deleteCode(store, slug, userId) {
  const code = await requireOwner(store, slug, userId);
  await store.deleteCode(slug);
  await store.removeUserCode(code.ownerId, slug);
}
async function listCodes(store, userId, baseUrl) {
  const slugs = await store.userCodes(userId);
  const out = [];
  for (const slug of slugs) {
    const code = await store.getCode(slug);
    if (code && code.ownerId === userId) out.push(publicCode(code, baseUrl));
  }
  return out.sort((a, b) => b.createdAt - a.createdAt);
}
function publicCode(code, baseUrl) {
  return {
    slug: code.slug,
    kind: code.kind ?? "link",
    url: code.url,
    createdAt: code.createdAt,
    updatedAt: code.updatedAt,
    scans: code.scans,
    paused: Boolean(code.paused),
    shortUrl: `${baseUrl.replace(/\/+$/, "")}/d/${code.slug}`
  };
}
async function handleScan(store, slug, ctx) {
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
  const codeKind = code.kind ?? "link";
  if (codeKind === "link") return { kind: "redirect", url: code.url };
  return { kind: "page", codeKind, payload: code.url };
}
async function codeStats(store, slug, userId, days = 30) {
  const code = await requireOwner(store, slug, userId);
  return { total: code.scans, days: await store.days(slug, days) };
}

// src/server/auth.ts
import { createHash, randomBytes as randomBytes2, scryptSync, timingSafeEqual } from "node:crypto";
var SCRYPT_N = 16384;
var SCRYPT_R = 8;
var SCRYPT_P = 1;
var KEY_LEN = 32;
var AuthError = class extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
  status;
  code;
};
function normalizeEmail(value) {
  return value.trim().toLowerCase();
}
function validateEmail(value) {
  const email = normalizeEmail(value);
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email) || email.length > 254) {
    throw new AuthError(400, "email_invalid", "\u042D\u0442\u043E \u043D\u0435 \u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0430\u0434\u0440\u0435\u0441 \u043F\u043E\u0447\u0442\u044B");
  }
  return email;
}
function validatePassword(value) {
  if (value.length < 8) {
    throw new AuthError(400, "password_short", "\u041F\u0430\u0440\u043E\u043B\u044C \u043A\u043E\u0440\u043E\u0447\u0435 8 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432");
  }
  if (value.length > 200) {
    throw new AuthError(400, "password_long", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C");
  }
  return value;
}
function hashPassword(password) {
  const salt = randomBytes2(16);
  const hash = scryptSync(password, salt, KEY_LEN, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P
  });
  return [
    "scrypt",
    SCRYPT_N,
    SCRYPT_R,
    SCRYPT_P,
    salt.toString("base64"),
    hash.toString("base64")
  ].join("$");
}
function verifyPassword(password, stored) {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, saltB64, hashB64] = parts;
  const salt = Buffer.from(saltB64, "base64");
  const expected = Buffer.from(hashB64, "base64");
  const actual = scryptSync(password, salt, expected.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p)
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
function tokenHash(token) {
  return createHash("sha256").update(`qrix-session:${token}`).digest("hex");
}
function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}
function newUserId() {
  return `u_${randomBytes2(9).toString("base64url")}`;
}
function newSessionToken() {
  return randomBytes2(32).toString("base64url");
}
async function register(store, input) {
  const email = validateEmail(input.email);
  const existing = await store.getUserByEmail(email);
  if (existing) {
    if (existing.googleId && !existing.passHash && input.password) {
      existing.passHash = hashPassword(validatePassword(input.password));
      await store.putUser(existing);
      return { user: existing, token: await startSession(store, existing.id) };
    }
    throw new AuthError(409, "email_taken", "\u0422\u0430\u043A\u0430\u044F \u043F\u043E\u0447\u0442\u0430 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0430");
  }
  const user = {
    v: 1,
    id: newUserId(),
    email,
    passHash: input.password ? hashPassword(validatePassword(input.password)) : void 0,
    googleId: input.googleId,
    name: input.name,
    plan: "free",
    createdAt: Date.now()
  };
  await store.putUser(user);
  await store.setEmailIndex(email, user.id);
  return { user, token: await startSession(store, user.id) };
}
async function login(store, input) {
  const email = normalizeEmail(input.email);
  const user = await store.getUserByEmail(email);
  if (!user || !user.passHash || !verifyPassword(input.password, user.passHash)) {
    throw new AuthError(401, "credentials", "\u041F\u043E\u0447\u0442\u0430 \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0442");
  }
  return { user, token: await startSession(store, user.id) };
}
async function loginWithProvider(store, provider, input) {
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
  const user = {
    v: 1,
    id: newUserId(),
    email,
    [provider === "google" ? "googleId" : "githubId"]: input.providerId,
    name: input.name,
    plan: "free",
    createdAt: Date.now()
  };
  await store.putUser(user);
  await store.setEmailIndex(email, user.id);
  return { user, token: await startSession(store, user.id) };
}
function loginWithGoogle(store, input) {
  return loginWithProvider(store, "google", {
    providerId: input.googleId,
    email: input.email,
    name: input.name
  });
}
async function startSession(store, userId) {
  const token = newSessionToken();
  const now = Date.now();
  const session = {
    userId,
    createdAt: now,
    expiresAt: now + SESSION_DAYS * 864e5
  };
  await store.putSession(tokenHash(token), session);
  return token;
}
async function userBySession(store, token) {
  if (!token) return null;
  const session = await store.getSession(tokenHash(token));
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    await store.deleteSession(tokenHash(token));
    return null;
  }
  return store.getUser(session.userId);
}
async function endSession(store, token) {
  if (token) await store.deleteSession(tokenHash(token));
}
function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    plan: user.plan,
    // по этому флагу кабинет понимает, просить текущий пароль или нет
    hasPassword: Boolean(user.passHash)
  };
}
async function changePassword(store, user, current, next) {
  if (next.length < 8) throw new AuthError(400, "password_short", "\u041F\u0430\u0440\u043E\u043B\u044C \u043A\u043E\u0440\u043E\u0447\u0435 8 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432");
  if (user.passHash) {
    if (!current) throw new AuthError(400, "password_required", "\u041D\u0443\u0436\u0435\u043D \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C");
    const ok = await verifyPassword(current, user.passHash);
    if (!ok) throw new AuthError(401, "password_wrong", "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442");
  }
  const updated = { ...user, passHash: await hashPassword(next) };
  await store.putUser(updated);
}
async function requestPasswordReset(store, email) {
  const normalized = email.trim().toLowerCase();
  const user = await store.getUserByEmail(normalized);
  if (!user) return {};
  const token = randomBytes2(24).toString("base64url");
  const hash = sha256(token);
  await store.putReset(hash, user.id, Date.now() + 30 * 6e4);
  return { token, userId: user.id };
}
async function confirmPasswordReset(store, token, next) {
  if (next.length < 8) throw new AuthError(400, "password_short", "\u041F\u0430\u0440\u043E\u043B\u044C \u043A\u043E\u0440\u043E\u0447\u0435 8 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432");
  const record = await store.takeReset(sha256(token));
  if (!record) throw new AuthError(400, "reset_invalid", "\u0421\u0441\u044B\u043B\u043A\u0430 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430 \u0438\u043B\u0438 \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0430");
  const user = await store.getUser(record.userId);
  if (!user) throw new AuthError(400, "reset_invalid", "\u0421\u0441\u044B\u043B\u043A\u0430 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430 \u0438\u043B\u0438 \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0430");
  await store.putUser({ ...user, passHash: await hashPassword(next) });
  await store.dropUserSessions(user.id);
}

// src/server/license.ts
import { createHmac, timingSafeEqual as timingSafeEqual2 } from "node:crypto";
var PREFIX = "qr1";
function b64url(input) {
  return input.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(input) {
  return Buffer.from(input.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}
function sign(secret, data) {
  return b64url(createHmac("sha256", secret).update(data).digest());
}
function verifyLicense(token, secret, now = Date.now()) {
  const parts = token.trim().split(".");
  if (parts.length !== 3 || parts[0] !== PREFIX) return { ok: false, reason: "format" };
  const [, body, signature] = parts;
  const expected = sign(secret, `${PREFIX}.${body}`);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual2(a, b)) return { ok: false, reason: "signature" };
  let payload;
  try {
    payload = JSON.parse(fromB64url(body).toString("utf8"));
  } catch {
    return { ok: false, reason: "format" };
  }
  if (!payload || payload.v !== 1 || typeof payload.id !== "string") {
    return { ok: false, reason: "format" };
  }
  if (payload.until && payload.until * 1e3 < now) return { ok: false, reason: "expired" };
  return { ok: true, payload };
}

// src/server/mail.ts
async function sendResetEmail(env, to, link) {
  const key = env.RESEND_API_KEY;
  const from = env.MAIL_FROM ?? "Qrix <noreply@qr-ix.com>";
  if (!key) return { sent: false, reason: "no_key" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u0430\u0440\u043E\u043B\u044F Qrix",
        text: [
          "\u041A\u0442\u043E-\u0442\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0438\u043B \u0441\u0431\u0440\u043E\u0441 \u043F\u0430\u0440\u043E\u043B\u044F \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0430\u0434\u0440\u0435\u0441\u0430.",
          "",
          "\u0427\u0442\u043E\u0431\u044B \u0437\u0430\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C, \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",
          link,
          "",
          "\u0421\u0441\u044B\u043B\u043A\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 30 \u043C\u0438\u043D\u0443\u0442 \u0438 \u0441\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043E\u0434\u0438\u043D \u0440\u0430\u0437.",
          "\u0415\u0441\u043B\u0438 \u0432\u044B \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043F\u0440\u043E\u0441\u0438\u043B\u0438, \u043F\u0440\u043E\u0441\u0442\u043E \u0438\u0433\u043D\u043E\u0440\u0438\u0440\u0443\u0439\u0442\u0435 \u043F\u0438\u0441\u044C\u043C\u043E."
        ].join("\n")
      })
    });
    if (!res.ok) return { sent: false, reason: `status_${res.status}` };
    return { sent: true };
  } catch {
    return { sent: false, reason: "network" };
  }
}

// src/server/billing.ts
import { createHash as createHash2, createHmac as createHmac2, randomBytes as randomBytes3, timingSafeEqual as timingSafeEqual3 } from "node:crypto";
function newInvoiceId() {
  return `inv_${randomBytes3(9).toString("base64url")}`;
}
var INVOICE_TTL_MS = 24 * 36e5;
function effectivePlan(user, now = Date.now()) {
  if (user.plan === "free") return "free";
  if (!user.until || user.until <= now) return "free";
  return user.plan;
}
async function createInvoice(store, user, plan, period, now = Date.now()) {
  if (plan === "free") {
    throw new ApiError(400, "plan_free", "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u0442\u0430\u0440\u0438\u0444 \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043E\u043F\u043B\u0430\u0442\u044B");
  }
  const amount = priceFor(plan, period);
  if (amount <= 0) throw new ApiError(400, "price_missing", "\u0423 \u0442\u0430\u0440\u0438\u0444\u0430 \u043D\u0435\u0442 \u0446\u0435\u043D\u044B");
  const invoice = {
    v: 1,
    id: newInvoiceId(),
    userId: user.id,
    plan,
    period,
    amount,
    currency: "USDT",
    status: "pending",
    createdAt: now,
    until: nextUntil(user.until, period, now)
  };
  await store.putInvoice(invoice);
  await store.addUserInvoice(user.id, invoice.id);
  return invoice;
}
function signWebhook(body, secret) {
  return createHmac2("sha256", secret).update(body).digest("hex");
}
function verifyWebhook(body, signature, secret) {
  if (!signature || !secret) return false;
  const expected = Buffer.from(signWebhook(body, secret), "utf8");
  const actual = Buffer.from(signature.trim().toLowerCase(), "utf8");
  return expected.length === actual.length && timingSafeEqual3(expected, actual);
}
async function applyPayment(store, invoiceId, providerId, now = Date.now()) {
  const invoice = await store.getInvoice(invoiceId);
  if (!invoice) throw new ApiError(404, "invoice_missing", "\u0421\u0447\u0451\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  const user = await store.getUser(invoice.userId);
  if (!user) throw new ApiError(404, "user_missing", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  if (invoice.status === "paid") {
    return { invoice, user, duplicate: true };
  }
  if (invoice.status !== "pending") {
    throw new ApiError(409, "invoice_closed", "\u0421\u0447\u0451\u0442 \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442");
  }
  const paid = {
    ...invoice,
    status: "paid",
    paidAt: now,
    providerId: providerId ?? invoice.providerId
  };
  const until = nextUntil(user.until, invoice.period, now);
  const updated = { ...user, plan: invoice.plan, until };
  await store.putInvoice({ ...paid, until });
  await store.putUser(updated);
  return { invoice: { ...paid, until }, user: updated, duplicate: false };
}
async function billingState(store, user, now = Date.now()) {
  const plan = effectivePlan(user, now);
  const owned = await store.userCodes(user.id);
  let codes = 0;
  for (const slug of owned) {
    if (await store.getCode(slug)) codes += 1;
  }
  return {
    plan,
    until: plan === "free" ? void 0 : user.until,
    limits: planLimits(plan),
    usage: { codes }
  };
}

// src/server/router.ts
var LICENSE_HEADER = "x-qrix-license";
var SESSION_COOKIE = "qrix_session";
function readCookie(req, name) {
  const raw = header(req, "cookie");
  if (!raw) return "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}
function cookieFor(token, maxAge, host) {
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`
  ];
  if (!local) parts.push("Secure");
  return parts.join("; ");
}
var CREATE_LIMIT = 20;
var API_LIMIT = 120;
function securityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
}
function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    // API не должен попадать в сниппеты и не должен индексироваться
    "X-Robots-Tag": "noindex",
    "Content-Length": Buffer.byteLength(payload)
  });
  res.end(payload);
}
async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk;
    size += buf.length;
    if (size > 8192) throw new ApiError(413, "too_large", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
    chunks.push(buf);
  }
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new ApiError(400, "bad_json", "\u0422\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u2014 \u043D\u0435 JSON");
  }
}
async function readText(req, limit = 32 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk;
    size += buf.length;
    if (size > limit) throw new ApiError(413, "too_large", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}
function header(req, name) {
  const value = req.headers[name];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}
function clientIp(req) {
  const forwarded = header(req, "x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = header(req, "x-real-ip");
  if (real) return real;
  return req.socket.remoteAddress ?? "0.0.0.0";
}
function visitorId(ip, salt, now = Date.now()) {
  return createHash3("sha256").update(`${salt}|${dayKey(now)}|${ip}`).digest("hex").slice(0, 24);
}
function baseUrlOf(req, env) {
  if (env.QR_BASE_URL) return env.QR_BASE_URL.replace(/\/+$/, "");
  const host = header(req, "x-forwarded-host") || header(req, "host") || "qr-ix.com";
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
  const proto = header(req, "x-forwarded-proto") || (local ? "http" : "https");
  return `${proto}://${host}`;
}
function hostOf(value) {
  try {
    return new URL(value).hostname;
  } catch {
    return "qr-ix.com";
  }
}
function readLicense(req, env) {
  const token = header(req, LICENSE_HEADER);
  if (!token) return void 0;
  const secret = env.QR_LICENSE_SECRET;
  if (!secret) return void 0;
  const check = verifyLicense(token, secret);
  if (!check.ok) {
    if (check.reason === "expired") {
      throw new ApiError(402, "license_expired", "\u0421\u0440\u043E\u043A \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0438 \u0438\u0441\u0442\u0451\u043A");
    }
    throw new ApiError(402, "license_invalid", "\u041B\u0438\u0446\u0435\u043D\u0437\u0438\u044F \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442");
  }
  return check.payload;
}
function str(value) {
  return typeof value === "string" ? value : void 0;
}
function requireJson(req) {
  const type = header(req, "content-type");
  if (req.method === "GET") return;
  if (!type.includes("application/json")) {
    throw new ApiError(415, "json_required", "\u041D\u0443\u0436\u0435\u043D Content-Type: application/json");
  }
}
function createHandler(env) {
  const store = createStore(env);
  const salt = env.QR_IP_SALT || "qrix-dev-salt";
  const selfHost = hostOf(env.QR_BASE_URL || "https://qr-ix.com");
  return async function handler(req, res) {
    securityHeaders(res);
    const method = req.method ?? "GET";
    const url = new URL(req.url ?? "/", "http://local");
    const path = url.pathname.replace(/\/+$/, "") || "/";
    try {
      const scan = path.match(/^\/(?:api\/d|d)\/([A-Za-z0-9-]{1,64})$/);
      if (scan && method === "GET") {
        const slug = scan[1].toLowerCase();
        const limit = await store.rateLimit(`scan:${visitorId(clientIp(req), salt)}`, 120, 60);
        if (!limit.ok) {
          res.writeHead(429, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Too many requests");
          return;
        }
        const result = await handleScan(store, slug, {
          visitorId: visitorId(clientIp(req), salt),
          country: header(req, "x-vercel-ip-country") || void 0,
          userAgent: header(req, "user-agent")
        });
        if (result.kind === "redirect") {
          res.writeHead(302, {
            Location: result.url,
            // сканы не кешируем: иначе счётчик врёт, а смену ссылки не видно
            "Cache-Control": "no-store, max-age=0",
            "X-Robots-Tag": "noindex, nofollow"
          });
          res.end();
          return;
        }
        if (result.kind === "page") {
          res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow"
          });
          res.end(payloadPage(result.codeKind, result.payload, slug));
          return;
        }
        if (result.kind === "paused") {
          res.writeHead(410, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
          res.end(pausedPage());
          return;
        }
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(notFoundPage());
        return;
      }
      if (path.startsWith("/api/")) {
        const ip = clientIp(req);
        const limit = await store.rateLimit(`api:${visitorId(ip, salt)}`, API_LIMIT, 60);
        if (!limit.ok) throw new ApiError(429, "rate_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432, \u043F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u043C\u0438\u043D\u0443\u0442\u0443");
        const base = baseUrlOf(req, env);
        const host = header(req, "x-forwarded-host") || header(req, "host") || "qr-ix.com";
        const token = readCookie(req, SESSION_COOKIE);
        const me = token ? await userBySession(store, token) : null;
        if (path === "/api/health" && method === "GET") {
          json(res, 200, {
            ok: true,
            store: store.kind,
            google: Boolean(env.GOOGLE_CLIENT_ID),
            github: Boolean(env.GITHUB_CLIENT_ID)
          });
          return;
        }
        if (path === "/api/auth/register" && method === "POST") {
          requireJson(req);
          const rl = await store.rateLimit(`reg:${visitorId(ip, salt)}`, 10, 3600);
          if (!rl.ok) throw new ApiError(429, "reg_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A, \u043F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u0447\u0430\u0441");
          const body = await readJson(req);
          const email = validateEmail(str(body.email) ?? "");
          const password = validatePassword(str(body.password) ?? "");
          const result = await register(store, { email, password });
          res.setHeader("Set-Cookie", cookieFor(result.token, SESSION_DAYS * 86400, host));
          json(res, 201, { user: publicUser(result.user) });
          return;
        }
        if (path === "/api/auth/login" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          const email = normalizeEmail(str(body.email) ?? "");
          const rl = await store.rateLimit(`login:${email}:${visitorId(ip, salt)}`, 10, 900);
          if (!rl.ok) throw new ApiError(429, "login_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A \u0432\u0445\u043E\u0434\u0430");
          const result = await login(store, { email, password: str(body.password) ?? "" });
          res.setHeader("Set-Cookie", cookieFor(result.token, SESSION_DAYS * 86400, host));
          json(res, 200, { user: publicUser(result.user) });
          return;
        }
        if (path === "/api/auth/logout" && method === "POST") {
          requireJson(req);
          if (token) await endSession(store, token);
          res.setHeader("Set-Cookie", cookieFor("", 0, host));
          json(res, 200, { ok: true });
          return;
        }
        if (path === "/api/auth/me" && method === "GET") {
          if (!me) throw new ApiError(401, "unauthorized", "\u041D\u0443\u0436\u0435\u043D \u0432\u0445\u043E\u0434");
          json(res, 200, { user: publicUser(me) });
          return;
        }
        if (path === "/api/auth/google" && method === "GET") {
          if (!env.GOOGLE_CLIENT_ID) {
            throw new ApiError(501, "google_off", "\u0412\u0445\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 Google \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D");
          }
          const state = randomState();
          const redirect = `${base}/api/auth/google/callback`;
          const target = "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({
            client_id: env.GOOGLE_CLIENT_ID,
            redirect_uri: redirect,
            response_type: "code",
            scope: "openid email profile",
            state,
            access_type: "online",
            prompt: "select_account"
          }).toString();
          res.writeHead(302, {
            Location: target,
            "Set-Cookie": `qrix_oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`,
            "Cache-Control": "no-store"
          });
          res.end();
          return;
        }
        if (path === "/api/auth/google/callback" && method === "GET") {
          const code = url.searchParams.get("code") ?? "";
          const state = url.searchParams.get("state") ?? "";
          const expected = readCookie(req, "qrix_oauth_state");
          if (!code || !state || !expected || state !== expected) {
            throw new ApiError(400, "oauth_state", "\u0421\u0435\u0441\u0441\u0438\u044F \u0432\u0445\u043E\u0434\u0430 \u0438\u0441\u0442\u0435\u043A\u043B\u0430, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430");
          }
          if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
            throw new ApiError(501, "google_off", "\u0412\u0445\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 Google \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D");
          }
          const profile = await googleProfile(code, `${base}/api/auth/google/callback`, env);
          const result = await loginWithGoogle(store, profile);
          res.writeHead(302, {
            Location: `${base}/dynamic`,
            "Set-Cookie": cookieFor(result.token, SESSION_DAYS * 86400, host),
            "Cache-Control": "no-store"
          });
          res.end();
          return;
        }
        if (path === "/api/auth/github" && method === "GET") {
          if (!env.GITHUB_CLIENT_ID) {
            throw new ApiError(501, "github_off", "\u0412\u0445\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 GitHub \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D");
          }
          const state = randomState();
          const redirect = `${base}/api/auth/github/callback`;
          const target = "https://github.com/login/oauth/authorize?" + new URLSearchParams({
            client_id: env.GITHUB_CLIENT_ID,
            redirect_uri: redirect,
            scope: "read:user user:email",
            state,
            allow_signup: "true"
          }).toString();
          res.writeHead(302, {
            Location: target,
            "Set-Cookie": `qrix_oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`,
            "Cache-Control": "no-store"
          });
          res.end();
          return;
        }
        if (path === "/api/auth/github/callback" && method === "GET") {
          const code = url.searchParams.get("code") ?? "";
          const state = url.searchParams.get("state") ?? "";
          const expected = readCookie(req, "qrix_oauth_state");
          if (!code || !state || !expected || state !== expected) {
            throw new ApiError(400, "oauth_state", "\u0421\u0435\u0441\u0441\u0438\u044F \u0432\u0445\u043E\u0434\u0430 \u0438\u0441\u0442\u0435\u043A\u043B\u0430, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430");
          }
          if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
            throw new ApiError(501, "github_off", "\u0412\u0445\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 GitHub \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D");
          }
          const profile = await githubProfile(code, `${base}/api/auth/github/callback`, env);
          const result = await loginWithProvider(store, "github", profile);
          res.writeHead(302, {
            Location: `${base}/`,
            "Set-Cookie": cookieFor(result.token, SESSION_DAYS * 86400, host),
            "Cache-Control": "no-store"
          });
          res.end();
          return;
        }
        const requireUser = () => {
          if (!me) throw new ApiError(401, "unauthorized", "\u041D\u0443\u0436\u0435\u043D \u0432\u0445\u043E\u0434 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442");
          return me;
        };
        if (path === "/api/auth/password" && method === "POST") {
          requireJson(req);
          const user = requireUser();
          const body = await readJson(req);
          await changePassword(store, user, str(body.current) ?? "", str(body.next) ?? "");
          json(res, 200, { ok: true });
          return;
        }
        if (path === "/api/auth/reset/request" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          const email = (str(body.email) ?? "").trim().toLowerCase();
          const reset = await requestPasswordReset(store, email);
          const token2 = reset.token;
          if (token2) {
            const link = `${base}/reset?token=${encodeURIComponent(token2)}`;
            const mail = await sendResetEmail(env, email, link);
            const dev = env.NODE_ENV !== "production" || env.QR_RESET_DEBUG === "1";
            json(res, 200, { ok: true, sent: mail.sent, devToken: dev ? token2 : void 0 });
            return;
          }
          json(res, 200, { ok: true, sent: false });
          return;
        }
        if (path === "/api/auth/reset/confirm" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          await confirmPasswordReset(store, str(body.token) ?? "", str(body.next) ?? "");
          json(res, 200, { ok: true });
          return;
        }
        if (path === "/api/billing/me" && method === "GET") {
          const user = requireUser();
          json(res, 200, await billingState(store, user));
          return;
        }
        if (path === "/api/billing/invoices" && method === "GET") {
          const user = requireUser();
          json(res, 200, { invoices: await store.userInvoices(user.id) });
          return;
        }
        if (path === "/api/billing/invoice" && method === "POST") {
          requireJson(req);
          const user = requireUser();
          const body = await readJson(req);
          if (!isPlanId(body.plan) || body.plan === "free") {
            throw new ApiError(400, "plan_invalid", "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u0442\u0430\u0440\u0438\u0444");
          }
          if (!isPeriod(body.period)) {
            throw new ApiError(400, "period_invalid", "\u041F\u0435\u0440\u0438\u043E\u0434: month \u0438\u043B\u0438 year");
          }
          const rl = await store.rateLimit(`invoice:${user.id}`, 10, 3600);
          if (!rl.ok) throw new ApiError(429, "invoice_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0441\u0447\u0435\u0442\u043E\u0432 \u0437\u0430 \u0447\u0430\u0441");
          const invoice = await createInvoice(store, user, body.plan, body.period);
          json(res, 201, {
            invoice,
            // ссылку на оплату добавит BTCPay; пока кабинет показывает сумму
            checkoutUrl: null,
            price: priceFor(body.plan, body.period)
          });
          return;
        }
        if (path === "/api/billing/webhook" && method === "POST") {
          const raw = await readText(req);
          const signature = header(req, "x-qrix-signature");
          const secret = env.QR_BILLING_SECRET ?? "";
          if (!verifyWebhook(raw, signature, secret)) {
            throw new ApiError(401, "signature", "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u0432\u0435\u0431\u0445\u0443\u043A\u0430 \u043D\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F");
          }
          let payload;
          try {
            payload = JSON.parse(raw);
          } catch {
            throw new ApiError(400, "bad_json", "\u0422\u0435\u043B\u043E \u0432\u0435\u0431\u0445\u0443\u043A\u0430 \u2014 \u043D\u0435 JSON");
          }
          const invoiceId = str(payload.invoiceId);
          if (!invoiceId) throw new ApiError(400, "invoice_required", "\u041D\u0443\u0436\u0435\u043D invoiceId");
          if (payload.status !== "paid") {
            throw new ApiError(400, "status_invalid", "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E paid");
          }
          const result = await applyPayment(store, invoiceId, str(payload.providerId));
          json(res, 200, {
            ok: true,
            duplicate: result.duplicate,
            plan: result.user.plan,
            until: result.user.until
          });
          return;
        }
        if (path === "/api/codes" && method === "GET") {
          const user = requireUser();
          json(res, 200, { codes: await listCodes(store, user.id, base) });
          return;
        }
        if (path === "/api/codes" && method === "POST") {
          requireJson(req);
          const user = requireUser();
          const body = await readJson(req);
          const value = str(body.url);
          if (!value) throw new ApiError(400, "url_required", "\u041D\u0443\u0436\u043D\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043A\u043E\u0434\u0430");
          const createLimit = await store.rateLimit(`create:${user.id}`, CREATE_LIMIT, 3600);
          if (!createLimit.ok) {
            throw new ApiError(429, "create_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043D\u043E\u0432\u044B\u0445 \u043A\u043E\u0434\u043E\u0432 \u0437\u0430 \u0447\u0430\u0441");
          }
          const rawKind = str(body.kind);
          const kind = rawKind && CODE_KINDS.includes(rawKind) ? rawKind : "link";
          const license = readLicense(req, env);
          const billing = await billingState(store, user);
          const result = await createCode(
            store,
            { url: value, kind, slug: str(body.slug) },
            {
              userId: user.id,
              license,
              codesLimit: billing.limits.codes,
              allowCustomSlug: billing.limits.customSlug,
              baseUrl: base,
              selfHost
            }
          );
          json(res, 201, {
            code: publicCode(result.code, base),
            licensed: Boolean(license)
          });
          return;
        }
        const single = path.match(/^\/api\/codes\/([A-Za-z0-9-]{1,64})(\/stats)?$/);
        if (single) {
          const user = requireUser();
          const slug = single[1].toLowerCase();
          const wantsStats = Boolean(single[2]);
          if (wantsStats && method === "GET") {
            json(res, 200, await codeStats(store, slug, user.id));
            return;
          }
          if (method === "GET") {
            const code = await requireOwner(store, slug, user.id);
            json(res, 200, { code: publicCode(code, base) });
            return;
          }
          if (method === "DELETE") {
            await deleteCode(store, slug, user.id);
            json(res, 200, { ok: true });
            return;
          }
          if (method === "PATCH") {
            requireJson(req);
            const existing = await requireOwner(store, slug, user.id);
            const body = await readJson(req);
            const patch = {};
            if (typeof body.url === "string") {
              patch.url = normalizePayload(existing.kind ?? "link", body.url, selfHost);
            }
            if (typeof body.paused === "boolean") patch.paused = body.paused;
            const code = await updateCode(store, slug, user.id, patch, selfHost);
            json(res, 200, { code: publicCode(code, base) });
            return;
          }
          throw new ApiError(405, "method", "\u041C\u0435\u0442\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F");
        }
        throw new ApiError(404, "no_route", "\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430");
      }
      throw new ApiError(404, "no_route", "\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430");
    } catch (error) {
      if (error instanceof ApiError || error instanceof AuthError) {
        json(res, error.status, { error: error.code, message: error.message });
        return;
      }
      console.error("[dynamic]", error);
      json(res, 500, { error: "server", message: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430" });
    }
  };
}
var KIND_TITLES = {
  link: "\u0421\u0441\u044B\u043B\u043A\u0430",
  text: "\u0422\u0435\u043A\u0441\u0442",
  contact: "\u041A\u043E\u043D\u0442\u0430\u043A\u0442",
  email: "\u041F\u0438\u0441\u044C\u043C\u043E",
  wifi: "Wi-Fi",
  crypto: "\u041A\u0440\u0438\u043F\u0442\u043E\u043F\u043B\u0430\u0442\u0451\u0436"
};
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function payloadPage(kind, payload, slug) {
  const safe = escapeHtml(payload);
  const title = KIND_TITLES[kind];
  const hint = kind === "wifi" ? "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0435\u0442\u0438 \u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u2014 \u043A\u0430\u043A \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0434\u0435. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C, \u0435\u0441\u043B\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u043D\u0430 \u044D\u0442\u043E\u043C \u0436\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435." : kind === "crypto" ? "\u041F\u043B\u0430\u0442\u0451\u0436\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u0430\u043A \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0434\u0435. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u0438 \u0432\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0441\u0442\u0440\u043E\u043A\u0443 \u0438\u043B\u0438 \u043E\u0442\u0441\u043A\u0430\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u0435\u0451." : kind === "email" ? "\u0410\u0434\u0440\u0435\u0441 \u0438 \u0442\u0435\u043C\u0430 \u043F\u0438\u0441\u044C\u043C\u0430 \u2014 \u043A\u0430\u043A \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0434\u0435." : kind === "contact" ? "\u041A\u043E\u043D\u0442\u0430\u043A\u0442 \u043A\u0430\u043A \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0434\u0435: \u0438\u043C\u044F, \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u043F\u043E\u0447\u0442\u0430, \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044F." : "\u0422\u0435\u043A\u0441\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0437\u0430\u0448\u0438\u0442 \u0432 \u043A\u043E\u0434. \u0415\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C, \u043D\u0435 \u043F\u0435\u0440\u0435\u043F\u0435\u0447\u0430\u0442\u044B\u0432\u0430\u044F \u043A\u043E\u0434.";
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} \u2014 Qrix</title>
<style>
  :root{color-scheme:dark}
  html,body{margin:0;background:#030304;color:#f4f5f6;
    font:16px/1.55 "Google Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  main{max-width:34rem;margin:0 auto;padding:3rem 1.25rem 4rem}
  .brand{display:flex;align-items:center;gap:.6rem;margin-bottom:2rem;color:#9aa0a6;font-size:.9rem}
  .dot{width:1.5rem;height:1.5rem;border-radius:.45rem;background:#d1fe17}
  h1{font-size:1.5rem;font-weight:500;margin:0 0 .5rem}
  p.hint{color:#9aa0a6;margin:0 0 1.5rem;font-size:.92rem}
  .card{background:#0f1113;border:1px solid #24262a;border-radius:1rem;padding:1.1rem}
  pre{margin:0;white-space:pre-wrap;word-break:break-word;
    font:0.95rem/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:#f4f5f6}
  .row{display:flex;gap:.6rem;margin-top:1rem;flex-wrap:wrap}
  button,a{appearance:none;border:1px solid #34363b;background:#16181c;color:#f4f5f6;
    border-radius:.7rem;padding:.65rem 1rem;font:inherit;font-size:.9rem;cursor:pointer;
    text-decoration:none;transition:background .2s}
  button:hover,a:hover{background:#1d2024}
  .primary{background:#d1fe17;border-color:#d1fe17;color:#0a0c05}
  .primary:hover{background:#c3ef0c}
  .foot{margin-top:2rem;font-size:.82rem;color:#6b6e73}
  .foot a{background:none;border:0;padding:0;color:#9aa0a6;text-decoration:underline}
</style></head>
<body><main>
  <div class="brand"><span class="dot"></span> Qrix \xB7 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434</div>
  <h1>${title}</h1>
  <p class="hint">${hint}</p>
  <div class="card"><pre id="value">${safe}</pre>
    <div class="row">
      <button class="primary" id="copy" type="button">\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C</button>
      <a href="https://qr-ix.com/">\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0441\u0432\u043E\u0439 \u043A\u043E\u0434</a>
    </div>
  </div>
  <p class="foot">\u041A\u043E\u0434 <code>${escapeHtml(slug)}</code> \u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442 \u2014 \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u043D\u043D\u044B\u0439 \u043A\u043E\u0434 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0442\u0435\u043C \u0436\u0435.</p>
</main>
<script>
  var button = document.getElementById('copy');
  button.addEventListener('click', function () {
    var text = document.getElementById('value').textContent || '';
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = '\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E';
      setTimeout(function () { button.textContent = '\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C'; }, 1500);
    });
  });
</script>
</body></html>`;
}
function randomState() {
  return createHash3("sha256").update(`${Date.now()}:${Math.random()}:${process.hrtime.bigint()}`).digest("hex").slice(0, 32);
}
async function googleProfile(code, redirectUri, env) {
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID ?? "",
      client_secret: env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    }).toString()
  });
  if (!tokenRes.ok) {
    throw new ApiError(401, "google_token", "Google \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0432\u0445\u043E\u0434");
  }
  const tokens = await tokenRes.json();
  if (!tokens.access_token) throw new ApiError(401, "google_token", "Google \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0432\u0445\u043E\u0434");
  const infoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` }
  });
  if (!infoRes.ok) throw new ApiError(401, "google_profile", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C Google");
  const info = await infoRes.json();
  if (!info.sub || !info.email) {
    throw new ApiError(401, "google_profile", "\u0412 \u043F\u0440\u043E\u0444\u0438\u043B\u0435 Google \u043D\u0435\u0442 \u043F\u043E\u0447\u0442\u044B");
  }
  if (info.email_verified === false) {
    throw new ApiError(403, "google_email", "\u041F\u043E\u0447\u0442\u0430 \u0432 Google \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430");
  }
  return { googleId: info.sub, email: info.email, name: info.name };
}
async function githubProfile(code, redirectUri, env) {
  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: redirectUri
    })
  });
  if (!tokenRes.ok) throw new ApiError(401, "github_token", "GitHub \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0432\u0445\u043E\u0434");
  const token = await tokenRes.json();
  if (!token.access_token) throw new ApiError(401, "github_token", "GitHub \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0432\u0445\u043E\u0434");
  const auth = { Authorization: `Bearer ${token.access_token}`, Accept: "application/vnd.github+json" };
  const userRes = await fetch("https://api.github.com/user", { headers: auth });
  if (!userRes.ok) throw new ApiError(401, "github_profile", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C GitHub");
  const user = await userRes.json();
  let email = "";
  const emailsRes = await fetch("https://api.github.com/user/emails", { headers: auth });
  if (emailsRes.ok) {
    const emails = await emailsRes.json();
    email = emails.find((e) => e.primary && e.verified)?.email ?? "";
  }
  if (!email && user.login) {
    email = `${user.id}+${user.login}@users.noreply.github.com`;
  }
  if (!user.id || !email) throw new ApiError(401, "github_profile", "\u0412 \u043F\u0440\u043E\u0444\u0438\u043B\u0435 GitHub \u043D\u0435\u0442 \u043F\u043E\u0447\u0442\u044B");
  return { providerId: String(user.id), email, name: user.name ?? user.login ?? void 0 };
}
function shell(title, text) {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} \u2014 Qrix</title>
<style>
  html,body{margin:0;height:100%}
  body{display:grid;place-items:center;background:#030304;color:#f4f5f6;
    font:16px/1.5 "Google Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  main{max-width:28rem;padding:2rem;text-align:center}
  h1{font-size:1.5rem;font-weight:500;margin:0 0 .75rem}
  p{color:#9aa0a6;margin:0 0 1.5rem}
  a{display:inline-block;padding:.8rem 1.6rem;border-radius:.9rem;background:#d1fe17;
    color:#0b0c0e;text-decoration:none;font-weight:500}
</style></head>
<body><main><h1>${title}</h1><p>${text}</p><a href="https://qr-ix.com/">Qrix</a></main></body></html>`;
}
function notFoundPage() {
  return shell("\u041A\u043E\u0434 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u043E\u043D \u0443\u0434\u0430\u043B\u0451\u043D \u0438\u043B\u0438 \u0432 \u0430\u0434\u0440\u0435\u0441\u0435 \u043E\u043F\u0435\u0447\u0430\u0442\u043A\u0430.");
}
function pausedPage() {
  return shell("\u041A\u043E\u0434 \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D", "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B \u044D\u0442\u043E\u0442 \u043A\u043E\u0434.");
}

// scripts/api-entry.ts
var ready = null;
var failure = null;
function build() {
  if (ready) return ready;
  if (failure) return null;
  try {
    ready = createHandler({
      ...process.env,
      QR_DB_URL: process.env.QR_DB_URL,
      QR_DB_TOKEN: process.env.QR_DB_TOKEN,
      QR_DB_FILE: process.env.QR_DB_FILE,
      QR_LICENSE_SECRET: process.env.QR_LICENSE_SECRET,
      QR_IP_SALT: process.env.QR_IP_SALT,
      QR_BASE_URL: process.env.QR_BASE_URL
    });
    return ready;
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : error instanceof Error ? error.name : "unknown";
    failure = code;
    console.error(`qrix api: init failed (${code})`);
    return null;
  }
}
async function entry(req, res) {
  const handler = build();
  if (!handler) {
    res.statusCode = 500;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "init_failed", code: failure ?? "unknown" }));
    return;
  }
  try {
    await handler(req, res);
  } catch (error) {
    const code = error instanceof Error ? error.name : "unknown";
    console.error(`qrix api: request failed (${code})`);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("content-type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "request_failed", code }));
    }
  }
}
export {
  entry as default
};
