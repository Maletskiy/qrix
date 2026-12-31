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
    keys.forEach((day, index2) => {
      const raw = rows?.[index2];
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

// src/landing/pages/en.ts
var chrome = {
  htmlLang: "en",
  langName: "English",
  tagline: "There is no square. There is code.",
  openApp: "Open the generator",
  demoTitle: "What this code contains",
  faqTitle: "The short answers",
  guidesTitle: "More guides",
  hubTitle: "QR code and barcode guides",
  hubLede: "Practical guides: guest Wi-Fi, logos inside the code, static versus dynamic, barcode types and product marking.",
  groupQr: "QR",
  groupBarcode: "Barcode",
  filterAll: "All",
  footerNote: "Codes are built entirely in your browser \u2014 addresses, passwords and amounts never leave your device.",
  breadcrumbHome: "QR code generator",
  langSwitchLabel: "Page language",
  footerAuthor: "Qrix \u2014 QR code generator"
};
var pages = [
  {
    slug: "wifi-qr",
    title: "Wi-Fi QR code: guests connect themselves",
    description: "How to make a Wi-Fi QR code so guests connect without typing a password. The WIFI: format, escaped characters, hidden networks, and why a camera may refuse to connect.",
    h1: "Wi-Fi QR code: guests connect without reading a password aloud",
    lede: "Point the phone camera at the code and the system offers to join the network. No dictation, no sticky note, no spelling the password letter by letter.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Encryption type, network name and password \u2014 all inside the code"
    },
    sections: [
      {
        heading: "How it works",
        paragraphs: [
          "The code holds a string in the WIFI: format with four fields: encryption type (T), network name (S), password (P) and a flag for hidden networks (H). The phone parses it and fills the system join dialog. No app, no internet needed for that step \u2014 everything is already inside the image.",
          "That is also why the code keeps working: it does not point at a website, does not depend on hosting, and will not break when you change providers. It can only fail physically \u2014 sun, water, or printing it too small."
        ]
      },
      {
        heading: "Characters that break the code",
        paragraphs: [
          "In the WIFI: format the separators are semicolon, colon, comma, backslash and double quote. If the password contains one of them, the character must be escaped with a backslash; otherwise the phone cuts the password at the separator and the join fails.",
          "Qrix escapes by the standard automatically, so a password like `coffee;2026` does not split the code in two. The same applies to non-Latin network names: they are encoded as UTF-8 and read correctly by phones."
        ]
      },
      {
        heading: "Where to put it",
        paragraphs: [
          "The reception desk, a caf\xE9 table, a meeting room, the guest network at home, a waiting area. Put the code where the phone is already in hand \u2014 near a socket or right at the entrance.",
          "For print, take SVG: it does not blur when scaled and prints at any size. For a screen or a chat, PNG is enough. Keep the printed code at least two centimetres across, otherwise the camera struggles to resolve the modules."
        ]
      },
      {
        heading: "What it does not protect",
        paragraphs: [
          "A QR code does not encrypt the password: anyone who sees it gets access to the network. Do not put your main network on a printed code. Create a separate guest SSID that you can rotate with one tap without reconnecting work devices.",
          "And keep the guest network away from local resources: printers, NAS drives, cameras. A QR code solves \u201Cjoin quickly\u201D, not \u201Cjoin safely\u201D."
        ]
      }
    ],
    faq: [
      {
        q: "Does the guest need internet to join?",
        a: "No. The network details live inside the code itself, so the phone does not need to download anything. Internet appears after the join."
      },
      {
        q: "What if I have to change the password later?",
        a: "A static code has to be reprinted. That is exactly why you run a separate guest network: rotating its password is cheaper than redoing the signage."
      },
      {
        q: "Why does the camera read the code but not offer to join?",
        a: "Usually the encryption type is missing or wrong. Second most common: the code is too small or damaged, so the phone reads the text but cannot parse the WIFI: string. Test the code with a scanner before printing."
      },
      {
        q: "Can one code cover several networks?",
        a: "No, one code, one network. For two networks you need two codes or a landing page with instructions."
      }
    ],
    cta: "Make a Wi-Fi code",
    ctaHref: "/?type=wifi"
  },
  {
    slug: "qr-code-with-logo",
    title: "QR code with a logo that still scans",
    description: "How to put a logo in a QR code without breaking it: cutting modules out instead of overlaying an image, error correction levels, a safe logo size and real vector output in SVG.",
    h1: "QR code with a logo: the brand inside the code, not on top of it",
    lede: "The logo is not pasted over the code. The modules underneath are cut out, a clean margin is kept around it, and the code stays readable on a scanner.",
    demo: {
      value: "https://qr-ix.com/",
      label: "A link with a logo cut out of the modules instead of laid on top"
    },
    sections: [
      {
        heading: "Why overlaying an image is a gamble",
        paragraphs: [
          "A QR code is a grid of modules where every square carries data or service information. Cover part of the modules with a picture and you lose data. Error correction helps: level H survives losing up to 30% of the area, but eyeballing it easily overshoots \u2014 especially with short links, where there are fewer modules to spare.",
          "So \u201Cdrop a logo in the middle in an editor\u201D is a coin flip. Sometimes it scans, sometimes it does not, and you usually find out after the print run."
        ]
      },
      {
        heading: "How Qrix does it",
        paragraphs: [
          "Modules under the logo are cut out of the code rather than covered, and the pattern around them is rebuilt with a clean margin. Change the size, the gap or the corner radius and the cut-out area is recalculated with them.",
          "If the logo grows past what the selected error correction can absorb, the interface warns you before export, not after. It is not a guarantee for every scanner on earth, but it removes the most common way to ruin a code."
        ]
      },
      {
        heading: "Logo size and error correction",
        paragraphs: [
          "Keep the logo within roughly a quarter of the code area and set correction to H. Make it high-contrast and free of small detail: on a small screen or a cheap scanner, thin lines bleed into the modules.",
          "Always test the finished code on two or three phones in bad light. A beautiful code that does not scan outdoors is just a picture."
        ]
      },
      {
        heading: "The logo stays vector",
        paragraphs: [
          "An SVG logo is embedded as real paths, not as a raster layer. In Figma and Illustrator the code opens as vector geometry you can scale to a billboard without losing quality.",
          "The logo is read from your file and processed in the browser \u2014 it is never uploaded. That matters when the logo is an unreleased brand or someone else's licensed artwork."
        ]
      }
    ],
    faq: [
      {
        q: "How big can the logo be?",
        a: "A practical ceiling is about a quarter of the code area at correction H. Beyond that the risk grows that a cheap scanner fails, especially when the link is short."
      },
      {
        q: "Do I have to use correction H?",
        a: "For a code with a logo, yes \u2014 it is the sane minimum. H recovers up to 30% of damaged area, Q up to 25%."
      },
      {
        q: "Can I upload my own logo?",
        a: "Yes, PNG or SVG up to 1 MB. The file is processed locally in the browser and never sent anywhere."
      },
      {
        q: "What if the code with a logo does not scan?",
        a: "Shrink the logo, increase the margin around the code, raise correction to H. If that fails, drop the decorative module shape \u2014 it also eats into the area."
      }
    ],
    cta: "Add a logo to the code",
    ctaHref: "/"
  },
  {
    slug: "bitcoin-qr-code",
    title: "Bitcoin QR code: address, amount and label",
    description: "A Bitcoin payment QR code built on BIP-21: address, amount, label and message. Why the wallet pre-fills the amount, and why precision matters more than it looks.",
    h1: "Bitcoin QR code: address, amount and label via BIP-21",
    lede: "The wallet fills in the address and the amount itself, so the payer never retypes a long address or miscounts the zeros.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Address, 0.015 BTC and a recipient label, per BIP-21"
    },
    sections: [
      {
        heading: "What is inside the code",
        paragraphs: [
          "A Bitcoin payment request follows BIP-21: the bitcoin: scheme, the address, and parameters after a question mark. amount sets the sum, label names the recipient, message is free text the payer will see.",
          "The amount is written in BTC as a decimal fraction, not in satoshis. This is a common source of confusion: a code assembled by hand can end up asking for a hundred million times more or less."
        ]
      },
      {
        heading: "Precision of the amount",
        paragraphs: [
          "0.015 BTC is not exactly representable in binary floating point, so a naive conversion yields 0.01499999. Qrix converts with BigInt, and the code carries exactly what you typed.",
          "In crypto this is not pedantry: a one-satoshi drift means the wallet shows a different amount than agreed, and the payment has to be reconciled by hand."
        ]
      },
      {
        heading: "Different chains, different schemes",
        paragraphs: [
          "Bitcoin, Litecoin and Dogecoin use BIP-21. Ethereum uses ERC-681, where the sum is denominated in wei. Solana uses Solana Pay, TON has its own nano-ton scheme. There is no universal \u201Caddress and amount\u201D \u2014 which is exactly why codes from services that apply one template to everything often fail to pre-fill the amount.",
          "Qrix builds the scheme per chain and validates the address format: base58, bech32, hex. For tokens like USDT the code carries only the address, since the wallet determines the network and contract itself."
        ]
      },
      {
        heading: "What a QR code does not do",
        paragraphs: [
          "The code holds an address and an amount, nothing more. Private keys never enter it, and a signature cannot be forged through it. But it is not protection against substitution either: anyone with access to your layout can replace the whole code.",
          "That is why people still check the first and last characters of the address, and for large sums verify it in the wallet. A QR code removes typos, not the need to pay attention."
        ]
      }
    ],
    faq: [
      {
        q: "Can I make a code without an amount?",
        a: "Yes. The wallet then pre-fills only the address and the payer enters the sum \u2014 handy for donations and tips."
      },
      {
        q: "Why does the wallet open the address but not the amount?",
        a: "Most likely the scheme does not match the chain: BIP-21 on a network that does not support it, or an amount in satoshis where BTC is expected."
      },
      {
        q: "Is it safe to publish such a code?",
        a: "Yes. It contains a public address and a sum. Private keys, seed phrases and passwords never go in."
      },
      {
        q: "Is Lightning supported?",
        a: "No. Lightning payments use a separate BOLT11 format; a regular Bitcoin code will not work for them."
      }
    ],
    cta: "Make a Bitcoin code",
    ctaHref: "/?type=crypto&coin=btc"
  },
  {
    slug: "svg-qr-code",
    title: "SVG QR code: one vector for print",
    description: "Why print work needs SVG rather than PNG: a single vector path instead of a hundred layers, real holes in the finder markers, and a caption converted to outlines.",
    h1: "SVG QR code: one vector path for print and layout",
    lede: "The whole code is a single vector path. In Figma and Illustrator it opens as one object that scales to a billboard without losing quality.",
    demo: {
      value: "https://example.com/poster",
      label: "A link for a print layout \u2014 the code stays vector at any size"
    },
    sections: [
      {
        heading: "Why not PNG",
        paragraphs: [
          "PNG is raster: a pixel grid of fixed size. It looks fine on screen, but scale it in a layout or in print and the module edges blur while small elements merge. A scanner needs crisp boundaries, not antialiasing.",
          "For a business card or a flyer, a 1000-pixel PNG is often enough. For a banner, signage or packaging you need vector \u2014 otherwise the print shop rejects the file or prints mush."
        ]
      },
      {
        heading: "One path instead of a hundred layers",
        paragraphs: [
          "Qrix exports modules, marker frames and cores as a single path element with the nonzero fill rule. Inner marker contours run counter-clockwise, producing real holes rather than white patches.",
          "The practical difference: Illustrator and Figma open the file as one object. You can recolor it, scale it and place it in a layout without wrangling a hundred separate squares."
        ]
      },
      {
        heading: "Print requirements",
        paragraphs: [
          "Leave a quiet zone around the code \u2014 at least four modules, more is better. Avoid gloss, foil and dark backgrounds: glare and low contrast kill scanning faster than errors in the data.",
          "The minimum size on paper is about two centimetres per side, more for long links. Check the layout on a real printer and scan it from the distance people will actually use."
        ]
      },
      {
        heading: "The caption stays vector too",
        paragraphs: [
          "If you enable the caption, the text is converted to outlines of its own typeface. It will not be swapped for a system font or reflow when someone opens the file on another machine \u2014 which is exactly what usually happens to live text layers in someone else's document.",
          "The caption sits outside the symbol's quiet zone, so by the standard it cannot affect scanning."
        ]
      }
    ],
    faq: [
      {
        q: "What PNG resolution should I use instead?",
        a: "For print, at least 1000 pixels per side, and check the physical size: 300 dpi across 5 cm is about 590 pixels."
      },
      {
        q: "Can I get CMYK?",
        a: "SVG stores colour as RGB. Convert in your layout tool or on PDF export \u2014 do it once and check a proof print."
      },
      {
        q: "Do I need bleed?",
        a: "If the code sits near the trim edge, add bleed in the layout. Better still, keep the code away from the cut line so it cannot be trimmed off."
      },
      {
        q: "Does SVG work for engraving or embroidery?",
        a: "For engraving, usually yes, as long as the contours are clean. Embroidery needs separate preparation: thin modules disappear in stitching, so enlarge the code and simplify the shape."
      }
    ],
    cta: "Download the code as SVG",
    ctaHref: "/"
  },
  {
    slug: "istoriya-qr-kodov",
    title: "History of the QR code: from a parts warehouse to a caf\xE9 menu",
    description: "How Denso Wave invented the QR code in 1994: why car factories needed a two-dimensional code, what the game of go had to do with it, and why the standard spread so fast.",
    h1: "History of the QR code: from a parts warehouse to a caf\xE9 menu",
    lede: "The QR code was not invented for advertising. It was made in a factory to scan parts on an assembly line faster \u2014 and thirty years later it ended up on caf\xE9 tables.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "The very first line worth putting into a code"
    },
    sections: [
      {
        heading: "The problem that started it",
        paragraphs: [
          "In the early nineties, parts at Denso \u2014 an automotive components maker \u2014 carried ordinary linear barcodes. A single code held little: a part number, sometimes a batch. Warehouse staff scanned several labels in a row, and on an assembly line every extra second multiplies by thousands of operations a day.",
          "They needed a code that holds more data and reads faster, from any angle: a worker sweeps the scanner across a part instead of aiming at a straight stripe. A linear barcode cannot do that \u2014 it encodes data only across its width, in one row."
        ]
      },
      {
        heading: "From a go board to a grid of modules",
        paragraphs: [
          "The team was led by Masahiro Hara. By his account, the idea came from the go board: the positions of stones in a grid can be encoded as densely as black and white cells. That is how a two-dimensional matrix of modules replaced a row of stripes.",
          "So the code could be read in any position, three square finder patterns went into the corners \u2014 the same three squares a camera uses to locate the code and understand its rotation. A reader finds them and knows how the code is turned, so it can lie sideways, upside down or slightly crooked: the three markers only have to be visible.",
          "The name Quick Response reflected the main requirement: the code had to be recognised noticeably faster than a barcode. The first working prototype appeared in 1994."
        ]
      },
      {
        heading: "A standard nobody locked up",
        paragraphs: [
          "In 1999 the code entered the Japanese JIS X 0510 standard, and in 2000 the international ISO/IEC 18004. The specification fixes versions from 21\xD721 to 177\xD7177 modules, four error-correction levels and the rules for encoding text, digits and bytes.",
          "Error correction is a separate reason for its popularity. Redundancy is built in: at level H up to 30% of the area can be lost and the message still reads. That is why a logo in the centre, a scuffed label or a glare from a lamp usually does not kill the code.",
          "Denso Wave held a patent but never collected royalties and published the specification. That openness is what made QR common: anyone could build scanners and generators without asking."
        ]
      },
      {
        heading: "How the code left the factory",
        paragraphs: [
          "QR caught on in Japan first: on business cards, tickets and packaging, while phones with cameras learned to read it earlier than anywhere else. Elsewhere the code stayed exotic for a long time \u2014 you needed a scanner, then a separate app.",
          "The turning point came when smartphone cameras started reading the code on their own: in 2017 the scanner appeared right in the iOS 11 camera, and Android offered the same through Google's services. Then the 2020 pandemic made QR mundane: menus, check-ins, payments, boarding passes.",
          "The code itself has hardly changed since \u2014 what changed is everything around it. Dynamic codes with a link you can edit after printing appeared, along with scan analytics. The matrix is still the same grid invented for a warehouse."
        ]
      }
    ],
    faq: [
      {
        q: "Who invented the QR code, and when?",
        a: "The Denso Wave team led by Masahiro Hara, in 1994. The task was industrial: read part data at the factory faster and more reliably."
      },
      {
        q: "Why is it called Quick Response?",
        a: "Literally a fast response: the code was designed to replace a barcode, which reads slower and holds less data."
      },
      {
        q: "Is the QR code an open standard?",
        a: "Yes. The specification is published and fixed in ISO/IEC 18004, and Denso Wave does not collect royalties for the technology."
      },
      {
        q: "Is it true a code still reads when part of it is covered?",
        a: "Yes, thanks to error correction. At level H up to 30% of the area can be lost and the code still reads \u2014 which is why logos are often placed in the centre."
      }
    ],
    cta: "Build your own QR code",
    ctaHref: "/"
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "Static vs dynamic QR codes: the difference and how to choose",
    description: "How static and dynamic QR codes differ: what sits inside, whether the link can change after printing, where scan stats come from, and when flexibility costs more than it gives.",
    h1: "Static vs dynamic QR codes: the difference and how to choose",
    lede: "One code holds the data itself, the other holds a short address. Everything follows from that: whether you can change the content after printing, whether a server is involved, and what happens if the service shuts down.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "A short address: behind it hides a link you can edit"
    },
    sections: [
      {
        heading: "What sits inside the code",
        paragraphs: [
          "A static code carries the data itself: a website address, a piece of text, a Wi-Fi string, a phone number. The phone reads the matrix and gets the value right away \u2014 nothing in between. You can print such a code on a box, put it in a PDF and forget about it: it works as long as the image can be read.",
          "A dynamic code carries a short address like qr-ix.com/d/abc123. The phone opens that address, the server looks at what is currently stored in the code and sends the person on \u2014 to the new link. The matrix does not change; the server's answer does.",
          "Hence the main consequence: a static code cannot be reprogrammed. If the link goes stale, you print a new batch. A dynamic one can be edited as many times as needed, as long as the record on the server lives."
        ]
      },
      {
        heading: "What you can and cannot do",
        paragraphs: [
          "A dynamic code gives two things a static one does not: changing the content after printing and scan statistics. You see how many times it was scanned, on which days, from which countries and on what devices. The same data lets you compare two locations or two print runs without touching the artwork.",
          "But flexibility only concerns the link. If the code must hold data rather than an address \u2014 Wi-Fi, a Bitcoin payment string, a vCard \u2014 dynamic makes no sense: the phone expects that data inside the code, not a page with it. Such a code stays static with any service.",
          "So the honest rule is simple: make dynamic what a person opens as a link. Everything else is static, and that is not a limitation but a property of the format."
        ]
      },
      {
        heading: "What flexibility costs",
        paragraphs: [
          "A dynamic code depends on a server. While the service lives, the link changes and statistics accumulate. If the service closes, every printed code in the batch stops leading anywhere \u2014 the matrix on the box remains, but there is no answer behind it. That is the main risk, and it is worth keeping in mind when choosing a service for packaging that must last years.",
          "There is also a privacy cost: a static code never touches the network, while a dynamic one knows it was scanned. A good service collects little \u2014 counts by a hash of IP and day, keeps no raw addresses and sets no cookies. But the fact of a scan still passes through a server.",
          "And the third cost is offline. A static code reads on a plane, in a mine or in a basement: the data is already in the picture. A dynamic one without network will open the browser page, but the redirect will not happen."
        ]
      },
      {
        heading: "How to choose",
        paragraphs: [
          "Choose static if the content will not change: a website address, guest Wi-Fi, a contact on a business card, a number on packaging, an instruction. It is cheaper, more reliable and depends on nobody's server.",
          "Choose dynamic if the content may change, you need statistics, or several codes share one destination: a caf\xE9 menu, a campaign flyer, a promo on packaging, a link in a post you may want to redirect later.",
          "There is also a middle ground: print a static code that points to your own redirect page. Then you control the link's lifetime yourself \u2014 for as long as your domain lives."
        ]
      }
    ],
    faq: [
      {
        q: "Can a static code be turned into a dynamic one?",
        a: "No. The data is already baked into the matrix, so the old code keeps leading where it did. Only a newly printed code can become dynamic."
      },
      {
        q: "What happens to a dynamic code if the service shuts down?",
        a: "The code stops working: the matrix points to the service domain, and with no server answer there is no redirect. For packaging that must last years, pick a service you trust or keep the redirect on your own domain."
      },
      {
        q: "Do dynamic codes count scans without cookies?",
        a: "Yes. Counting the fact of a visit is enough: day, country and device type. Qrix stores no raw IPs and sets no cookies \u2014 a counter does not need them."
      },
      {
        q: "Why can't Wi-Fi or crypto be dynamic?",
        a: "The phone expects the data inside the code: a WIFI: string with the password or a payment URI. A link to a page will not join a network or fill in a wallet address."
      }
    ],
    cta: "Build a QR code",
    ctaHref: "/"
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "What else QR codes are good for: 20 use cases",
    description: "A QR code is not just a link to a website. Guest Wi-Fi, a business card, a menu, inventory, museum labels and a dozen more jobs where it saves time and nerves.",
    h1: "What else QR codes are good for: 20 use cases",
    lede: "Most often a QR code points to a website. The format can do more: join a network, save a contact, open a manual, tag equipment or tell the story of an exhibit.",
    demo: {
      value: "20 use cases: menu, Wi-Fi, card, ticket, stock",
      label: "Plain text: a code can hold a message, too"
    },
    sections: [
      {
        heading: "Home and everyday life",
        paragraphs: [
          "Guest Wi-Fi on the fridge is the most obvious case: nobody spells the password out loud, the guest points the camera and connects. Next to it, a vCard business card: the contact lands in the phone with one tap, no digits typed.",
          "Home appliances: a code on the washing machine or coffee maker opens the manual or the consumables page. A shelf of tools, a box of Christmas lights, a drawer of documents \u2014 a sticker tells you what is inside without opening it.",
          "Houseplants: one code per pot, holding the name, watering schedule and repotting date. A suitcase with a code on the handle: if it gets lost, whoever finds it has somewhere to write, and your phone number is not printed in the open."
        ]
      },
      {
        heading: "Business and retail",
        paragraphs: [
          "Menu, payment, reviews and loyalty are the basic set for caf\xE9s and salons. A code on the table replaces a stack of laminated menus, a code at the till opens the review page, a code in the window leads to the product page with sizes and stock.",
          "Promo on packaging: someone photographs the code on the box and lands on the offer. This is exactly where the static-versus-dynamic distinction matters \u2014 a static code on packaging will never know the campaign has ended.",
          "Events: a participant badge, the conference programme, a link to reach the organiser, a QR on a slide instead of a long URL nobody would type by hand."
        ]
      },
      {
        heading: "Manufacturing and warehousing",
        paragraphs: [
          "Inventory: a code on a machine, rack or crate opens the object's record \u2014 serial number, owner, repair history. Scanning on the floor, where opening a laptop makes no sense.",
          "Checklists and rounds: a code on a panel or service point opens the inspection form, and the operator ticks items on the spot. Simpler than a paper sheet that gets lost.",
          "Logistics: invoice lines, addresses, container numbers. Warehouses mostly use barcodes and DataMatrix, but QR helps where you need more data or human-readable text."
        ]
      },
      {
        heading: "City, culture and education",
        paragraphs: [
          "Museum labels: a code next to an exhibit opens an audio guide or a page about the object, in several languages. City signs, bus stops, monuments \u2014 the same trick.",
          "Education: links to materials in a textbook or on a handout, a QR on the board instead of a long address, codes in a library instead of a paper form.",
          "Where a code is pointless: while moving fast, in the dark, on a tiny sticker seen from far away. If typing the address is easier than aiming the camera, the code does not help."
        ]
      }
    ],
    faq: [
      {
        q: "Can one code cover several tasks?",
        a: "One code carries one value. If there are several tasks, the code points to a hub page with links \u2014 which needs a server and, most likely, a dynamic code."
      },
      {
        q: "Do you need a QR code in a menu if there is a waiter?",
        a: "It is a question of convenience, not ideology. The code helps when the place is busy, the menu changes often, or you want photos and ingredients. If the waiter is faster, keep the waiter."
      },
      {
        q: "Does such a code work without internet?",
        a: "A static one does: the data is inside the picture, no network needed to read it. A dynamic one opens its page only with a connection."
      },
      {
        q: "Can the code store an amount or a password?",
        a: "Technically yes, but there is little point: anyone who sees the code gets the value. Do not bake passwords or amounts into a code \u2014 it does not encrypt."
      }
    ],
    cta: "Build your code",
    ctaHref: "/"
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Barcode types: EAN, Code 128, ITF and where each fits",
    description: "The linear barcodes worth knowing and how they differ: retail EAN-13 and UPC, warehouse Code 128 and Code 39, carton ITF-14 and a few special formats.",
    h1: "Barcode types: EAN, Code 128, ITF and where each fits",
    lede: "A barcode is not one standard but a dozen. The format decides which characters you can encode, how much data fits and whether an ordinary till will read it.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: twelve digits plus the check digit the encoder calculates"
    },
    sections: [
      {
        heading: "Why there are so many formats",
        paragraphs: [
          "A linear code stores data in the width of its bars: the more characters, the longer the code. So each format has its own alphabet and its own job: a thirteen-digit product number is one thing, a serial number with letters and dashes another.",
          "Formats differ in three ways: the character set (digits only or full ASCII), how errors are caught (a mandatory check digit or none) and density. The denser the code, the thinner the bars and the higher the demands on printing."
        ]
      },
      {
        heading: "Retail codes: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 is the retail standard almost everywhere except the US and Canada, where UPC-A rules. Its thirteen digits split into a prefix for country or registration, a manufacturer number and an item number, and the last digit is a check digit computed from the first twelve.",
          "EAN-8 exists where packaging has no room: small boxes, sticks, cosmetics. UPC-A is the same idea with twelve digits for the American market; modern scanners read both, but a US till expects UPC.",
          'Important: the barcode does not contain a price. It encodes only an identifier, and the till looks the price up in its own database. You cannot "change the price in the barcode" \u2014 and you do not need to.'
        ]
      },
      {
        heading: "Warehouse and logistics: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 is the most compact of the common formats: it encodes all of ASCII, including lowercase and control characters, which makes it the choice for serial numbers, addresses and internal SKUs. It has a mandatory checksum and variable length.",
          "Code 39 is old and very forgiving of print quality: uppercase letters, digits and a few symbols only, but it reads even from a cheap printer and is easy to check by eye. You often see it on inventory labels.",
          "ITF-14 is the carton code: fourteen digits, wide bars, built for reading at a distance and in dirty conditions. It is never used at the point of sale \u2014 it lives at the packaging and warehouse level."
        ]
      },
      {
        heading: "Special formats",
        paragraphs: [
          "Codabar shows up in libraries, blood banks and older record systems: digits and a few symbols, a very simple structure. Code 93 is a denser relative of Code 39, found in industry.",
          "MSI serves warehouses and inventory in some sectors, digits only. Pharmacode is for pharmacy packaging: a small numeric code read not by tills but by pharmaceutical lines.",
          "The short rule: retail goods get EAN-13 or UPC depending on the country. Internal tracking gets Code 128 or Code 39. Cartons on a pallet get ITF-14. Everything else exists because a specific system demands it."
        ]
      }
    ],
    faq: [
      {
        q: "What is the difference between EAN-13 and UPC-A?",
        a: "EAN-13 has thirteen digits and is the international retail standard. UPC-A has twelve and serves the US and Canada. Scanners read both, but a retail system may expect one specific format."
      },
      {
        q: "Do I need GS1 to print barcodes?",
        a: "Selling in retail requires a GTIN, and GS1 issues it. For internal tracking, a warehouse or inventory you can print your own codes freely \u2014 they just will not be globally unique."
      },
      {
        q: "Why will the scanner not read my barcode?",
        a: "Most often contrast, size and the quiet zone are to blame: the margins must stay white. Bars also cannot be stretched unevenly \u2014 the format's proportions matter."
      },
      {
        q: "Can I print barcodes at home?",
        a: "Yes, a 300 dpi laser printer is fine for Code 128 and Code 39. EAN-13 needs a larger size and a scanner check: retail codes are sensitive to geometry."
      }
    ],
    cta: "Create a barcode",
    ctaHref: "/barcode"
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "How to make a barcode: step by step",
    description: "From choosing a format to testing with a scanner: how to make a barcode, what size to pick, where the data comes from and why a code sometimes fails to read.",
    h1: "How to make a barcode: step by step",
    lede: "A barcode takes five minutes once you decide three things: which format you need, what data you encode and what it will be printed on.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: letters, digits and dashes for internal SKUs"
    },
    sections: [
      {
        heading: "Step 1. Know who reads the code",
        paragraphs: [
          "That decides the format. If the product goes to retail, you need EAN-13 or UPC-A: a till reads it, and without a GTIN from GS1 it will not be accepted. For internal tracking \u2014 stock, tools, folders \u2014 Code 128 or Code 39 is enough.",
          "If the code lives on a carton for logistics, look at ITF-14. A mistake here is the most expensive: labels can be reprinted, but packaging printed with the wrong format cannot."
        ]
      },
      {
        heading: "Step 2. Collect the data",
        paragraphs: [
          "For EAN-13 that is thirteen digits: prefix, manufacturer number, item number and the check digit. For an internal code you can pick any digits \u2014 but the check digit still has to be computed, or the till will reject it.",
          "Code 128 takes almost anything: SKU, serial number, shelf address. The only limit is length: more characters mean a wider code. On a small label ten characters read better than thirty."
        ]
      },
      {
        heading: "Step 3. Generate and save",
        paragraphs: [
          "In Qrix pick the format, enter the value and check the preview: the bars should carry the same characters you typed, and the check digit should be filled in automatically. Save SVG for print or PNG for screens.",
          "SVG is better for print: it scales without blurring, and a print shop will not ask for a vector twice. For PNG take extra pixels so the code does not go soft when placed in a layout."
        ]
      },
      {
        heading: "Step 4. Print and test",
        paragraphs: [
          "Print on white and never stretch the proportions: a barcode must not be scaled in width separately from its height \u2014 formats dislike that. Leave margins: the quiet zone has to stay white, otherwise the scanner cannot find the start of the code.",
          "Test with the scanner people will actually use: a phone, a handheld reader, a till. If it does not read on the first try, increase bar height and contrast rather than printer resolution.",
          "And finally, print the human-readable value under the code. If the scanner fails, the number can be typed by hand \u2014 which saves the day during inventory."
        ]
      }
    ],
    faq: [
      {
        q: "Which format for internal tracking?",
        a: "Code 128 if you need letters and digits, Code 39 if print tolerance matters most. For a warehouse with long numbers Code 128 is more compact and reads more reliably."
      },
      {
        q: "Do I need to register a barcode?",
        a: "To sell in shops, yes: a GTIN comes from GS1. For internal use no registration is needed \u2014 the code only has to be unique inside your own system."
      },
      {
        q: "Why does my phone not read the code?",
        a: "Usually glare, small size and missing margins. Try increasing bar height, removing gloss and leaving a white margin of at least ten times the narrowest bar."
      },
      {
        q: "Can I print on an ordinary printer?",
        a: "Yes, a 300 dpi laser handles Code 128 and Code 39. Inkjet works too if the paper does not bleed: thin bars are the first thing lost when ink soaks in."
      }
    ],
    cta: "Make a barcode",
    ctaHref: "/barcode"
  },
  {
    slug: "qr-kod-vizitka",
    title: "QR business card: vCard without the usual mistakes",
    description: "How to put a business card into a QR code: which fields matter, why Cyrillic breaks, how vCard 2.1 differs from 3.0, and how to test before printing a batch.",
    h1: "QR business card: vCard without the usual mistakes",
    lede: "This code holds no link \u2014 it holds the card itself: name, company, phone. The phone reads it and offers to save the contact, with no typing and no internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: a few lines of text the phone turns into a contact"
    },
    sections: [
      {
        heading: "What vCard is and why it sits inside the code",
        paragraphs: [
          "vCard is a plain-text business card format that is over twenty years old. It has fields for name, organisation, job title, phones, email, address and a note. Phones and mail clients understand it without any app.",
          "The code stores those lines in full, so the card works offline and depends on no website. A person points the camera, sees the contact card and saves it with one tap.",
          "The flip side: there is more data than in a link, so the code is denser. On a small sticker it may fail to read \u2014 a vCard should be printed larger than an ordinary code."
        ]
      },
      {
        heading: "The minimum set of fields",
        paragraphs: [
          "A working minimum: name (FN), organisation (ORG) and one way to reach you \u2014 phone (TEL) or email (EMAIL). That is enough for the contact to save and stay recognisable.",
          "Everything else is optional: job title (TITLE), website (URL), address (ADR), note (NOTE). More fields mean a longer code, so ten lines about achievements are better left on paper.",
          "The format requires BEGIN:VCARD as the first line and END:VCARD as the last. Without them the phone does not know it is a card and shows plain text."
        ]
      },
      {
        heading: "Why Cyrillic breaks",
        paragraphs: [
          "vCard 2.1 does not assume UTF-8 by default, and some older phones read Russian letters as garbage. vCard 3.0 expects UTF-8, so modern devices read it correctly.",
          'Fields contain service characters: a semicolon separates parts of a name, a comma separates list items, a backslash escapes. Without escaping, the phone cuts the value \u2014 an organisation like "Ivanov; partners" turns into two.',
          "So test long values on a real phone: both iPhone and Android. That is faster than finding out on a print run why the scanner shows half a company name."
        ]
      },
      {
        heading: "Print and verify",
        paragraphs: [
          "Size it like a code with a long link: from three centimetres, and larger if there are many fields. A business card is rarely read from far away, so contrast and print sharpness matter more than size.",
          "Check on two phones with different systems: one shows a contact preview, another may open text. That is normal, but make sure every field is there and nothing is cut.",
          "And keep readable text on the paper: name, phone, email. The code speeds up saving, but if the camera fails, a person still has to know whom to call."
        ]
      }
    ],
    faq: [
      {
        q: "How is a vCard QR different from a link to a website?",
        a: "A link opens a page and needs internet. A vCard keeps the contact inside the code and works offline, at the cost of a denser code."
      },
      {
        q: "Can I put a photo into a vCard?",
        a: "Technically yes, but the code balloons and stops reading from paper. For a photo, use a link to a profile or a contact page."
      },
      {
        q: "How many fields fit?",
        a: "The more fields, the denser the code and the larger it must be printed. A practical limit for a card is name, company, title, two phones, email and a website."
      },
      {
        q: "Why does my phone not offer to save the contact?",
        a: "Most likely the structure is broken: BEGIN:VCARD or END:VCARD is missing, semicolons are not escaped, or an old format with an encoding the device cannot read was used."
      }
    ],
    cta: "Build a vCard QR",
    ctaHref: "/?type=contact"
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "QR code print size: how many centimetres you need",
    description: "How to choose a QR code size: the distance rule, why the module matters more than centimetres, which margins are required, and why a long link reads worse.",
    h1: "QR code print size: how many centimetres you need",
    lede: "A code fails when its modules are too small \u2014 and size in centimetres means little on its own. Density, distance and margins decide the outcome.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "A short link: fewer modules, so a bigger dot at the same size"
    },
    sections: [
      {
        heading: "The distance rule",
        paragraphs: [
          "A working rule: one centimetre of code side for ten centimetres of reading distance. A 3 cm code reads from 30 cm, a 10 cm code from a metre, a 30 cm poster from three metres.",
          "For a business card or a product sticker the lower bound is 2 cm and the comfortable one is 3 cm. Below two centimetres a phone may still read it, but only in good light and without glare \u2014 on matte paper that is a gamble."
        ]
      },
      {
        heading: "The module matters more than centimetres",
        paragraphs: [
          "A QR code is made of modules, the small squares. A short link has fewer of them, a long one more. Fit a long address into the same 2 cm and every module shrinks, so the code stops reading even though the printed size never changed.",
          "A practical guide: the module side should be at least 0.3\u20130.4 mm in print. The maths is simple: divide the code size by the module count along a side \u2014 version 3 has 29, version 10 has 57.",
          "The conclusion: if you want a small code, shorten the link. A short address lowers density and leaves room for imprecise printing."
        ]
      },
      {
        heading: "Margins, contrast and material",
        paragraphs: [
          "The code needs a light quiet zone of at least four modules around it: that is how a scanner finds the edges. A code pressed against a dark edge or cropped tight reads worse, even if everything else is perfect.",
          "Contrast must be high: dark modules on a light background. An inverted code \u2014 light on dark \u2014 is not read by every scanner, and glossy lamination produces glare that kills scanning.",
          "On clear film and metal, print the code on a white backing: the scanner needs a background, otherwise it sees the contrast of whatever is behind."
        ]
      },
      {
        heading: "Check before the print run",
        paragraphs: [
          "Do not test from a screen: print a proof on the same paper and by the same method. A screen is brighter and sharper than any print, so what reads there may already fail on paper.",
          "Test from the real distance and on several phones: one reader copes better, another worse. If the code does not read on the first try, increase the size rather than the file resolution."
        ]
      }
    ],
    faq: [
      {
        q: "What is the minimum QR code size?",
        a: "About 2 cm per side for a short link read from 20\u201330 cm. For a long address the minimum is bigger: modules must not go below 0.3 mm."
      },
      {
        q: "Why does a code with a long link read worse?",
        a: "A long link needs more modules. At the same physical size each module gets smaller, and the camera struggles to tell neighbouring squares apart."
      },
      {
        q: "Can I print a QR code on a coloured background?",
        a: "Yes, if the contrast with the modules is high: a dark code on a light background. Many scanners reject inversion and low contrast."
      },
      {
        q: "Does a code need margins?",
        a: "Yes, at least four modules of light margin. Without it the scanner cannot find the edge of the code, especially next to other text or a sticker border."
      }
    ],
    cta: "Make a code at the right size",
    ctaHref: "/"
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 explained: what the digits mean and the check digit",
    description: "Take a retail barcode apart: the country prefix, the manufacturer number, the item number and the check digit, with a worked calculation.",
    h1: "EAN-13 explained: what the digits mean and the check digit",
    lede: "The thirteen digits under the bars are not random. They carry the registration country, the manufacturer, the item and a check that catches typos.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Thirteen digits: the last is a check digit computed from the first twelve"
    },
    sections: [
      {
        heading: "What the number consists of",
        paragraphs: [
          "EAN-13 is a thirteen-digit GTIN. The first two or three digits mark the country or region of registration, then comes the company number issued by GS1, then the item number inside the company, and the last digit is the check digit.",
          "The prefix does not say where the product was made: it shows where the number was registered. Chocolate made in one country can carry another country's prefix if the brand registered the code there.",
          "The item number is unique inside the company. One GTIN means one product with one weight and one pack: change the volume or the flavour and you need a new code."
        ]
      },
      {
        heading: "How the check digit is calculated",
        paragraphs: [
          "Take the first twelve digits and number them from the left. Digits in odd positions are multiplied by 1, in even positions by 3. Sum everything, drop the tens and top the remainder up to ten.",
          "Example: 4 6 0 1 2 3 4 5 6 7 8 9. Weighted sum: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. The last digit is 7, so the check digit is 3 \u2014 giving 4601234567893.",
          "The check catches exactly the typos: swap one digit and the sum changes, so the code fails. A till or scanner will reject such a barcode."
        ]
      },
      {
        heading: "Why a till complains",
        paragraphs: [
          "Three common reasons: a wrong check digit, a number not registered in the shop's database, or a code already used by another product. The first is visible at once \u2014 the scanner reports a format error.",
          "The second is organisational: the code is fine but the product is missing from the catalogue. The third happens with manual generation, when a manufacturer invents numbers and ends up with duplicates.",
          "That is why retail takes a GTIN from GS1: the number is then globally unique and does not have to be agreed with every shop separately."
        ]
      },
      {
        heading: "Your own code without GS1",
        paragraphs: [
          "Internal tracking needs no registration. Prefixes 02 and 20\u201329 are reserved for internal use: such codes never reach retail, but work perfectly in a warehouse and during inventory.",
          "If the product stays inside the company, any numbers will do \u2014 just compute the check digit and keep the codes from repeating. Qrix computes the check digit automatically."
        ]
      }
    ],
    faq: [
      {
        q: "Where do I get a GTIN for a product?",
        a: "From GS1: the organisation issues the prefix and keeps the registry. In Russia that is GS1 Russia, elsewhere the local GS1 member."
      },
      {
        q: "Can I compute the check digit by hand?",
        a: "Yes, with the 1 and 3 weights: the sum of digits in odd positions plus three times the sum in even positions, then top up to ten. Qrix does it automatically."
      },
      {
        q: "What if the check digit does not match?",
        a: "The scanner reports a format error and the till will not accept the product. The code has to be reprinted: the check is built into the format."
      },
      {
        q: "Is EAN-13 mandatory in retail?",
        a: "For selling in shops and for product marking, yes \u2014 a GTIN is used. For internal needs you can print your own codes in the reserved ranges."
      }
    ],
    cta: "Create a barcode",
    ctaHref: "/barcode"
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix and product marking: how it differs from QR",
    description: "What DataMatrix is, why product traceability uses it, how it differs from a QR code and why two codes sometimes sit side by side on a pack.",
    h1: "DataMatrix and product marking: how it differs from QR",
    lede: "A medicine box or a cigarette pack often carries not a QR code but a small square of dots. That is DataMatrix, the format chosen for product marking.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "The same marking string, but in QR so an ordinary phone can read it"
    },
    sections: [
      {
        heading: "What DataMatrix is",
        paragraphs: [
          "DataMatrix is a two-dimensional code like QR, but with different geometry: it has solid L-shaped sides the scanner uses to find orientation, and the data sits in a dense grid of dots.",
          "For the same amount of data DataMatrix is more compact than QR, which is why it is chosen for small packaging: ampoules, cigarette packs, jewellery tags. A one-centimetre square can hold a serial number."
        ]
      },
      {
        heading: "Why marking uses it",
        paragraphs: [
          "Marking traces a product from factory to till. The code carries not only the item number but the serial number of that specific pack, so two identical packs differ.",
          "That is what makes it useful against counterfeits and for accounting: at the till the code is retired, and the same pack cannot be sold twice. That is why marking uses DataMatrix with a unique serial."
        ]
      },
      {
        heading: "How it differs from QR",
        paragraphs: [
          "Any phone reads QR; not every phone reads DataMatrix. The iPhone camera does not always recognise it, while dedicated marking scanners read both formats.",
          "QR usually encodes a link or text, while DataMatrix in marking holds a strict structure: item identifier, serial number, verification code. It is not free text but fields with fixed lengths.",
          "Another difference is size and density: DataMatrix can be printed very small, while QR with the same data would need more space."
        ]
      },
      {
        heading: "Why a pack carries two codes",
        paragraphs: [
          "Often a marking DataMatrix and a QR linking to the brand site sit side by side. The first is for the state and the till, the second for the customer who wants to know more.",
          "These are different jobs and cannot be merged into one code: marking requires an immutable serial, while a website link may change. So manufacturers print both."
        ]
      }
    ],
    faq: [
      {
        q: "Is DataMatrix the same as QR?",
        a: "No. It is another two-dimensional format with different geometry and data structure. Scanners usually read both, phones only QR."
      },
      {
        q: "Can I use DataMatrix for my own tracking?",
        a: "Yes, but you need a scanner that reads it: an ordinary phone camera does not always cope. For internal tasks QR or Code 128 is simpler."
      },
      {
        q: "What is a marking code?",
        a: "A string with the item identifier, a serial number and a verification code. It is applied to the pack and retired on sale, so the item cannot be sold twice."
      },
      {
        q: "Why both QR and DataMatrix on one pack?",
        a: "Different jobs: DataMatrix serves traceability and the till, QR serves the customer who wants the brand page or the leaflet."
      }
    ],
    cta: "Create a QR code",
    ctaHref: "/"
  },
  {
    slug: "chto-skaner-uznaet",
    title: "What a scan reveals about the person behind the QR code",
    description: "What is visible when someone scans a static or a dynamic code: which data is collected, why an IP hash is used, whether cookies are set and whether a person can be identified.",
    h1: "What a scan reveals about the person behind the QR code",
    lede: "A scan is a request, not surveillance. But a dynamic code does know more than a static one, and it matters what exactly lands in the statistics.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "A dynamic code: the server sees a visit, not a person"
    },
    sections: [
      {
        heading: "A static code transmits nothing",
        paragraphs: [
          "Until the person opens the link, nothing happens: a QR is a picture, not a beacon. The phone parses it locally, and before the address is opened nobody learns anything.",
          "Even after the visit the server sees an ordinary request: the page address, the browser type, an approximate region by IP. That is the same as typing the address by hand \u2014 the QR adds nothing."
        ]
      },
      {
        heading: "A dynamic code knows a visit happened",
        paragraphs: [
          "A dynamic code points to the service domain, and the redirect passes through a server. So the service knows the time, the country from a header and the device type. All of it aggregates into statistics: how many scans, from where, on a phone or a computer.",
          "Counting unique scans needs an identifier. There are two ways: set a cookie \u2014 or hash the IP with the day. Qrix takes the second: no cookies, and the hash changes daily, so yesterday's visit cannot be linked to today's."
        ]
      },
      {
        heading: "What cannot be learned",
        paragraphs: [
          "The code knows no name, no phone number, no exact location. It gets no access to contacts and cannot read the phone \u2014 that requires permissions nobody grants by scanning.",
          'The country comes from IP and can be wrong: a VPN shows another country, a mobile carrier shows the city of its node. So "where it was scanned" is a hint, not a fact.',
          "And the main point: the code itself is not a tracker. Tracking appears only when a service deliberately collects more than it needs."
        ]
      },
      {
        heading: "How to choose a service",
        paragraphs: [
          "Ask what is stored: raw IPs or a hash, whether cookies are set, whether data goes to partners, how long records live. A good service answers this in its documentation, not after an email to support.",
          "If you do not need statistics, a static code is always more private: it never leaves the picture. If you do, keep the set minimal \u2014 day, country, device."
        ]
      }
    ],
    faq: [
      {
        q: "Can a QR code track a person?",
        a: "The code itself holds nothing about a person. A dynamic code reveals an anonymous visit, but not an identity, a phone number or an exact place."
      },
      {
        q: "Does Qrix store IP addresses?",
        a: "No. Unique scans are counted with a hash of address, salt and day \u2014 the IP itself is not stored and cannot be restored."
      },
      {
        q: "Why would scanning use cookies?",
        a: "Usually to stitch several visits by one person together. Qrix sets none: a daily hash is enough for a scan counter."
      },
      {
        q: "What does the code owner see in the statistics?",
        a: "Scan counts by day, countries and device types. No personal data: a specific person cannot be singled out from these numbers."
      }
    ],
    cta: "Create a code",
    ctaHref: "/"
  }
];
var en = { chrome, pages };

// src/landing/pages/ru.ts
var chrome2 = {
  htmlLang: "ru",
  langName: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
  tagline: "\u041D\u0435\u0442 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u0430. \u0415\u0441\u0442\u044C \u043A\u043E\u0434.",
  openApp: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440",
  demoTitle: "\u0427\u0442\u043E \u0437\u0430\u0448\u0438\u0442\u043E \u0432 \u044D\u0442\u043E\u0442 \u043A\u043E\u0434",
  faqTitle: "\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043E \u0433\u043B\u0430\u0432\u043D\u043E\u043C",
  guidesTitle: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0433\u0430\u0439\u0434\u044B",
  hubTitle: "\u0413\u0430\u0439\u0434\u044B \u043F\u043E QR-\u043A\u043E\u0434\u0430\u043C \u0438 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u0430\u043C",
  hubLede: "\u041F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0440\u0430\u0437\u0431\u043E\u0440\u044B: Wi-Fi \u0434\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439, \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430, \u0441\u0442\u0430\u0442\u0438\u043A\u0430 \u043F\u0440\u043E\u0442\u0438\u0432 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0438, \u0442\u0438\u043F\u044B \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u043E\u0432 \u0438 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0442\u043E\u0432\u0430\u0440\u043E\u0432.",
  groupQr: "QR",
  groupBarcode: "\u0428\u0442\u0440\u0438\u0445\u043A\u043E\u0434",
  filterAll: "\u0412\u0441\u0435",
  footerNote: "\u041A\u043E\u0434\u044B \u0441\u0442\u0440\u043E\u044F\u0442\u0441\u044F \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u2014 \u0430\u0434\u0440\u0435\u0441\u0430, \u043F\u0430\u0440\u043E\u043B\u0438 \u0438 \u0441\u0443\u043C\u043C\u044B \u043D\u0438\u043A\u0443\u0434\u0430 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442\u0441\u044F.",
  breadcrumbHome: "\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 QR-\u043A\u043E\u0434\u043E\u0432",
  langSwitchLabel: "\u042F\u0437\u044B\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",
  footerAuthor: "Qrix \u2014 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 QR-\u043A\u043E\u0434\u043E\u0432"
};
var pages2 = [
  {
    slug: "wifi-qr",
    title: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F Wi-Fi: \u0433\u043E\u0441\u0442\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u0441\u0430\u043C\u0438",
    description: "\u041A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C QR-\u043A\u043E\u0434 \u0434\u043B\u044F Wi-Fi, \u0447\u0442\u043E\u0431\u044B \u0433\u043E\u0441\u0442\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u043B\u0438\u0441\u044C \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F \u043D\u0430 \u0431\u0443\u043C\u0430\u0436\u043A\u0435. \u0424\u043E\u0440\u043C\u0430\u0442 WIFI:, \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0438 \u043E\u0448\u0438\u0431\u043A\u0438, \u0438\u0437-\u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043A\u0430\u043C\u0435\u0440\u0430 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u0442.",
    h1: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F Wi-Fi: \u0433\u043E\u0441\u0442\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F \u043D\u0430 \u0431\u0443\u043C\u0430\u0436\u043A\u0435",
    lede: "\u0427\u0435\u043B\u043E\u0432\u0435\u043A \u043D\u0430\u0432\u043E\u0434\u0438\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u2014 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0441\u0430\u043C\u0430 \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0442\u0438. \u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u0434\u0438\u043A\u0442\u0443\u044E\u0442, \u043D\u0435 \u043F\u0435\u0447\u0430\u0442\u0430\u044E\u0442 \u043D\u0430 \u0441\u0442\u0438\u043A\u0435\u0440\u0435 \u0438 \u043D\u0435 \u043F\u0435\u0440\u0435\u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u044E\u0442 \u043F\u043E \u0431\u0443\u043A\u0432\u0430\u043C.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "\u0422\u0438\u043F \u0448\u0438\u0444\u0440\u043E\u0432\u0430\u043D\u0438\u044F, \u0438\u043C\u044F \u0441\u0435\u0442\u0438 \u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u2014 \u0432\u0441\u0451 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430"
    },
    sections: [
      {
        heading: "\u041A\u0430\u043A \u044D\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442",
        paragraphs: [
          "\u0412\u043D\u0443\u0442\u0440\u0438 QR \u043B\u0435\u0436\u0438\u0442 \u0441\u0442\u0440\u043E\u043A\u0430 \u0444\u043E\u0440\u043C\u0430\u0442\u0430 WIFI: \u0441 \u0447\u0435\u0442\u044B\u0440\u044C\u043C\u044F \u043F\u043E\u043B\u044F\u043C\u0438: \u0442\u0438\u043F \u0448\u0438\u0444\u0440\u043E\u0432\u0430\u043D\u0438\u044F (T), \u0438\u043C\u044F \u0441\u0435\u0442\u0438 (S), \u043F\u0430\u0440\u043E\u043B\u044C (P) \u0438 \u043F\u0440\u0438\u0437\u043D\u0430\u043A \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u0441\u0435\u0442\u0438 (H). \u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0442 \u0435\u0451 \u0438 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u0434\u0438\u0430\u043B\u043E\u0433 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F. \u041D\u0438\u043A\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0438 \u043D\u0438\u043A\u0430\u043A\u043E\u0433\u043E \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u2014 \u0432\u0441\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0443\u0436\u0435 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438.",
          "\u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0442\u0430\u043A\u043E\u0439 \u043A\u043E\u0434 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0432\u0435\u0447\u043D\u043E: \u043E\u043D \u043D\u0435 \u0441\u0441\u044B\u043B\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0441\u0430\u0439\u0442, \u043D\u0435 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u0445\u043E\u0441\u0442\u0438\u043D\u0433\u0430 \u0438 \u043D\u0435 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0432\u044B \u0441\u043C\u0435\u043D\u0438\u0442\u0435 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430. \u0418\u0441\u043F\u043E\u0440\u0442\u0438\u0442\u044C\u0441\u044F \u043E\u043D \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u0438 \u2014 \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430, \u0432\u043E\u0434\u044B \u0438\u043B\u0438 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0435\u043B\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438."
        ]
      },
      {
        heading: "\u0421\u0438\u043C\u0432\u043E\u043B\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u043E\u043C\u0430\u044E\u0442 \u043A\u043E\u0434",
        paragraphs: [
          "\u0412 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 WIFI: \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u0438 \u2014 \u0442\u043E\u0447\u043A\u0430 \u0441 \u0437\u0430\u043F\u044F\u0442\u043E\u0439, \u0434\u0432\u043E\u0435\u0442\u043E\u0447\u0438\u0435, \u0437\u0430\u043F\u044F\u0442\u0430\u044F, \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u043A\u043E\u0441\u0430\u044F \u0447\u0435\u0440\u0442\u0430 \u0438 \u0434\u0432\u043E\u0439\u043D\u0430\u044F \u043A\u0430\u0432\u044B\u0447\u043A\u0430. \u0415\u0441\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043E\u0434\u0438\u043D \u0438\u0437 \u043D\u0438\u0445, \u0441\u0438\u043C\u0432\u043E\u043B \u043D\u0443\u0436\u043D\u043E \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0439 \u043A\u043E\u0441\u043E\u0439 \u0447\u0435\u0440\u0442\u043E\u0439, \u0438\u043D\u0430\u0447\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043E\u0431\u0440\u0435\u0436\u0435\u0442 \u043F\u0430\u0440\u043E\u043B\u044C \u043D\u0430 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u0435 \u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0451\u0442.",
          "\u0412 Qrix \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0434\u0435\u043B\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0443 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438: \u043F\u0430\u0440\u043E\u043B\u044C \u0432\u0438\u0434\u0430 `coffee;2026` \u043D\u0435 \u0440\u0430\u0437\u0432\u0430\u043B\u0438\u0442 \u043A\u043E\u0434 \u043D\u0430 \u0434\u0432\u0435 \u0447\u0430\u0441\u0442\u0438. \u042D\u0442\u043E \u0436\u0435 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u043A\u0438\u0440\u0438\u043B\u043B\u0438\u0446\u044B \u0432 \u0438\u043C\u0435\u043D\u0438 \u0441\u0435\u0442\u0438 \u2014 \u043E\u043D\u0430 \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0432 UTF-8 \u0438 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u043C\u0438."
        ]
      },
      {
        heading: "\u0413\u0434\u0435 \u0435\u0433\u043E \u043A\u043B\u0435\u0438\u0442\u044C",
        paragraphs: [
          "\u0421\u0442\u043E\u0439\u043A\u0430 \u043D\u0430 \u0440\u0435\u0441\u0435\u043F\u0448\u0435\u043D\u0435, \u0441\u0442\u043E\u043B \u0432 \u043A\u0430\u0444\u0435, \u043F\u0435\u0440\u0435\u0433\u043E\u0432\u043E\u0440\u043D\u0430\u044F, \u0433\u043E\u0441\u0442\u0435\u0432\u043E\u0439 Wi-Fi \u0432 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0435 \u0434\u043B\u044F \u0434\u0440\u0443\u0437\u0435\u0439, \u0437\u043E\u043D\u0430 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0432 \u0441\u0430\u043B\u043E\u043D\u0435. \u041A\u043E\u0434 \u0443\u0434\u043E\u0431\u043D\u043E \u0432\u0435\u0448\u0430\u0442\u044C \u0440\u044F\u0434\u043E\u043C \u0441 \u0440\u043E\u0437\u0435\u0442\u043A\u043E\u0439 \u0438\u043B\u0438 \u043D\u0430 \u0432\u0438\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435 \u0443 \u0432\u0445\u043E\u0434\u0430 \u2014 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0443\u0436\u0435 \u0434\u043E\u0441\u0442\u0430\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D.",
          "\u0414\u043B\u044F \u043F\u043E\u043B\u0438\u0433\u0440\u0430\u0444\u0438\u0438 \u0431\u0435\u0440\u0438\u0442\u0435 SVG: \u043E\u043D \u043D\u0435 \u043C\u044B\u043B\u0438\u0442\u0441\u044F \u043F\u0440\u0438 \u0443\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u0438\u0438 \u0438 \u043F\u0435\u0447\u0430\u0442\u0430\u0435\u0442\u0441\u044F \u0432 \u043B\u044E\u0431\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435. \u0414\u043B\u044F \u044D\u043A\u0440\u0430\u043D\u0430 \u0438\u043B\u0438 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440\u0430 \u0445\u0432\u0430\u0442\u0438\u0442 PNG. \u041C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u043A\u043E\u0434\u0430 \u2014 \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E 2 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u0430 \u043D\u0430 \u043F\u0435\u0447\u0430\u0442\u0438, \u0438\u043D\u0430\u0447\u0435 \u043A\u0430\u043C\u0435\u0440\u0430 \u043D\u0435 \u043F\u043E\u0439\u043C\u0430\u0435\u0442 \u043C\u043E\u0434\u0443\u043B\u0438."
        ]
      },
      {
        heading: "\u041E \u0447\u0451\u043C \u0441\u0442\u043E\u0438\u0442 \u043F\u043E\u043C\u043D\u0438\u0442\u044C",
        paragraphs: [
          "QR-\u043A\u043E\u0434 \u043D\u0435 \u0448\u0438\u0444\u0440\u0443\u0435\u0442 \u043F\u0430\u0440\u043E\u043B\u044C: \u043B\u044E\u0431\u043E\u0439, \u043A\u0442\u043E \u0435\u0433\u043E \u0432\u0438\u0434\u0438\u0442, \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0441\u0435\u0442\u0438. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u043D\u0435 \u0432\u0435\u0448\u0430\u0439\u0442\u0435 \u0442\u0430\u043A \u043A\u043E\u0434 \u043E\u0442 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0435\u0442\u0438 \u2014 \u0437\u0430\u0432\u0435\u0434\u0438\u0442\u0435 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0433\u043E\u0441\u0442\u0435\u0432\u043E\u0439 SSID, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u0436\u043D\u043E \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u0434\u043D\u0438\u043C \u043D\u0430\u0436\u0430\u0442\u0438\u0435\u043C, \u043D\u0435 \u043F\u0435\u0440\u0435\u043D\u0430\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044F \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.",
          "\u0418 \u043D\u0435 \u0434\u0430\u0432\u0430\u0439\u0442\u0435 \u0433\u043E\u0441\u0442\u0435\u0432\u043E\u0439 \u0441\u0435\u0442\u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043C: \u043F\u0440\u0438\u043D\u0442\u0435\u0440\u0430\u043C, NAS, \u043A\u0430\u043C\u0435\u0440\u0430\u043C. QR \u0440\u0435\u0448\u0430\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0443 \xAB\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u043E\xBB, \u043D\u043E \u043D\u0435 \u0437\u0430\u0434\u0430\u0447\u0443 \xAB\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\xBB."
        ]
      }
    ],
    faq: [
      {
        q: "\u041D\u0443\u0436\u0435\u043D \u043B\u0438 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043F\u043E \u0442\u0430\u043A\u043E\u043C\u0443 \u043A\u043E\u0434\u0443?",
        a: "\u041D\u0435\u0442. \u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0442\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u043E\u0434\u0430, \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0443 \u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u043D\u0438\u0447\u0435\u0433\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0442\u044C. \u0418\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0443\u0436\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F."
      },
      {
        q: "\u0427\u0442\u043E \u0434\u0435\u043B\u0430\u0442\u044C, \u0435\u0441\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u043F\u0440\u0438\u0434\u0451\u0442\u0441\u044F \u0441\u043C\u0435\u043D\u0438\u0442\u044C?",
        a: "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043F\u0440\u0438\u0434\u0451\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0433\u043E\u0441\u0442\u0435\u0432\u0443\u044E \u0441\u0435\u0442\u044C \u0438 \u0437\u0430\u0432\u043E\u0434\u044F\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E: \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0435\u0451 \u043F\u0430\u0440\u043E\u043B\u044C \u0434\u0435\u0448\u0435\u0432\u043B\u0435, \u0447\u0435\u043C \u043F\u0435\u0440\u0435\u0434\u0435\u043B\u044B\u0432\u0430\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u0438 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u0437\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u044E."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043A\u0430\u043C\u0435\u0440\u0430 \u0432\u0438\u0434\u0438\u0442 \u043A\u043E\u0434, \u043D\u043E \u043D\u0435 \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F?",
        a: "\u0427\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043E \u0432 \u043A\u043E\u0434\u0435 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u0442\u0438\u043F \u0448\u0438\u0444\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0438\u043B\u0438 \u043E\u043D \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0439. \u0412\u0442\u043E\u0440\u043E\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u2014 \u043A\u043E\u0434 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0435\u043B\u043A\u0438\u0439 \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D: \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u0430\u0434\u0440\u0435\u0441, \u043D\u043E \u043D\u0435 \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0442\u0440\u043E\u043A\u0443 WIFI:. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043A\u043E\u0434 \u0441\u043A\u0430\u043D\u0435\u0440\u043E\u043C \u0434\u043E \u043F\u0435\u0447\u0430\u0442\u0438."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043E\u0434\u0438\u043D \u043A\u043E\u0434 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0435\u0442\u0435\u0439?",
        a: "\u041D\u0435\u0442, \u043E\u0434\u0438\u043D \u043A\u043E\u0434 \u2014 \u043E\u0434\u043D\u0430 \u0441\u0435\u0442\u044C. \u0414\u043B\u044F \u0434\u0432\u0443\u0445 \u0441\u0435\u0442\u0435\u0439 \u043D\u0443\u0436\u043D\u044B \u0434\u0432\u0430 \u043A\u043E\u0434\u0430 \u0438\u043B\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430-\u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u043E\u0439."
      }
    ],
    cta: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0434 \u0434\u043B\u044F Wi-Fi",
    ctaHref: "/?type=wifi"
  },
  {
    slug: "qr-s-logotipom",
    title: "QR-\u043A\u043E\u0434 \u0441 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u043E\u043C: \u0431\u0440\u0435\u043D\u0434 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430",
    description: "\u041A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C QR-\u043A\u043E\u0434 \u0441 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u043E\u043C \u0442\u0430\u043A, \u0447\u0442\u043E\u0431\u044B \u043E\u043D \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0447\u0438\u0442\u0430\u0435\u043C\u044B\u043C: \u0432\u044B\u0440\u0435\u0437\u0430\u043D\u0438\u0435 \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u0432\u043C\u0435\u0441\u0442\u043E \u043D\u0430\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438, \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044F \u043E\u0448\u0438\u0431\u043E\u043A, \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u0430 \u0438 \u0432\u0435\u043A\u0442\u043E\u0440 \u0432 SVG.",
    h1: "QR-\u043A\u043E\u0434 \u0441 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u043E\u043C: \u0431\u0440\u0435\u043D\u0434 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430, \u0430 \u043D\u0435 \u043F\u043E\u0432\u0435\u0440\u0445",
    lede: "\u041B\u043E\u0433\u043E\u0442\u0438\u043F \u043D\u0435 \u043D\u0430\u043A\u043B\u0435\u0435\u043D \u0441\u0432\u0435\u0440\u0445\u0443 \u2014 \u043C\u043E\u0434\u0443\u043B\u0438 \u043F\u043E\u0434 \u043D\u0438\u043C \u0432\u044B\u0440\u0435\u0437\u0430\u043D\u044B, \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0447\u0438\u0441\u0442\u044B\u0439 \u0437\u0430\u0437\u043E\u0440, \u0430 \u043A\u043E\u0434 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0447\u0438\u0442\u0430\u0435\u043C\u044B\u043C \u043D\u0430 \u0441\u043A\u0430\u043D\u0435\u0440\u0435.",
    demo: {
      value: "https://qr-ix.com/",
      label: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u2014 \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0432\u044B\u0440\u0435\u0437\u0430\u043D \u0438\u0437 \u043C\u043E\u0434\u0443\u043B\u0435\u0439, \u0430 \u043D\u0435 \u043D\u0430\u043B\u043E\u0436\u0435\u043D \u0441\u0432\u0435\u0440\u0445\u0443"
    },
    sections: [
      {
        heading: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430\u043B\u043E\u0436\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443",
        paragraphs: [
          "QR-\u043A\u043E\u0434 \u2014 \u044D\u0442\u043E \u0441\u0435\u0442\u043A\u0430 \u043C\u043E\u0434\u0443\u043B\u0435\u0439, \u0433\u0434\u0435 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u0432\u0430\u0434\u0440\u0430\u0442 \u043D\u0435\u0441\u0451\u0442 \u0431\u0438\u0442\u044B \u0434\u0430\u043D\u043D\u044B\u0445 \u0438 \u0441\u043B\u0443\u0436\u0435\u0431\u043D\u0443\u044E \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044E. \u0415\u0441\u043B\u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0441\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u043E\u0439, \u0434\u0430\u043D\u043D\u044B\u0435 \u0442\u0435\u0440\u044F\u044E\u0442\u0441\u044F. \u0421\u043F\u0430\u0441\u0430\u0435\u0442 \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044F \u043E\u0448\u0438\u0431\u043E\u043A: \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 H \u043A\u043E\u0434 \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0430\u0435\u0442 \u043F\u043E\u0442\u0435\u0440\u044E \u0434\u043E 30% \u043F\u043B\u043E\u0449\u0430\u0434\u0438, \u043D\u043E \u0432\u0441\u043B\u0435\u043F\u0443\u044E \u043B\u0435\u0433\u043A\u043E \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u0433\u0440\u0430\u043D\u0438\u0446\u0443 \u2014 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u043D\u0430 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0441\u0441\u044B\u043B\u043A\u0430\u0445, \u0433\u0434\u0435 \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u043C\u0435\u043D\u044C\u0448\u0435.",
          "\u041F\u043E\u044D\u0442\u043E\u043C\u0443 \xAB\u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435\xBB \u2014 \u043B\u043E\u0442\u0435\u0440\u0435\u044F. \u0418\u043D\u043E\u0433\u0434\u0430 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F, \u0438\u043D\u043E\u0433\u0434\u0430 \u043D\u0435\u0442, \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u044D\u0442\u043E \u043E\u0431\u044B\u0447\u043D\u043E \u0443\u0436\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0447\u0430\u0442\u0438 \u0442\u0438\u0440\u0430\u0436\u0430."
        ]
      },
      {
        heading: "\u041A\u0430\u043A \u044D\u0442\u043E \u0434\u0435\u043B\u0430\u0435\u0442 Qrix",
        paragraphs: [
          "\u041C\u043E\u0434\u0443\u043B\u0438 \u043F\u043E\u0434 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u043E\u043C \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F, \u0430 \u0432\u044B\u0440\u0435\u0437\u0430\u044E\u0442\u0441\u044F \u0438\u0437 \u043A\u043E\u0434\u0430, \u0438 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u043D\u043E\u0432\u043E \u0441 \u0447\u0438\u0441\u0442\u044B\u043C \u0437\u0430\u0437\u043E\u0440\u043E\u043C. \u041C\u0435\u043D\u044F\u0435\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440, \u043E\u0442\u0441\u0442\u0443\u043F \u0438\u043B\u0438 \u0441\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0438\u0435 \u2014 \u0432\u044B\u0440\u0435\u0437\u0430\u0435\u043C\u0430\u044F \u0437\u043E\u043D\u0430 \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C\u0438.",
          "\u0415\u0441\u043B\u0438 \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u0438\u043C \u0434\u043B\u044F \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u0438, \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u0435\u0442 \u0434\u043E \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430, \u0430 \u043D\u0435 \u043F\u043E\u0441\u043B\u0435. \u042D\u0442\u043E \u043D\u0435 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u044F \u043D\u0430 \u0432\u0441\u0435 \u0441\u043A\u0430\u043D\u0435\u0440\u044B \u043C\u0438\u0440\u0430, \u043D\u043E \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0430\u043C\u044B\u0439 \u0447\u0430\u0441\u0442\u044B\u0439 \u0441\u043F\u043E\u0441\u043E\u0431 \u0438\u0441\u043F\u043E\u0440\u0442\u0438\u0442\u044C \u043A\u043E\u0434."
        ]
      },
      {
        heading: "\u0420\u0430\u0437\u043C\u0435\u0440 \u0438 \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044F \u043E\u0448\u0438\u0431\u043E\u043A",
        paragraphs: [
          "\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u0438 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043A\u043E\u0434\u0430 \u0438 \u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044E H. \u041B\u043E\u0433\u043E\u0442\u0438\u043F \u043B\u0443\u0447\u0448\u0435 \u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u044B\u043C \u0438 \u0431\u0435\u0437 \u043C\u0435\u043B\u043A\u0438\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: \u043D\u0430 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435 \u0438\u043B\u0438 \u0434\u0435\u0448\u0451\u0432\u043E\u043C \u0441\u043A\u0430\u043D\u0435\u0440\u0435 \u0442\u043E\u043D\u043A\u0438\u0435 \u043B\u0438\u043D\u0438\u0438 \u0441\u043B\u0438\u0432\u0430\u044E\u0442\u0441\u044F.",
          "\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0433\u043E\u0442\u043E\u0432\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 \u0434\u0432\u0443\u0445-\u0442\u0440\u0451\u0445 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u0445 \u0438 \u0432 \u043F\u043B\u043E\u0445\u043E\u043C \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0438. \u041A\u0440\u0430\u0441\u0438\u0432\u044B\u0439 \u043A\u043E\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u043B\u0438\u0446\u0435, \u2014 \u044D\u0442\u043E \u043F\u0440\u043E\u0441\u0442\u043E \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430."
        ]
      },
      {
        heading: "\u041B\u043E\u0433\u043E\u0442\u0438\u043F \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432\u0435\u043A\u0442\u043E\u0440\u043E\u043C",
        paragraphs: [
          "SVG-\u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0432\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0444\u0430\u0439\u043B \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u043C\u0438 \u043F\u0443\u0442\u044F\u043C\u0438, \u0430 \u043D\u0435 \u0440\u0430\u0441\u0442\u0440\u043E\u0432\u043E\u0439 \u043F\u043E\u0434\u043B\u043E\u0436\u043A\u043E\u0439. \u0412 Figma \u0438 Illustrator \u0442\u0430\u043A\u043E\u0439 \u043A\u043E\u0434 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u043A \u0432\u0435\u043A\u0442\u043E\u0440: \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0434\u043E \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0432\u044B\u0432\u0435\u0441\u043A\u0438 \u0431\u0435\u0437 \u043F\u043E\u0442\u0435\u0440\u0438 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430.",
          "\u041B\u043E\u0433\u043E\u0442\u0438\u043F \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F \u0438\u0437 \u0432\u0430\u0448\u0435\u0433\u043E \u0444\u0430\u0439\u043B\u0430 \u0438 \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u2014 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440 \u043E\u043D \u043D\u0435 \u0443\u0445\u043E\u0434\u0438\u0442. \u042D\u0442\u043E \u0432\u0430\u0436\u043D\u043E, \u0435\u0441\u043B\u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u0430 \u043D\u0435\u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u0440\u0435\u043D\u0434 \u0438\u043B\u0438 \u0447\u0443\u0436\u0438\u0435 \u043F\u0440\u0430\u0432\u0430."
        ]
      }
    ],
    faq: [
      {
        q: "\u041D\u0430\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043B\u043E\u0433\u043E\u0442\u0438\u043F?",
        a: "\u041F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043F\u0440\u0435\u0434\u0435\u043B \u2014 \u043E\u043A\u043E\u043B\u043E \u0447\u0435\u0442\u0432\u0435\u0440\u0442\u0438 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043A\u043E\u0434\u0430 \u043F\u0440\u0438 \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u0438 H. \u0414\u0430\u043B\u044C\u0448\u0435 \u0440\u0430\u0441\u0442\u0451\u0442 \u0440\u0438\u0441\u043A, \u0447\u0442\u043E \u0434\u0435\u0448\u0451\u0432\u044B\u0439 \u0441\u043A\u0430\u043D\u0435\u0440 \u043D\u0435 \u0441\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F, \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0435\u0441\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0430 \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F."
      },
      {
        q: "\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u043B\u0438 \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044E H?",
        a: "\u0414\u043B\u044F \u043A\u043E\u0434\u0430 \u0441 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u043E\u043C \u2014 \u0434\u0430, \u044D\u0442\u043E \u0440\u0430\u0437\u0443\u043C\u043D\u044B\u0439 \u043C\u0438\u043D\u0438\u043C\u0443\u043C. H \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0434\u043E 30% \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D\u043D\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u0438, Q \u2014 \u0434\u043E 25%."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u043B\u043E\u0433\u043E\u0442\u0438\u043F?",
        a: "\u0414\u0430, PNG \u0438\u043B\u0438 SVG \u0434\u043E 1 \u041C\u0411. \u0424\u0430\u0439\u043B \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0438 \u043D\u0438\u043A\u0443\u0434\u0430 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F."
      },
      {
        q: "\u0427\u0442\u043E \u0431\u0443\u0434\u0435\u0442, \u0435\u0441\u043B\u0438 \u043A\u043E\u0434 \u0441 \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u043E\u043C \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F?",
        a: "\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u043B\u043E\u0433\u043E\u0442\u0438\u043F, \u0443\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043F\u043E\u043B\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u043E\u0434\u0430 \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044E \u0434\u043E H. \u0415\u0441\u043B\u0438 \u043D\u0435 \u043F\u043E\u043C\u043E\u0433\u043B\u043E \u2014 \u0443\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u0443\u044E \u0444\u043E\u0440\u043C\u0443 \u043C\u043E\u0434\u0443\u043B\u0435\u0439: \u043E\u043D\u0430 \u0442\u043E\u0436\u0435 \u0441\u044A\u0435\u0434\u0430\u0435\u0442 \u043F\u043B\u043E\u0449\u0430\u0434\u044C."
      }
    ],
    cta: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0432 \u043A\u043E\u0434",
    ctaHref: "/"
  },
  {
    slug: "qr-kod-bitcoin",
    title: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F \u0431\u0438\u0442\u043A\u043E\u0438\u043D\u0430: \u0430\u0434\u0440\u0435\u0441, \u0441\u0443\u043C\u043C\u0430 \u0438 \u043C\u0435\u0442\u043A\u0430",
    description: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F \u043E\u043F\u043B\u0430\u0442\u044B \u0432 \u0431\u0438\u0442\u043A\u043E\u0438\u043D\u0435 \u043F\u043E \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0443 BIP-21: \u0430\u0434\u0440\u0435\u0441, \u0441\u0443\u043C\u043C\u0430, \u043C\u0435\u0442\u043A\u0430 \u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435. \u041A\u0430\u043A \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0441\u0443\u043C\u043C\u0443 \u0438 \u043F\u043E\u0447\u0435\u043C\u0443 \u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0432\u0430\u0436\u043D\u0435\u0435, \u0447\u0435\u043C \u043A\u0430\u0436\u0435\u0442\u0441\u044F.",
    h1: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F \u0431\u0438\u0442\u043A\u043E\u0438\u043D\u0430: \u0430\u0434\u0440\u0435\u0441, \u0441\u0443\u043C\u043C\u0430 \u0438 \u043C\u0435\u0442\u043A\u0430 \u043F\u043E BIP-21",
    lede: "\u041A\u043E\u0448\u0435\u043B\u0451\u043A \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0430\u0434\u0440\u0435\u0441 \u0438 \u0441\u0443\u043C\u043C\u0443 \u0441\u0430\u043C \u2014 \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A \u043D\u0435 \u043F\u0435\u0440\u0435\u043F\u0435\u0447\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u0430\u0434\u0440\u0435\u0441 \u0432\u0440\u0443\u0447\u043D\u0443\u044E \u0438 \u043D\u0435 \u043E\u0448\u0438\u0431\u0430\u0435\u0442\u0441\u044F \u0432 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0435 \u043D\u0443\u043B\u0435\u0439.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "\u0410\u0434\u0440\u0435\u0441, \u0441\u0443\u043C\u043C\u0430 0.015 BTC \u0438 \u043C\u0435\u0442\u043A\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F \u2014 \u043F\u043E \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0443 BIP-21"
    },
    sections: [
      {
        heading: "\u0427\u0442\u043E \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430",
        paragraphs: [
          "\u041F\u043B\u0430\u0442\u0451\u0436\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u0432 \u0431\u0438\u0442\u043A\u043E\u0438\u043D\u0435 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043E\u043C BIP-21: \u0441\u0445\u0435\u043C\u0430 bitcoin:, \u0430\u0434\u0440\u0435\u0441, \u0430 \u043F\u043E\u0441\u043B\u0435 \u0437\u043D\u0430\u043A\u0430 \u0432\u043E\u043F\u0440\u043E\u0441\u0430 \u2014 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B. amount \u0437\u0430\u0434\u0430\u0451\u0442 \u0441\u0443\u043C\u043C\u0443, label \u2014 \u0438\u043C\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F, message \u2014 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0443\u0432\u0438\u0434\u0438\u0442 \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A.",
          "\u0421\u0443\u043C\u043C\u0430 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 BTC \u0434\u0435\u0441\u044F\u0442\u0438\u0447\u043D\u043E\u0439 \u0434\u0440\u043E\u0431\u044C\u044E, \u0430 \u043D\u0435 \u0432 \u0441\u0430\u0442\u043E\u0448\u0438. \u042D\u0442\u043E \u0447\u0430\u0441\u0442\u0430\u044F \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u043F\u0443\u0442\u0430\u043D\u0438\u0446\u044B: \u043A\u043E\u0434, \u0441\u043E\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \xAB\u043D\u0430 \u0433\u043B\u0430\u0437\xBB, \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0441\u0443\u043C\u043C\u0443 \u0432 \u0441\u0442\u043E \u043C\u0438\u043B\u043B\u0438\u043E\u043D\u043E\u0432 \u0440\u0430\u0437 \u0431\u043E\u043B\u044C\u0448\u0435 \u0438\u043B\u0438 \u043C\u0435\u043D\u044C\u0448\u0435."
        ]
      },
      {
        heading: "\u0422\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0441\u0443\u043C\u043C\u044B",
        paragraphs: [
          "0.015 BTC \u0432 \u0434\u0432\u043E\u0438\u0447\u043D\u043E\u0439 \u043F\u043B\u0430\u0432\u0430\u044E\u0449\u0435\u0439 \u0442\u043E\u0447\u043A\u0435 \u043D\u0435 \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u0438\u043C\u043E \u0442\u043E\u0447\u043D\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043D\u0430\u0438\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442 \u0434\u0430\u0451\u0442 0.01499999. \u0412 Qrix \u0441\u0443\u043C\u043C\u0430 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0438\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 BigInt, \u0438 \u0432 \u043A\u043E\u0434 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0440\u043E\u0432\u043D\u043E \u0442\u043E, \u0447\u0442\u043E \u0432\u044B \u0432\u0432\u0435\u043B\u0438.",
          "\u0414\u043B\u044F \u043A\u0440\u0438\u043F\u0442\u044B \u044D\u0442\u043E \u043D\u0435 \u043F\u0435\u0434\u0430\u043D\u0442\u0438\u0437\u043C: \u0440\u0430\u0441\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0430 \u0441\u0430\u0442\u043E\u0448\u0438 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442, \u0447\u0442\u043E \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0443\u043C\u043C\u0443, \u0447\u0435\u043C \u0432\u044B \u0434\u043E\u0433\u043E\u0432\u0430\u0440\u0438\u0432\u0430\u043B\u0438\u0441\u044C, \u0438 \u043F\u043B\u0430\u0442\u0451\u0436 \u043F\u0440\u0438\u0434\u0451\u0442\u0441\u044F \u0441\u0432\u0435\u0440\u044F\u0442\u044C \u0432\u0440\u0443\u0447\u043D\u0443\u044E."
        ]
      },
      {
        heading: "\u0420\u0430\u0437\u043D\u044B\u0435 \u0441\u0435\u0442\u0438 \u2014 \u0440\u0430\u0437\u043D\u044B\u0435 \u0441\u0445\u0435\u043C\u044B",
        paragraphs: [
          "Bitcoin, Litecoin \u0438 Dogecoin \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 BIP-21. Ethereum \u2014 ERC-681, \u0433\u0434\u0435 \u0441\u0443\u043C\u043C\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0432 wei. Solana \u2014 Solana Pay, TON \u2014 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u0441\u0445\u0435\u043C\u0443 \u043D\u0430\u043D\u043E\u0442\u043E\u043D\u043E\u0432. \u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u043E\u0433\u043E \xAB\u043F\u0440\u043E\u0441\u0442\u043E \u0430\u0434\u0440\u0435\u0441 \u0438 \u0441\u0443\u043C\u043C\u0430\xBB \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442: \u0438\u043C\u0435\u043D\u043D\u043E \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043A\u043E\u0434\u044B \u0438\u0437 \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u0435\u043F\u044F\u0442 \u043E\u0434\u0438\u043D \u0448\u0430\u0431\u043B\u043E\u043D \u043D\u0430 \u0432\u0441\u0451, \u0447\u0430\u0441\u0442\u043E \u043D\u0435 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0441\u0443\u043C\u043C\u0443.",
          "Qrix \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0445\u0435\u043C\u0443 \u043F\u043E\u0434 \u043A\u0430\u0436\u0434\u0443\u044E \u0441\u0435\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0444\u043E\u0440\u043C\u0430\u0442 \u0430\u0434\u0440\u0435\u0441\u0430: base58, bech32, hex. \u0414\u043B\u044F \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0432\u0440\u043E\u0434\u0435 USDT \u0432 \u043A\u043E\u0434 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u0440\u0435\u0441 \u2014 \u0441\u0435\u0442\u044C \u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0441\u0430\u043C."
        ]
      },
      {
        heading: "\u0427\u0442\u043E QR \u043D\u0435 \u0440\u0435\u0448\u0430\u0435\u0442",
        paragraphs: [
          "\u041A\u043E\u0434 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0430\u0434\u0440\u0435\u0441 \u0438 \u0441\u0443\u043C\u043C\u0443 \u2014 \u0438 \u0432\u0441\u0451. \u041F\u0440\u0438\u0432\u0430\u0442\u043D\u044B\u0435 \u043A\u043B\u044E\u0447\u0438 \u0432 \u043D\u0435\u0433\u043E \u043D\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u044E\u0442, \u0438 \u043F\u043E\u0434\u0434\u0435\u043B\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u044C \u0447\u0435\u0440\u0435\u0437 QR \u043D\u0435\u043B\u044C\u0437\u044F. \u041D\u043E \u0438 \u0437\u0430\u0449\u0438\u0442\u043E\u0439 \u043E\u0442 \u043F\u043E\u0434\u043C\u0435\u043D\u044B \u0430\u0434\u0440\u0435\u0441\u0430 \u043E\u043D \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F: \u0437\u043B\u043E\u0443\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u0438\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u043E\u043B\u0443\u0447\u0438\u043B \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0432\u0430\u0448\u0435\u0439 \u0432\u0451\u0440\u0441\u0442\u043A\u0435, \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u0434\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043E\u0434 \u0446\u0435\u043B\u0438\u043A\u043E\u043C.",
          "\u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u0435\u0440\u0432\u044B\u0435 \u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B \u0430\u0434\u0440\u0435\u0441\u0430 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0441\u0432\u0435\u0440\u044F\u044E\u0442 \u0433\u043B\u0430\u0437\u0430\u043C\u0438, \u0430 \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u0441\u0443\u043C\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0430\u0434\u0440\u0435\u0441 \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0435. QR \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \u043E\u043F\u0435\u0447\u0430\u0442\u043A\u0438, \u043D\u043E \u043D\u0435 \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C."
        ]
      }
    ],
    faq: [
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0434 \u0431\u0435\u0437 \u0441\u0443\u043C\u043C\u044B?",
        a: "\u0414\u0430. \u0422\u043E\u0433\u0434\u0430 \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u0438\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u0440\u0435\u0441, \u0430 \u0441\u0443\u043C\u043C\u0443 \u043F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A \u0432\u0432\u0435\u0434\u0451\u0442 \u0441\u0430\u043C \u2014 \u044D\u0442\u043E \u0443\u0434\u043E\u0431\u043D\u043E \u0434\u043B\u044F \u0434\u043E\u043D\u0430\u0442\u043E\u0432 \u0438 \u0447\u0430\u0435\u0432\u044B\u0445."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0430\u0434\u0440\u0435\u0441, \u043D\u043E \u043D\u0435 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0441\u0443\u043C\u043C\u0443?",
        a: "\u0421\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E \u0441\u0445\u0435\u043C\u0430 \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u0441\u0435\u0442\u044C\u044E: \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, BIP-21 \u0434\u043B\u044F \u0441\u0435\u0442\u0438, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u0435\u0433\u043E \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442, \u0438\u043B\u0438 \u0441\u0443\u043C\u043C\u0430 \u0432 \u0441\u0430\u0442\u043E\u0448\u0438 \u0432\u043C\u0435\u0441\u0442\u043E BTC."
      },
      {
        q: "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E \u043B\u0438 \u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u0442\u0430\u043A\u043E\u0439 \u043A\u043E\u0434?",
        a: "\u0414\u0430. \u0412 \u043A\u043E\u0434\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0438 \u0441\u0443\u043C\u043C\u0430. \u041F\u0440\u0438\u0432\u0430\u0442\u043D\u044B\u0435 \u043A\u043B\u044E\u0447\u0438, seed-\u0444\u0440\u0430\u0437\u0430 \u0438 \u043F\u0430\u0440\u043E\u043B\u0438 \u0432 \u043D\u0435\u0433\u043E \u043D\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u044E\u0442 \u043D\u0438\u043A\u043E\u0433\u0434\u0430."
      },
      {
        q: "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043B\u0438 Lightning?",
        a: "\u041D\u0435\u0442. \u041C\u043E\u043B\u043D\u0438\u0435\u043D\u043E\u0441\u043D\u044B\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 BOLT11, \u044D\u0442\u043E \u0434\u0440\u0443\u0433\u0430\u044F \u0441\u0445\u0435\u043C\u0430, \u0438 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0431\u0438\u0442\u043A\u043E\u0438\u043D-\u043A\u043E\u0434 \u0435\u0451 \u043D\u0435 \u0437\u0430\u043C\u0435\u043D\u0438\u0442."
      }
    ],
    cta: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0434 \u0434\u043B\u044F \u0431\u0438\u0442\u043A\u043E\u0438\u043D\u0430",
    ctaHref: "/?type=crypto&coin=btc"
  },
  {
    slug: "qr-kod-svg",
    title: "QR-\u043A\u043E\u0434 \u0432 SVG: \u043E\u0434\u0438\u043D \u0432\u0435\u043A\u0442\u043E\u0440 \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438",
    description: "\u041F\u043E\u0447\u0435\u043C\u0443 \u0434\u043B\u044F \u043F\u043E\u043B\u0438\u0433\u0440\u0430\u0444\u0438\u0438 \u043D\u0443\u0436\u0435\u043D SVG, \u0430 \u043D\u0435 PNG: \u043E\u0434\u0438\u043D \u0432\u0435\u043A\u0442\u043E\u0440\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u043E \u0441\u043E\u0442\u043D\u0438 \u0441\u043B\u043E\u0451\u0432, \u0447\u0435\u0441\u0442\u043D\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F \u0432 \u043C\u0430\u0440\u043A\u0435\u0440\u0430\u0445 \u0438 \u043F\u043E\u0434\u043F\u0438\u0441\u044C \u043A\u043E\u043D\u0442\u0443\u0440\u0430\u043C\u0438. \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043A \u043F\u0435\u0447\u0430\u0442\u0438 QR-\u043A\u043E\u0434\u0430.",
    h1: "QR-\u043A\u043E\u0434 \u0432 SVG: \u043E\u0434\u0438\u043D \u0432\u0435\u043A\u0442\u043E\u0440 \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438 \u0438 \u043C\u0430\u043A\u0435\u0442\u043E\u0432",
    lede: "\u0412\u0435\u0441\u044C \u043A\u043E\u0434 \u2014 \u043E\u0434\u0438\u043D \u0432\u0435\u043A\u0442\u043E\u0440\u043D\u044B\u0439 \u043F\u0443\u0442\u044C. \u0412 Figma \u0438 Illustrator \u044D\u0442\u043E \u043E\u0434\u0438\u043D \u043E\u0431\u044A\u0435\u043A\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u043E \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0432\u044B\u0432\u0435\u0441\u043A\u0438 \u0431\u0435\u0437 \u043F\u043E\u0442\u0435\u0440\u0438 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430.",
    demo: {
      value: "https://example.com/poster",
      label: "\u0421\u0441\u044B\u043B\u043A\u0430 \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u043D\u043E\u0433\u043E \u043C\u0430\u043A\u0435\u0442\u0430 \u2014 \u043A\u043E\u0434 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0432\u0435\u043A\u0442\u043E\u0440\u043E\u043C \u0432 \u043B\u044E\u0431\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435"
    },
    sections: [
      {
        heading: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043D\u0435 PNG",
        paragraphs: [
          "PNG \u2014 \u044D\u0442\u043E \u0440\u0430\u0441\u0442\u0440: \u0441\u0435\u0442\u043A\u0430 \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u043C\u0435\u0440\u0430. \u041D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435 \u043E\u043D \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E, \u043D\u043E \u043F\u0440\u0438 \u0443\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u0438\u0438 \u0432 \u043C\u0430\u043A\u0435\u0442\u0435 \u0438\u043B\u0438 \u043F\u0435\u0447\u0430\u0442\u0438 \u043A\u0440\u0430\u044F \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u043C\u044B\u043B\u044F\u0442\u0441\u044F, \u0430 \u043C\u0435\u043B\u043A\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0441\u043B\u0438\u0432\u0430\u044E\u0442\u0441\u044F. \u0421\u043A\u0430\u043D\u0435\u0440\u0443 \u043D\u0443\u0436\u043D\u044B \u0447\u0451\u0442\u043A\u0438\u0435 \u0433\u0440\u0430\u043D\u0438\u0446\u044B, \u0430 \u043D\u0435 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435.",
          "\u0414\u043B\u044F \u0432\u0438\u0437\u0438\u0442\u043A\u0438 \u0438 \u043B\u0438\u0441\u0442\u043E\u0432\u043A\u0438 \u0447\u0430\u0441\u0442\u043E \u0445\u0432\u0430\u0442\u0430\u0435\u0442 PNG \u0432 1000 \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439. \u0414\u043B\u044F \u0431\u0430\u043D\u043D\u0435\u0440\u0430, \u0432\u044B\u0432\u0435\u0441\u043A\u0438 \u0438\u043B\u0438 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0438 \u043D\u0443\u0436\u0435\u043D \u0432\u0435\u043A\u0442\u043E\u0440 \u2014 \u0438\u043D\u0430\u0447\u0435 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0435 \u043F\u0440\u0438\u043C\u0435\u0442 \u0444\u0430\u0439\u043B \u0438\u043B\u0438 \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0435\u0442 \u043A\u0430\u0448\u0443."
        ]
      },
      {
        heading: "\u041E\u0434\u0438\u043D \u043F\u0443\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u043E \u0441\u043E\u0442\u043D\u0438 \u0441\u043B\u043E\u0451\u0432",
        paragraphs: [
          "\u0412 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0435 Qrix \u043C\u043E\u0434\u0443\u043B\u0438, \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u043C\u0430\u0440\u043A\u0435\u0440\u043E\u0432 \u0438 \u044F\u0434\u0440\u0430 \u0441\u043E\u0431\u0440\u0430\u043D\u044B \u0432 \u0435\u0434\u0438\u043D\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 path \u0441 \u043F\u0440\u0430\u0432\u0438\u043B\u043E\u043C \u0437\u0430\u043B\u0438\u0432\u043A\u0438 nonzero. \u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u043C\u0430\u0440\u043A\u0435\u0440\u043E\u0432 \u0438\u0434\u0443\u0442 \u043F\u0440\u043E\u0442\u0438\u0432 \u0447\u0430\u0441\u043E\u0432\u043E\u0439 \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u0438 \u0434\u0430\u044E\u0442 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F, \u0430 \u043D\u0435 \u0431\u0435\u043B\u044B\u0435 \u0437\u0430\u043F\u043B\u0430\u0442\u043A\u0438.",
          "\u041F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430: \u0432 Illustrator \u0438 Figma \u0442\u0430\u043A\u043E\u0439 \u0444\u0430\u0439\u043B \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0434\u043D\u0438\u043C \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C. \u0415\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u043A\u0440\u0430\u0441\u0438\u0442\u044C, \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u043D\u0430\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0442\u044C \u043D\u0430 \u043C\u0430\u043A\u0435\u0442, \u043D\u0435 \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u044F \u0441\u043E\u0442\u043D\u044E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043E\u0432."
        ]
      },
      {
        heading: "\u0422\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043A \u043F\u0435\u0447\u0430\u0442\u0438",
        paragraphs: [
          "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0439\u0442\u0435 \u043E\u0445\u0440\u0430\u043D\u043D\u0443\u044E \u0437\u043E\u043D\u0443 \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u043E\u0434\u0430 \u2014 \u043C\u0438\u043D\u0438\u043C\u0443\u043C \u0447\u0435\u0442\u044B\u0440\u0435 \u043C\u043E\u0434\u0443\u043B\u044F, \u0430 \u043B\u0443\u0447\u0448\u0435 \u0431\u043E\u043B\u044C\u0448\u0435. \u041D\u0435 \u043F\u0435\u0447\u0430\u0442\u0430\u0439\u0442\u0435 \u043D\u0430 \u0433\u043B\u044F\u043D\u0446\u0435, \u0444\u043E\u043B\u044C\u0433\u0435 \u0438 \u0442\u0451\u043C\u043D\u043E\u043C \u0444\u043E\u043D\u0435: \u0431\u043B\u0438\u043A\u0438 \u0438 \u043D\u0438\u0437\u043A\u0438\u0439 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0443\u0431\u0438\u0432\u0430\u044E\u0442 \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u043D\u0438\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043C \u043E\u0448\u0438\u0431\u043A\u0438 \u0432 \u0434\u0430\u043D\u043D\u044B\u0445.",
          "\u041C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u043D\u0430 \u0431\u0443\u043C\u0430\u0433\u0435 \u2014 \u043E\u043A\u043E\u043B\u043E 2 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432 \u043F\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u0435, \u0434\u043B\u044F \u0434\u043B\u0438\u043D\u043D\u044B\u0445 \u0441\u0441\u044B\u043B\u043E\u043A \u0431\u043E\u043B\u044C\u0448\u0435. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0439\u0442\u0435 \u043C\u0430\u043A\u0435\u0442 \u043D\u0430 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u0438\u043D\u0442\u0435\u0440\u0435 \u0438 \u0441\u043A\u0430\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F, \u0441 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043A\u043E\u0434 \u0431\u0443\u0434\u0443\u0442 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043B\u044E\u0434\u0438."
        ]
      },
      {
        heading: "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u0442\u043E\u0436\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432\u0435\u043A\u0442\u043E\u0440\u043E\u043C",
        paragraphs: [
          "\u0415\u0441\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u044C \u043F\u043E\u0434 \u043A\u043E\u0434\u043E\u043C, \u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u0448\u0440\u0438\u0444\u0442\u0430. \u0412 \u043C\u0430\u043A\u0435\u0442\u0435 \u043E\u043D \u043D\u0435 \u043F\u043E\u0434\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u043C \u0448\u0440\u0438\u0444\u0442\u043E\u043C \u0438 \u043D\u0435 \xAB\u043F\u043E\u0435\u0434\u0435\u0442\xBB \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u043C\u0430\u0448\u0438\u043D\u0435 \u2014 \u0430 \u0438\u043C\u0435\u043D\u043D\u043E \u044D\u0442\u043E \u043E\u0431\u044B\u0447\u043D\u043E \u0438 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u0441 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u043C\u0438 \u0441\u043B\u043E\u044F\u043C\u0438 \u0432 \u0447\u0443\u0436\u0438\u0445 \u0444\u0430\u0439\u043B\u0430\u0445.",
          "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u043B\u0435\u0436\u0438\u0442 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 \u043E\u0445\u0440\u0430\u043D\u043D\u043E\u0439 \u0437\u043E\u043D\u044B \u0441\u0438\u043C\u0432\u043E\u043B\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0443 \u043D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u043D\u0438\u0435."
        ]
      }
    ],
    faq: [
      {
        q: "\u0412 \u043A\u0430\u043A\u043E\u043C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0438 \u0442\u043E\u0433\u0434\u0430 PNG?",
        a: "\u0414\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438 \u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 1000 \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u043F\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0439\u0442\u0435 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0437\u043C\u0435\u0440: 300 dpi \u0434\u043B\u044F 5 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432 \u2014 \u044D\u0442\u043E \u043E\u043A\u043E\u043B\u043E 590 \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C CMYK?",
        a: "SVG \u0445\u0440\u0430\u043D\u0438\u0442 \u0446\u0432\u0435\u0442 \u0432 RGB. \u0414\u043B\u044F \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u043A\u043E\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u0432 \u043C\u0430\u043A\u0435\u0442\u0435 \u0438\u043B\u0438 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0435 PDF \u2014 \u043A\u043E\u043D\u0432\u0435\u0440\u0442\u0430\u0446\u0438\u044E \u043B\u0443\u0447\u0448\u0435 \u0434\u0435\u043B\u0430\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0442\u044C \u043D\u0430 \u043F\u0440\u043E\u0431\u043D\u043E\u043C \u043E\u0442\u0442\u0438\u0441\u043A\u0435."
      },
      {
        q: "\u041D\u0443\u0436\u0435\u043D \u043B\u0438 \u0432\u044B\u043B\u0435\u0442 \u043F\u043E\u0434 \u043E\u0431\u0440\u0435\u0437?",
        a: "\u0415\u0441\u043B\u0438 \u043A\u043E\u0434 \u0441\u0442\u043E\u0438\u0442 \u0431\u043B\u0438\u0437\u043A\u043E \u043A \u043A\u0440\u0430\u044E \u2014 \u0434\u0430, \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432\u044B\u043B\u0435\u0442 \u0432 \u043C\u0430\u043A\u0435\u0442\u0435. \u041D\u043E \u0441\u0430\u043C \u043A\u043E\u0434 \u043B\u0443\u0447\u0448\u0435 \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043F\u043E\u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442 \u043B\u0438\u043D\u0438\u0438 \u0440\u0435\u0437\u0430, \u0447\u0442\u043E\u0431\u044B \u0435\u0433\u043E \u043D\u0435 \u0441\u0440\u0435\u0437\u0430\u043B\u043E."
      },
      {
        q: "\u041F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u043B\u0438 SVG \u0434\u043B\u044F \u0432\u044B\u0448\u0438\u0432\u043A\u0438 \u0438\u043B\u0438 \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0438?",
        a: "\u0414\u043B\u044F \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0438 \u2014 \u043E\u0431\u044B\u0447\u043D\u043E \u0434\u0430, \u0435\u0441\u043B\u0438 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0447\u0451\u0442\u043A\u0438\u0435. \u0414\u043B\u044F \u0432\u044B\u0448\u0438\u0432\u043A\u0438 \u043D\u0443\u0436\u043D\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430: \u0442\u043E\u043D\u043A\u0438\u0435 \u043C\u043E\u0434\u0443\u043B\u0438 \u0442\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u0432 \u0441\u0442\u0435\u0436\u043A\u0435, \u0442\u0430\u043A \u0447\u0442\u043E \u043A\u043E\u0434 \u0441\u0442\u043E\u0438\u0442 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0438 \u0443\u043F\u0440\u043E\u0441\u0442\u0438\u0442\u044C \u0444\u043E\u0440\u043C\u0443."
      }
    ],
    cta: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043A\u043E\u0434 \u0432 SVG",
    ctaHref: "/"
  },
  {
    slug: "istoriya-qr-kodov",
    title: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F QR-\u043A\u043E\u0434\u0430: \u043E\u0442 \u0441\u043A\u043B\u0430\u0434\u0430 \u0430\u0432\u0442\u043E\u0437\u0430\u043F\u0447\u0430\u0441\u0442\u0435\u0439 \u0434\u043E \u043C\u0435\u043D\u044E \u0432 \u043A\u0430\u0444\u0435",
    description: "\u041A\u0430\u043A \u0432 1994 \u0433\u043E\u0434\u0443 \u0432 Denso Wave \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B\u0438 QR-\u043A\u043E\u0434: \u0437\u0430\u0447\u0435\u043C \u0430\u0432\u0442\u043E\u0437\u0430\u0432\u043E\u0434\u0430\u043C \u043F\u043E\u043D\u0430\u0434\u043E\u0431\u0438\u043B\u0441\u044F \u0434\u0432\u0443\u043C\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434, \u043F\u0440\u0438 \u0447\u0451\u043C \u0437\u0434\u0435\u0441\u044C \u0438\u0433\u0440\u0430 \u0433\u043E \u0438 \u043F\u043E\u0447\u0435\u043C\u0443 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0442\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0442\u0430\u043B \u043E\u0431\u0449\u0438\u043C.",
    h1: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F QR-\u043A\u043E\u0434\u0430: \u043E\u0442 \u0441\u043A\u043B\u0430\u0434\u0430 \u0430\u0432\u0442\u043E\u0437\u0430\u043F\u0447\u0430\u0441\u0442\u0435\u0439 \u0434\u043E \u043C\u0435\u043D\u044E \u0432 \u043A\u0430\u0444\u0435",
    lede: "QR-\u043A\u043E\u0434 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B\u0438 \u043D\u0435 \u0434\u043B\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u044B \u0438 \u043D\u0435 \u0434\u043B\u044F \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u0430. \u0415\u0433\u043E \u0441\u0434\u0435\u043B\u0430\u043B\u0438 \u043D\u0430 \u0437\u0430\u0432\u043E\u0434\u0435, \u0447\u0442\u043E\u0431\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0441\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043D\u0430 \u043A\u043E\u043D\u0432\u0435\u0439\u0435\u0440\u0435, \u2014 \u0430 \u0447\u0435\u0440\u0435\u0437 \u0442\u0440\u0438\u0434\u0446\u0430\u0442\u044C \u043B\u0435\u0442 \u043E\u043D \u043E\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043D\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u0430\u0445 \u0432 \u043A\u0430\u0444\u0435.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "\u0421\u0430\u043C\u0430\u044F \u043F\u0435\u0440\u0432\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0441\u0442\u043E\u0438\u043B\u043E \u0431\u044B \u0437\u0430\u0448\u0438\u0442\u044C \u0432 \u043A\u043E\u0434"
    },
    sections: [
      {
        heading: "\u0417\u0430\u0434\u0430\u0447\u0430, \u0438\u0437-\u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0432\u0441\u0451 \u043D\u0430\u0447\u0430\u043B\u043E\u0441\u044C",
        paragraphs: [
          "\u0412 \u043D\u0430\u0447\u0430\u043B\u0435 \u0434\u0435\u0432\u044F\u043D\u043E\u0441\u0442\u044B\u0445 \u043D\u0430 \u0437\u0430\u0432\u043E\u0434\u0430\u0445 Denso \u2014 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0445 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432 \u2014 \u0434\u0435\u0442\u0430\u043B\u0438 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0430\u043B\u0438 \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u043B\u0438\u043D\u0435\u0439\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u044B. \u0412 \u043E\u0434\u0438\u043D \u043A\u043E\u0434 \u0432\u043B\u0435\u0437\u0430\u043B\u043E \u043D\u0435\u043C\u043D\u043E\u0433\u043E: \u043D\u043E\u043C\u0435\u0440, \u0438\u043D\u043E\u0433\u0434\u0430 \u043F\u0430\u0440\u0442\u0438\u044F. \u041B\u043E\u0433\u0438\u0441\u0442\u0443 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u043B\u043E\u0441\u044C \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u043A\u043B\u0435\u0435\u043A \u043F\u043E\u0434\u0440\u044F\u0434, \u0430 \u043D\u0430 \u043A\u043E\u043D\u0432\u0435\u0439\u0435\u0440\u0435 \u043A\u0430\u0436\u0434\u0430\u044F \u043B\u0438\u0448\u043D\u044F\u044F \u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u0443\u043C\u043D\u043E\u0436\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0442\u044B\u0441\u044F\u0447\u0438 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u0432 \u0434\u0435\u043D\u044C.",
          "\u041D\u0443\u0436\u0435\u043D \u0431\u044B\u043B \u043A\u043E\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u043C\u0435\u0449\u0430\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0438 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u043F\u0440\u0438\u0447\u0451\u043C \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C: \u0440\u0430\u0431\u043E\u0447\u0438\u0439 \u0432\u0435\u0434\u0451\u0442 \u0441\u043A\u0430\u043D\u0435\u0440\u043E\u043C \u043F\u043E \u0434\u0435\u0442\u0430\u043B\u0438, \u0430 \u043D\u0435 \u0432\u044B\u0446\u0435\u043B\u0438\u0432\u0430\u0435\u0442 \u0440\u043E\u0432\u043D\u0443\u044E \u043F\u043E\u043B\u043E\u0441\u0443. \u041B\u0438\u043D\u0435\u0439\u043D\u044B\u0439 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434 \u044D\u0442\u043E\u0433\u043E \u043D\u0435 \u0443\u043C\u0435\u0435\u0442 \u2014 \u043E\u043D \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0448\u0438\u0440\u0438\u043D\u0443, \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u043E\u0439."
        ]
      },
      {
        heading: "\u041E\u0442 \u0438\u0433\u0440\u044B \u0432 \u0433\u043E \u043A \u0441\u0435\u0442\u043A\u0435 \u043C\u043E\u0434\u0443\u043B\u0435\u0439",
        paragraphs: [
          "\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u043C \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0431\u044B\u043B \u041C\u0430\u0441\u0430\u0445\u0438\u0440\u043E \u0425\u0430\u0440\u0430. \u041F\u043E \u0435\u0433\u043E \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0443, \u0438\u0434\u0435\u044E \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u0430\u043B\u0430 \u0434\u043E\u0441\u043A\u0430 \u0434\u043B\u044F \u0433\u043E: \u043F\u043E\u0437\u0438\u0446\u0438\u0438 \u043A\u0430\u043C\u043D\u0435\u0439 \u0432 \u0441\u0435\u0442\u043A\u0435 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0442\u0430\u043A \u0436\u0435 \u043F\u043B\u043E\u0442\u043D\u043E, \u043A\u0430\u043A \u0447\u0451\u0440\u043D\u044B\u0435 \u0438 \u0431\u0435\u043B\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438. \u0422\u0430\u043A \u043F\u043E\u044F\u0432\u0438\u043B\u0430\u0441\u044C \u0434\u0432\u0443\u043C\u0435\u0440\u043D\u0430\u044F \u043C\u0430\u0442\u0440\u0438\u0446\u0430 \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u0432\u043C\u0435\u0441\u0442\u043E \u0441\u0442\u0440\u043E\u043A\u0438 \u043F\u043E\u043B\u043E\u0441.",
          "\u0427\u0442\u043E\u0431\u044B \u043A\u043E\u0434 \u0447\u0438\u0442\u0430\u043B\u0441\u044F \u0432 \u043B\u044E\u0431\u043E\u043C \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0438, \u0432 \u0442\u0440\u0438 \u0443\u0433\u043B\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B\u0435 \u043C\u0435\u0442\u043A\u0438 \u043F\u043E\u0438\u0441\u043A\u0430 \u2014 \u0442\u0435 \u0441\u0430\u043C\u044B\u0435 \u0442\u0440\u0438 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u0430, \u043F\u043E \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u043A\u0430\u043C\u0435\u0440\u0430 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u043A\u043E\u0434 \u0438 \u043F\u043E\u043D\u0438\u043C\u0430\u0435\u0442 \u0435\u0433\u043E \u043F\u043E\u0432\u043E\u0440\u043E\u0442. \u0421\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0449\u0435\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u043E \u043D\u0438\u043C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043A\u043E\u0434 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u0431\u043E\u043A\u043E\u043C, \u0432\u0432\u0435\u0440\u0445 \u043D\u043E\u0433\u0430\u043C\u0438 \u0438\u043B\u0438 \u043D\u0430\u043A\u043B\u0435\u0438\u0442\u044C \u043A\u0440\u0438\u0432\u043E: \u0433\u043B\u0430\u0432\u043D\u043E\u0435, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0435 \u0442\u0440\u0438 \u043C\u0435\u0442\u043A\u0438 \u0431\u044B\u043B\u0438 \u0432\u0438\u0434\u043D\u044B.",
          "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 Quick Response \u2014 \xAB\u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043E\u0442\u043A\u043B\u0438\u043A\xBB \u2014 \u043E\u0442\u0440\u0430\u0436\u0430\u043B\u043E \u0433\u043B\u0430\u0432\u043D\u043E\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u0435: \u043A\u043E\u0434 \u0434\u043E\u043B\u0436\u0435\u043D \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u0442\u044C\u0441\u044F \u0437\u0430\u043C\u0435\u0442\u043D\u043E \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u0430. \u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0431\u043E\u0447\u0438\u0439 \u043E\u0431\u0440\u0430\u0437\u0435\u0446 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F \u0432 1994 \u0433\u043E\u0434\u0443."
        ]
      },
      {
        heading: "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043D\u0435 \u0441\u0442\u0430\u043B\u0438 \u0437\u0430\u043F\u0438\u0440\u0430\u0442\u044C",
        paragraphs: [
          "\u0412 1999 \u0433\u043E\u0434\u0443 \u043A\u043E\u0434 \u0432\u043E\u0448\u0451\u043B \u0432 \u044F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 JIS X 0510, \u0432 2000-\u043C \u2014 \u0432 \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u044B\u0439 ISO/IEC 18004. \u0412 \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0442 21\xD721 \u0434\u043E 177\xD7177 \u043C\u043E\u0434\u0443\u043B\u0435\u0439, \u0447\u0435\u0442\u044B\u0440\u0435 \u0443\u0440\u043E\u0432\u043D\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u0438 \u043E\u0448\u0438\u0431\u043E\u043A \u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0442\u0435\u043A\u0441\u0442\u0430, \u0446\u0438\u0444\u0440 \u0438 \u0431\u0430\u0439\u0442\u043E\u0432.",
          "\u041A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044F \u043E\u0448\u0438\u0431\u043E\u043A \u2014 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u043E\u0441\u0442\u0438. \u0412 \u043A\u043E\u0434 \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0437\u0430\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0438\u0437\u0431\u044B\u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C: \u043F\u0440\u0438 \u0443\u0440\u043E\u0432\u043D\u0435 H \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0442\u0435\u0440\u044F\u0442\u044C \u0434\u043E 30% \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u043B\u043E\u0433\u043E\u0442\u0438\u043F \u0432 \u0446\u0435\u043D\u0442\u0440\u0435, \u043F\u043E\u0442\u0451\u0440\u0442\u043E\u0441\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435 \u0438\u043B\u0438 \u0431\u043B\u0438\u043A \u043E\u0442 \u043B\u0430\u043C\u043F\u044B \u043E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0443\u0431\u0438\u0432\u0430\u044E\u0442 \u043A\u043E\u0434.",
          "\u041F\u0430\u0442\u0435\u043D\u0442 \u0443 Denso Wave \u0431\u044B\u043B, \u043D\u043E \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044F \u043D\u0435 \u0441\u0442\u0430\u043B\u0430 \u0432\u0437\u044B\u0441\u043A\u0438\u0432\u0430\u0442\u044C \u0440\u043E\u044F\u043B\u0442\u0438 \u0438 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043B\u0430 \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044E. \u0418\u043C\u0435\u043D\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0441\u0442\u044C \u0441\u0434\u0435\u043B\u0430\u043B\u0430 QR \u043E\u0431\u0449\u0438\u043C: \u043B\u044E\u0431\u043E\u0439 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043C\u043E\u0433 \u0434\u0435\u043B\u0430\u0442\u044C \u0441\u043A\u0430\u043D\u0435\u0440\u044B \u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u044B, \u043D\u0435 \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u044F \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F."
        ]
      },
      {
        heading: "\u041A\u0430\u043A \u043A\u043E\u0434 \u0432\u044B\u0448\u0435\u043B \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B \u0437\u0430\u0432\u043E\u0434\u0430",
        paragraphs: [
          "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 QR \u043F\u0440\u0438\u0436\u0438\u043B\u0441\u044F \u0432 \u042F\u043F\u043E\u043D\u0438\u0438: \u0435\u0433\u043E \u043F\u0435\u0447\u0430\u0442\u0430\u043B\u0438 \u043D\u0430 \u0432\u0438\u0437\u0438\u0442\u043A\u0430\u0445, \u0431\u0438\u043B\u0435\u0442\u0430\u0445 \u0438 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435, \u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u044B \u0441 \u043A\u0430\u043C\u0435\u0440\u043E\u0439 \u043D\u0430\u0443\u0447\u0438\u043B\u0438\u0441\u044C \u0435\u0433\u043E \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u0442\u044C \u0440\u0430\u043D\u044C\u0448\u0435, \u0447\u0435\u043C \u0433\u0434\u0435-\u043B\u0438\u0431\u043E \u0435\u0449\u0451. \u0412 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u043C \u043C\u0438\u0440\u0435 \u043A\u043E\u0434 \u0434\u043E\u043B\u0433\u043E \u043E\u0441\u0442\u0430\u0432\u0430\u043B\u0441\u044F \u044D\u043A\u0437\u043E\u0442\u0438\u043A\u043E\u0439 \u2014 \u043D\u0443\u0436\u0435\u043D \u0431\u044B\u043B \u0441\u043A\u0430\u043D\u0435\u0440, \u043F\u043E\u0442\u043E\u043C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.",
          "\u041F\u0435\u0440\u0435\u043B\u043E\u043C \u0441\u043B\u0443\u0447\u0438\u043B\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u0441\u043C\u0430\u0440\u0442\u0444\u043E\u043D\u043E\u0432 \u0441\u0442\u0430\u043B\u0438 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u0442\u044C \u043A\u043E\u0434 \u0441\u0430\u043C\u0438, \u0431\u0435\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F: \u0432 2017 \u0433\u043E\u0434\u0443 \u0441\u043A\u0430\u043D\u0435\u0440 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F \u043F\u0440\u044F\u043C\u043E \u0432 \u043A\u0430\u043C\u0435\u0440\u0435 iOS 11, \u0430 Android \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u043B \u0442\u043E \u0436\u0435 \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0432\u0438\u0441\u044B Google. \u041D\u0430\u043A\u043E\u043D\u0435\u0446, \u043F\u0430\u043D\u0434\u0435\u043C\u0438\u044F 2020 \u0433\u043E\u0434\u0430 \u0441\u0434\u0435\u043B\u0430\u043B\u0430 QR \u0431\u044B\u0442\u043E\u0432\u044B\u043C: \u043C\u0435\u043D\u044E, \u0432\u0445\u043E\u0434\u044B, \u043E\u043F\u043B\u0430\u0442\u0430, \u043F\u043E\u0441\u0430\u0434\u043E\u0447\u043D\u044B\u0435 \u0442\u0430\u043B\u043E\u043D\u044B.",
          "\u0421 \u0442\u0435\u0445 \u043F\u043E\u0440 \u043A\u043E\u0434 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u2014 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C \u0442\u043E, \u0447\u0442\u043E \u0432\u043E\u043A\u0440\u0443\u0433 \u043D\u0435\u0433\u043E. \u041F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043A\u043E\u0434\u044B \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u043E\u0439, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0447\u0430\u0442\u0438, \u0438 \u0430\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u0430 \u0441\u043A\u0430\u043D\u043E\u0432. \u0421\u0430\u043C\u0430 \u043C\u0430\u0442\u0440\u0438\u0446\u0430 \u043E\u0441\u0442\u0430\u043B\u0430\u0441\u044C \u0442\u043E\u0439 \u0436\u0435 \u0441\u0435\u0442\u043A\u043E\u0439, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B\u0438 \u0434\u043B\u044F \u0441\u043A\u043B\u0430\u0434\u0430."
        ]
      }
    ],
    faq: [
      {
        q: "\u041A\u0442\u043E \u0438 \u043A\u043E\u0433\u0434\u0430 \u0438\u0437\u043E\u0431\u0440\u0451\u043B QR-\u043A\u043E\u0434?",
        a: "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 Denso Wave \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E\u043C \u041C\u0430\u0441\u0430\u0445\u0438\u0440\u043E \u0425\u0430\u0440\u0430, 1994 \u0433\u043E\u0434. \u0417\u0430\u0434\u0430\u0447\u0430 \u0431\u044B\u043B\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439: \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0438 \u0442\u043E\u0447\u043D\u0435\u0435 \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043E \u0434\u0435\u0442\u0430\u043B\u044F\u0445 \u043D\u0430 \u0437\u0430\u0432\u043E\u0434\u0435."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043E\u043D \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F Quick Response?",
        a: "\u0411\u0443\u043A\u0432\u0430\u043B\u044C\u043D\u043E \xAB\u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043E\u0442\u043A\u043B\u0438\u043A\xBB: \u043A\u043E\u0434 \u0437\u0430\u0434\u0443\u043C\u044B\u0432\u0430\u043B\u0441\u044F \u043A\u0430\u043A \u0437\u0430\u043C\u0435\u043D\u0430 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u0443, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435 \u0438 \u0432\u043C\u0435\u0449\u0430\u0435\u0442 \u043C\u0435\u043D\u044C\u0448\u0435 \u0434\u0430\u043D\u043D\u044B\u0445."
      },
      {
        q: "QR-\u043A\u043E\u0434 \u2014 \u044D\u0442\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442?",
        a: "\u0414\u0430. \u0421\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u0430 \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0430 \u0432 ISO/IEC 18004, \u0430 Denso Wave \u043D\u0435 \u0432\u0437\u044B\u0441\u043A\u0438\u0432\u0430\u0435\u0442 \u0440\u043E\u044F\u043B\u0442\u0438 \u0437\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438."
      },
      {
        q: "\u041F\u0440\u0430\u0432\u0434\u0430, \u0447\u0442\u043E \u043A\u043E\u0434 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C, \u0434\u0430\u0436\u0435 \u0435\u0441\u043B\u0438 \u0447\u0430\u0441\u0442\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u0430?",
        a: "\u0414\u0430, \u0437\u0430 \u0441\u0447\u0451\u0442 \u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u0438 \u043E\u0448\u0438\u0431\u043E\u043A. \u041D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 H \u0442\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u0434\u043E 30% \u043F\u043B\u043E\u0449\u0430\u0434\u0438, \u0438 \u043A\u043E\u0434 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u2014 \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u0446\u0435\u043D\u0442\u0440 \u0447\u0430\u0441\u0442\u043E \u0441\u0442\u0430\u0432\u044F\u0442 \u043B\u043E\u0433\u043E\u0442\u0438\u043F."
      }
    ],
    cta: "\u0421\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u0439 QR-\u043A\u043E\u0434",
    ctaHref: "/"
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 QR: \u0432 \u0447\u0451\u043C \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0438 \u0447\u0442\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C",
    description: "\u0427\u0435\u043C \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 QR \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E: \u0447\u0442\u043E \u043B\u0435\u0436\u0438\u0442 \u0432\u043D\u0443\u0442\u0440\u0438, \u043C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0447\u0430\u0442\u0438, \u043E\u0442\u043A\u0443\u0434\u0430 \u0431\u0435\u0440\u0451\u0442\u0441\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438 \u043A\u043E\u0433\u0434\u0430 \u0433\u0438\u0431\u043A\u043E\u0441\u0442\u044C \u043E\u0431\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0434\u043E\u0440\u043E\u0436\u0435.",
    h1: "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 QR: \u0432 \u0447\u0451\u043C \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0438 \u0447\u0442\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C",
    lede: "\u0412 \u043E\u0434\u043D\u043E\u043C \u043A\u043E\u0434\u0435 \u043B\u0435\u0436\u0430\u0442 \u0441\u0430\u043C\u0438 \u0434\u0430\u043D\u043D\u044B\u0435, \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u2014 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441. \u041E\u0442 \u044D\u0442\u043E\u0433\u043E \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u0432\u0441\u0451: \u043C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0447\u0430\u0442\u0438, \u043D\u0443\u0436\u0435\u043D \u043B\u0438 \u0441\u0435\u0440\u0432\u0435\u0440 \u0438 \u0447\u0442\u043E \u0431\u0443\u0434\u0435\u0442, \u0435\u0441\u043B\u0438 \u0441\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u043A\u0440\u043E\u0435\u0442\u0441\u044F.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441: \u0437\u0430 \u043D\u0438\u043C \u043F\u0440\u044F\u0447\u0435\u0442\u0441\u044F \u0441\u0441\u044B\u043B\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C"
    },
    sections: [
      {
        heading: "\u0427\u0442\u043E \u043B\u0435\u0436\u0438\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430",
        paragraphs: [
          "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0445\u0440\u0430\u043D\u0438\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0446\u0435\u043B\u0438\u043A\u043E\u043C: \u0430\u0434\u0440\u0435\u0441 \u0441\u0430\u0439\u0442\u0430, \u0442\u0435\u043A\u0441\u0442, \u0441\u0442\u0440\u043E\u043A\u0443 Wi-Fi, \u043D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430. \u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0447\u0438\u0442\u0430\u0435\u0442 \u043C\u0430\u0442\u0440\u0438\u0446\u0443 \u0438 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0433\u043E\u0442\u043E\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u2014 \u043F\u043E\u0441\u0440\u0435\u0434\u043D\u0438\u043A\u043E\u0432 \u043D\u0435\u0442. \u0422\u0430\u043A\u043E\u0439 \u043A\u043E\u0434 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0435, \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u0432 PDF \u0438 \u0437\u0430\u0431\u044B\u0442\u044C: \u043E\u043D \u0431\u0443\u0434\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C, \u043F\u043E\u043A\u0430 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430.",
          "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0445\u0440\u0430\u043D\u0438\u0442 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432\u0438\u0434\u0430 qr-ix.com/d/abc123. \u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u044D\u0442\u043E\u0442 \u0430\u0434\u0440\u0435\u0441, \u0441\u0435\u0440\u0432\u0435\u0440 \u0441\u043C\u043E\u0442\u0440\u0438\u0442, \u0447\u0442\u043E \u0441\u0435\u0439\u0447\u0430\u0441 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043E \u0432 \u043A\u043E\u0434\u0435, \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0434\u0430\u043B\u044C\u0448\u0435 \u2014 \u043D\u0430 \u043D\u043E\u0432\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443. \u0421\u0430\u043C\u0430 \u043C\u0430\u0442\u0440\u0438\u0446\u0430 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F, \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043E\u0442\u0432\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430.",
          "\u041E\u0442\u0441\u044E\u0434\u0430 \u0433\u043B\u0430\u0432\u043D\u043E\u0435 \u0441\u043B\u0435\u0434\u0441\u0442\u0432\u0438\u0435: \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043D\u0435\u043B\u044C\u0437\u044F \xAB\u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u0442\u044C\xBB. \u0415\u0441\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0430 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430, \u043F\u0440\u0438\u0434\u0451\u0442\u0441\u044F \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0442\u0438\u0440\u0430\u0436. \u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E \u0440\u0430\u0437, \u043F\u043E\u043A\u0430 \u0436\u0438\u0432\u0430 \u0437\u0430\u043F\u0438\u0441\u044C \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435."
        ]
      },
      {
        heading: "\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0438 \u0447\u0435\u0433\u043E \u043D\u0435\u043B\u044C\u0437\u044F",
        paragraphs: [
          "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0434\u0430\u0451\u0442 \u0434\u0432\u0435 \u0432\u0435\u0449\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0443 \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043D\u0435\u0442: \u0441\u043C\u0435\u043D\u0443 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0447\u0430\u0442\u0438 \u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u0441\u043A\u0430\u043D\u043E\u0432. \u0412\u0438\u0434\u043D\u043E, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043B\u0438, \u0432 \u043A\u0430\u043A\u0438\u0435 \u0434\u043D\u0438, \u0438\u0437 \u043A\u0430\u043A\u0438\u0445 \u0441\u0442\u0440\u0430\u043D \u0438 \u0441 \u043A\u0430\u043A\u0438\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432. \u042D\u0442\u043E \u0436\u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0438\u043B\u0438 \u0434\u0432\u0430 \u0442\u0438\u0440\u0430\u0436\u0430, \u043D\u0435 \u043C\u0435\u043D\u044F\u044F \u043C\u0430\u043A\u0435\u0442.",
          "\u041D\u043E \u0433\u0438\u0431\u043A\u043E\u0441\u0442\u044C \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0441\u044B\u043B\u043A\u0438. \u0415\u0441\u043B\u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043D\u0435 \u0430\u0434\u0440\u0435\u0441, \u0430 \u0434\u0430\u043D\u043D\u044B\u0435 \u2014 Wi-Fi, \u043F\u043B\u0430\u0442\u0451\u0436\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430 \u0431\u0438\u0442\u043A\u043E\u0438\u043D\u0430, vCard, \u2014 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0431\u0435\u0441\u0441\u043C\u044B\u0441\u043B\u0435\u043D\u043D\u0430: \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0436\u0434\u0451\u0442 \u044D\u0442\u0438 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0434\u0435, \u0430 \u043D\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441 \u043D\u0438\u043C\u0438. \u0422\u0430\u043A\u043E\u0439 \u043A\u043E\u0434 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043F\u0440\u0438 \u043B\u044E\u0431\u043E\u043C \u0441\u0435\u0440\u0432\u0438\u0441\u0435.",
          "\u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0447\u0435\u0441\u0442\u043D\u043E\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u043F\u0440\u043E\u0441\u0442\u043E\u0435: \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0434\u0435\u043B\u0430\u044E\u0442 \u0442\u043E, \u0447\u0442\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043A\u0430\u043A \u0441\u0441\u044B\u043B\u043A\u0443. \u0412\u0441\u0451 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u2014 \u0441\u0442\u0430\u0442\u0438\u043A\u0430, \u0438 \u044D\u0442\u043E \u043D\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0435, \u0430 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u043E \u0444\u043E\u0440\u043C\u0430\u0442\u0430."
        ]
      },
      {
        heading: "\u0427\u0435\u043C \u043F\u043B\u0430\u0442\u044F\u0442 \u0437\u0430 \u0433\u0438\u0431\u043A\u043E\u0441\u0442\u044C",
        paragraphs: [
          "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u041F\u043E\u043A\u0430 \u0441\u0435\u0440\u0432\u0438\u0441 \u0436\u0438\u0432, \u0441\u0441\u044B\u043B\u043A\u0430 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043A\u043E\u043F\u0438\u0442\u0441\u044F. \u0415\u0441\u043B\u0438 \u0441\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u043A\u0440\u044B\u043B\u0441\u044F, \u0432\u0441\u0435 \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u043D\u043D\u044B\u0435 \u043A\u043E\u0434\u044B \u0432 \u0442\u0438\u0440\u0430\u0436\u0435 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u044E\u0442 \u0432\u0435\u0441\u0442\u0438 \u043A\u0443\u0434\u0430-\u043B\u0438\u0431\u043E \u2014 \u043C\u0430\u0442\u0440\u0438\u0446\u0430 \u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F, \u0430 \u043E\u0442\u0432\u0435\u0442\u0430 \u043F\u043E \u043D\u0435\u0439 \u043D\u0435\u0442. \u042D\u0442\u043E \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u0440\u0438\u0441\u043A, \u0438 \u0435\u0433\u043E \u0441\u0442\u043E\u0438\u0442 \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0432 \u0433\u043E\u043B\u043E\u0432\u0435, \u0432\u044B\u0431\u0438\u0440\u0430\u044F \u0441\u0435\u0440\u0432\u0438\u0441 \u0434\u043B\u044F \u043C\u043D\u043E\u0433\u043E\u043B\u0435\u0442\u043D\u0435\u0439 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0438.",
          "\u0415\u0441\u0442\u044C \u0438 \u0446\u0435\u043D\u0430 \u0432 \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0441\u0442\u0438: \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0432\u043E\u043E\u0431\u0449\u0435 \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0432 \u0441\u0435\u0442\u044C, \u0430 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0437\u043D\u0430\u0435\u0442, \u0447\u0442\u043E \u0435\u0433\u043E \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043B\u0438. \u0425\u043E\u0440\u043E\u0448\u0438\u0439 \u0441\u0435\u0440\u0432\u0438\u0441 \u043D\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u043B\u0438\u0448\u043D\u0435\u0433\u043E \u2014 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u043E \u0445\u0435\u0448\u0443 IP \u0438 \u0434\u043D\u044F, \u043D\u0435 \u0445\u0440\u0430\u043D\u0438\u0442 \u0441\u044B\u0440\u044B\u0435 \u0430\u0434\u0440\u0435\u0441\u0430 \u0438 \u043D\u0435 \u0441\u0442\u0430\u0432\u0438\u0442 cookie. \u041D\u043E \u0444\u0430\u043A\u0442 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0432\u0435\u0440.",
          "\u0418 \u0442\u0440\u0435\u0442\u044C\u044F \u0446\u0435\u043D\u0430 \u2014 \u043E\u0444\u043B\u0430\u0439\u043D. \u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0430\u043C\u043E\u043B\u0451\u0442\u0435, \u0432 \u0448\u0430\u0445\u0442\u0435 \u0438 \u0432 \u043F\u043E\u0434\u0432\u0430\u043B\u0435: \u0434\u0430\u043D\u043D\u044B\u0435 \u0443\u0436\u0435 \u0432 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0435. \u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0431\u0435\u0437 \u0441\u0435\u0442\u0438 \u043E\u0442\u043A\u0440\u043E\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u043D\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442."
        ]
      },
      {
        heading: "\u041A\u0430\u043A \u0432\u044B\u0431\u0440\u0430\u0442\u044C",
        paragraphs: [
          "\u0411\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439, \u0435\u0441\u043B\u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F: \u0430\u0434\u0440\u0435\u0441 \u0441\u0430\u0439\u0442\u0430, Wi-Fi \u0434\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439, \u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u043D\u0430 \u0432\u0438\u0437\u0438\u0442\u043A\u0435, \u043D\u043E\u043C\u0435\u0440 \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435, \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F. \u042D\u0442\u043E \u0434\u0435\u0448\u0435\u0432\u043B\u0435, \u043D\u0430\u0434\u0451\u0436\u043D\u0435\u0435 \u0438 \u043D\u0435 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043D\u0438 \u043E\u0442 \u0447\u044C\u0435\u0433\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0430.",
          "\u0411\u0435\u0440\u0438\u0442\u0435 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439, \u0435\u0441\u043B\u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C\u0441\u044F, \u043D\u0443\u0436\u043D\u0430 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438\u043B\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0434\u043E\u0432 \u0441 \u043E\u0434\u043D\u0438\u043C \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435\u043C: \u043C\u0435\u043D\u044E \u0432 \u043A\u0430\u0444\u0435, \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044F \u0432 \u043B\u0438\u0441\u0442\u043E\u0432\u043A\u0435, \u043F\u0440\u043E\u043C\u043E \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435, \u0441\u0441\u044B\u043B\u043A\u0430 \u0432 \u043F\u043E\u0441\u0442\u0435, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u043D\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0437\u0436\u0435.",
          "\u041A\u043E\u043C\u043F\u0440\u043E\u043C\u0438\u0441\u0441 \u0442\u043E\u0436\u0435 \u0431\u044B\u0432\u0430\u0435\u0442: \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0432\u0430\u0448\u0443 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441 \u0440\u0435\u0434\u0438\u0440\u0435\u043A\u0442\u043E\u043C. \u0422\u043E\u0433\u0434\u0430 \u0432\u044B \u0441\u0430\u043C\u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0435 \u0441\u0440\u043E\u043A\u043E\u043C \u0436\u0438\u0437\u043D\u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u2014 \u0440\u043E\u0432\u043D\u043E \u0434\u043E \u0442\u0435\u0445 \u043F\u043E\u0440, \u043F\u043E\u043A\u0430 \u0436\u0438\u0432\u0451\u0442 \u0432\u0430\u0448 \u0434\u043E\u043C\u0435\u043D."
        ]
      }
    ],
    faq: [
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u0440\u0435\u0432\u0440\u0430\u0442\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0432 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439?",
        a: "\u041D\u0435\u0442. \u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0436\u0435 \u0432\u043F\u0435\u0447\u0430\u0442\u0430\u043D\u044B \u0432 \u043C\u0430\u0442\u0440\u0438\u0446\u0443, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u0442\u0430\u0440\u044B\u0439 \u043A\u043E\u0434 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442 \u0432\u0435\u0441\u0442\u0438 \u0442\u0443\u0434\u0430 \u0436\u0435. \u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u043E\u0432\u044B\u0439 \u043A\u043E\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u044B \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0435\u0442\u0435 \u0437\u0430\u043D\u043E\u0432\u043E."
      },
      {
        q: "\u0427\u0442\u043E \u0431\u0443\u0434\u0435\u0442 \u0441 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043A\u043E\u0434\u043E\u043C, \u0435\u0441\u043B\u0438 \u0441\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u043A\u0440\u043E\u0435\u0442\u0441\u044F?",
        a: "\u041A\u043E\u0434 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C: \u043C\u0430\u0442\u0440\u0438\u0446\u0430 \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0434\u043E\u043C\u0435\u043D \u0441\u0435\u0440\u0432\u0438\u0441\u0430, \u0438 \u0431\u0435\u0437 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0434\u043B\u044F \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0438 \u043D\u0430 \u0433\u043E\u0434\u044B \u0441\u0442\u043E\u0438\u0442 \u0432\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u0441\u0435\u0440\u0432\u0438\u0441, \u043A\u043E\u0442\u043E\u0440\u043E\u043C\u0443 \u0434\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0435, \u0438\u043B\u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0440\u0435\u0434\u0438\u0440\u0435\u043A\u0442 \u043D\u0430 \u0441\u0432\u043E\u0451\u043C \u0434\u043E\u043C\u0435\u043D\u0435."
      },
      {
        q: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0441\u043A\u0430\u043D\u044B \u0431\u0435\u0437 cookie?",
        a: "\u0414\u0430. \u0414\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0442\u044C \u0444\u0430\u043A\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430: \u0434\u0435\u043D\u044C, \u0441\u0442\u0440\u0430\u043D\u0443 \u0438 \u0442\u0438\u043F \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0412 Qrix \u043D\u0435 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0441\u044B\u0440\u044B\u0435 IP \u0438 \u043D\u0435 \u0441\u0442\u0430\u0432\u044F\u0442\u0441\u044F cookie \u2014 \u0434\u043B\u044F \u0441\u0447\u0451\u0442\u0447\u0438\u043A\u0430 \u044D\u0442\u043E\u0433\u043E \u043D\u0435 \u043D\u0443\u0436\u043D\u043E."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 Wi-Fi \u0438 \u043A\u0440\u0438\u043F\u0442\u043E\u0432\u0430\u043B\u044E\u0442\u0443 \u043D\u0435\u043B\u044C\u0437\u044F \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u043C\u0438?",
        a: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0436\u0434\u0451\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0441\u0430\u043C\u043E\u043C \u043A\u043E\u0434\u0435: \u0441\u0442\u0440\u043E\u043A\u0443 WIFI: \u0441 \u043F\u0430\u0440\u043E\u043B\u0435\u043C \u0438\u043B\u0438 \u043F\u043B\u0430\u0442\u0451\u0436\u043D\u044B\u0439 URI. \u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442 \u043A \u0441\u0435\u0442\u0438 \u0438 \u043D\u0435 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u0438\u0442 \u0430\u0434\u0440\u0435\u0441 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0430."
      }
    ],
    cta: "\u0421\u043E\u0431\u0440\u0430\u0442\u044C QR-\u043A\u043E\u0434",
    ctaHref: "/"
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "\u0414\u043B\u044F \u0447\u0435\u0433\u043E \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u044B QR-\u043A\u043E\u0434\u044B: 20 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0435\u0432",
    description: "QR-\u043A\u043E\u0434 \u2014 \u044D\u0442\u043E \u043D\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0430\u0439\u0442. Wi-Fi \u0434\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439, \u0432\u0438\u0437\u0438\u0442\u043A\u0430, \u043C\u0435\u043D\u044E, \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u044F, \u043C\u0443\u0437\u0435\u0439\u043D\u044B\u0435 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u0438 \u0438 \u0435\u0449\u0451 \u0434\u0435\u0441\u044F\u0442\u043E\u043A \u0437\u0430\u0434\u0430\u0447, \u0433\u0434\u0435 \u043E\u043D \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0442 \u0432\u0440\u0435\u043C\u044F \u0438 \u043D\u0435\u0440\u0432\u044B.",
    h1: "\u0414\u043B\u044F \u0447\u0435\u0433\u043E \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u044B QR-\u043A\u043E\u0434\u044B: 20 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0435\u0432",
    lede: "\u0427\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043E QR \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0441\u0430\u0439\u0442. \u041D\u043E \u0444\u043E\u0440\u043C\u0430\u0442 \u0443\u043C\u0435\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435: \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A \u0441\u0435\u0442\u0438, \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442, \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E, \u043E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u044D\u043A\u0441\u043F\u043E\u043D\u0430\u0442\u0430.",
    demo: {
      value: "20 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0435\u0432: \u043C\u0435\u043D\u044E, Wi-Fi, \u0432\u0438\u0437\u0438\u0442\u043A\u0430, \u0431\u0438\u043B\u0435\u0442, \u0441\u043A\u043B\u0430\u0434",
      label: "\u0422\u0435\u043A\u0441\u0442 \u0432 \u0447\u0438\u0441\u0442\u043E\u043C \u0432\u0438\u0434\u0435: \u043A\u043E\u0434 \u043C\u043E\u0436\u0435\u0442 \u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438 \u043F\u0440\u043E\u0441\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
    },
    sections: [
      {
        heading: "\u0414\u043E\u043C \u0438 \u0431\u044B\u0442",
        paragraphs: [
          "Wi-Fi \u0434\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439 \u043D\u0430 \u0445\u043E\u043B\u043E\u0434\u0438\u043B\u044C\u043D\u0438\u043A\u0435 \u2014 \u0441\u0430\u043C\u044B\u0439 \u043F\u043E\u043D\u044F\u0442\u043D\u044B\u0439 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439: \u043F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u0434\u0438\u043A\u0442\u0443\u044E\u0442 \u043F\u043E \u0431\u0443\u043A\u0432\u0430\u043C, \u0433\u043E\u0441\u0442\u044C \u043D\u0430\u0432\u043E\u0434\u0438\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F. \u0422\u0430\u043C \u0436\u0435 \u2014 \u0432\u0438\u0437\u0438\u0442\u043A\u0430 \u0432 \u0432\u0438\u0434\u0435 vCard: \u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0432 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043E\u0434\u043D\u0438\u043C \u043A\u0430\u0441\u0430\u043D\u0438\u0435\u043C, \u0431\u0435\u0437 \u043D\u0430\u0431\u043E\u0440\u0430 \u0446\u0438\u0444\u0440.",
          "\u0414\u043E\u043C\u0430\u0448\u043D\u044F\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430: \u043A\u043E\u0434 \u043D\u0430 \u0441\u0442\u0438\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u043C\u0430\u0448\u0438\u043D\u0435 \u0438\u043B\u0438 \u043A\u043E\u0444\u0435\u043C\u0430\u0448\u0438\u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E \u0438\u043B\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441 \u0440\u0430\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0430\u043C\u0438. \u041F\u043E\u043B\u043A\u0430 \u0441 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430\u043C\u0438, \u043A\u043E\u0440\u043E\u0431\u043A\u0430 \u0441 \u0451\u043B\u043E\u0447\u043D\u044B\u043C\u0438 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u0430\u043C\u0438, \u044F\u0449\u0438\u043A \u0441 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u043C\u0438 \u2014 \u043A\u043E\u0434-\u043C\u0435\u0442\u043A\u0430 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043F\u043E\u043D\u044F\u0442\u044C, \u0447\u0442\u043E \u0432\u043D\u0443\u0442\u0440\u0438, \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044F.",
          "\u041A\u043E\u043C\u043D\u0430\u0442\u043D\u044B\u0435 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u044F: \u043E\u0434\u0438\u043D \u043A\u043E\u0434 \u043D\u0430 \u0433\u043E\u0440\u0448\u043E\u043A, \u0430 \u0432 \u043D\u0451\u043C \u2014 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0447\u0430\u0441\u0442\u043E\u0442\u0430 \u043F\u043E\u043B\u0438\u0432\u0430 \u0438 \u0434\u0430\u0442\u0430 \u043F\u0435\u0440\u0435\u0441\u0430\u0434\u043A\u0438. \u0427\u0435\u043C\u043E\u0434\u0430\u043D \u0441 \u043A\u043E\u0434\u043E\u043C \u043D\u0430 \u0440\u0443\u0447\u043A\u0435: \u0435\u0441\u043B\u0438 \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442\u0441\u044F, \u043D\u0430\u0448\u0435\u0434\u0448\u0435\u043C\u0443 \u0431\u0443\u0434\u0435\u0442 \u043A\u0443\u0434\u0430 \u043D\u0430\u043F\u0438\u0441\u0430\u0442\u044C, \u0438 \u043D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u043D\u0435 \u043F\u0440\u0438\u0434\u0451\u0442\u0441\u044F \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u043E."
        ]
      },
      {
        heading: "\u0411\u0438\u0437\u043D\u0435\u0441 \u0438 \u0442\u043E\u0440\u0433\u043E\u0432\u043B\u044F",
        paragraphs: [
          "\u041C\u0435\u043D\u044E, \u043E\u043F\u043B\u0430\u0442\u0430, \u043E\u0442\u0437\u044B\u0432\u044B \u0438 \u043B\u043E\u044F\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u2014 \u0431\u0430\u0437\u043E\u0432\u044B\u0439 \u043D\u0430\u0431\u043E\u0440 \u043A\u0430\u0444\u0435 \u0438 \u0441\u0430\u043B\u043E\u043D\u043E\u0432. \u041A\u043E\u0434 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435 \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0442\u043E\u043F\u043A\u0443 \u043B\u0430\u043C\u0438\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043C\u0435\u043D\u044E, \u043A\u043E\u0434 \u0443 \u043A\u0430\u0441\u0441\u044B \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441 \u043E\u0442\u0437\u044B\u0432\u043E\u043C, \u043A\u043E\u0434 \u043D\u0430 \u0432\u0438\u0442\u0440\u0438\u043D\u0435 \u2014 \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0442\u043E\u0432\u0430\u0440\u0430 \u0441 \u0440\u0430\u0437\u043C\u0435\u0440\u0430\u043C\u0438 \u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0435\u043C.",
          "\u041F\u0440\u043E\u043C\u043E \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435: \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0435\u0442 \u043A\u043E\u0434 \u0441 \u043A\u043E\u0440\u043E\u0431\u043A\u0438 \u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u043D\u0430 \u0430\u043A\u0446\u0438\u044E. \u0417\u0434\u0435\u0441\u044C \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0432\u0430\u0436\u043D\u0430 \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0430\u0442\u0438\u043A\u043E\u0439 \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u043E\u0439 \u2014 \u0435\u0441\u043B\u0438 \u0430\u043A\u0446\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F, \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435 \u044D\u0442\u043E\u0433\u043E \u043D\u0435 \u0443\u0437\u043D\u0430\u0435\u0442.",
          "\u0421\u043E\u0431\u044B\u0442\u0438\u044F: \u0431\u0435\u0439\u0434\u0436 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430, \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u0438, \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0432\u044F\u0437\u044C \u0441 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0442\u043E\u0440\u043E\u043C, QR \u043D\u0430 \u0441\u043B\u0430\u0439\u0434\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0438, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u043D\u0430\u0431\u0435\u0440\u0451\u0442 \u0440\u0443\u043A\u0430\u043C\u0438."
        ]
      },
      {
        heading: "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E \u0438 \u0441\u043A\u043B\u0430\u0434",
        paragraphs: [
          "\u0423\u0447\u0451\u0442: \u043A\u043E\u0434 \u043D\u0430 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0438, \u0441\u0442\u0435\u043B\u043B\u0430\u0436\u0435 \u0438\u043B\u0438 \u044F\u0449\u0438\u043A\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u2014 \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440, \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u043C\u0443, \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0440\u0435\u043C\u043E\u043D\u0442\u043E\u0432. \u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0432\u043D\u0435 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430, \u043A\u043E\u0433\u0434\u0430 \u043D\u0435\u0442 \u0441\u043C\u044B\u0441\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u043D\u043E\u0443\u0442\u0431\u0443\u043A.",
          "\u0427\u0435\u043A-\u043B\u0438\u0441\u0442\u044B \u0438 \u043E\u0431\u0445\u043E\u0434\u044B: \u043A\u043E\u0434 \u043D\u0430 \u0449\u0438\u0442\u043A\u0435 \u0438\u043B\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0444\u043E\u0440\u043C\u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438, \u0438 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u043E\u0442\u043C\u0435\u0447\u0430\u0435\u0442 \u043F\u0443\u043D\u043A\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0435. \u042D\u0442\u043E \u043F\u0440\u043E\u0449\u0435, \u0447\u0435\u043C \u0431\u0443\u043C\u0430\u0436\u043D\u044B\u0439 \u043B\u0438\u0441\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0442\u0435\u0440\u044F\u0435\u0442\u0441\u044F.",
          "\u041B\u043E\u0433\u0438\u0441\u0442\u0438\u043A\u0430: \u0441\u0442\u0440\u043E\u043A\u0438 \u0432 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u043E\u0439, \u0430\u0434\u0440\u0435\u0441\u0430, \u043D\u043E\u043C\u0435\u0440\u0430 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440\u043E\u0432. \u0414\u043B\u044F \u0441\u043A\u043B\u0430\u0434\u0430 \u0447\u0430\u0449\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u044B \u0438 DataMatrix, \u043D\u043E QR \u0443\u0434\u043E\u0431\u0435\u043D \u0442\u0430\u043C, \u0433\u0434\u0435 \u043D\u0443\u0436\u043D\u043E \u043C\u043D\u043E\u0433\u043E \u0434\u0430\u043D\u043D\u044B\u0445 \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442 \u0434\u043B\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430."
        ]
      },
      {
        heading: "\u0413\u043E\u0440\u043E\u0434, \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u0430 \u0438 \u0443\u0447\u0451\u0431\u0430",
        paragraphs: [
          "\u041C\u0443\u0437\u0435\u0439\u043D\u044B\u0435 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u0438: \u043A\u043E\u0434 \u0440\u044F\u0434\u043E\u043C \u0441 \u044D\u043A\u0441\u043F\u043E\u043D\u0430\u0442\u043E\u043C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0430\u0443\u0434\u0438\u043E\u0433\u0438\u0434 \u0438\u043B\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441 \u0438\u0441\u0442\u043E\u0440\u0438\u0435\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430, \u043F\u0440\u0438\u0447\u0451\u043C \u043D\u0430 \u0440\u0430\u0437\u043D\u044B\u0445 \u044F\u0437\u044B\u043A\u0430\u0445. \u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0435 \u0443\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438, \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438, \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u0438 \u2014 \u0442\u043E\u0442 \u0436\u0435 \u043F\u0440\u0438\u0451\u043C.",
          "\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435: \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0432 \u0443\u0447\u0435\u0431\u043D\u0438\u043A\u0435 \u0438\u043B\u0438 \u043D\u0430 \u0440\u0430\u0441\u043F\u0435\u0447\u0430\u0442\u043A\u0435, QR \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u0434\u043B\u0438\u043D\u043D\u043E\u0433\u043E \u0430\u0434\u0440\u0435\u0441\u0430, \u043A\u043E\u0434\u044B \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u0444\u043E\u0440\u043C\u0443\u043B\u044F\u0440\u0430.",
          "\u0413\u0434\u0435 \u043A\u043E\u0434 \u0442\u043E\u0447\u043D\u043E \u043D\u0435 \u043D\u0443\u0436\u0435\u043D: \u043D\u0430 \u0431\u044B\u0441\u0442\u0440\u043E\u043C \u0445\u043E\u0434\u0443, \u0432 \u0442\u0435\u043C\u043D\u043E\u0442\u0435, \u043D\u0430 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0439 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435 \u0441 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F. \u0415\u0441\u043B\u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0443 \u043F\u0440\u043E\u0449\u0435 \u0432\u0432\u0435\u0441\u0442\u0438 \u0430\u0434\u0440\u0435\u0441, \u0447\u0435\u043C \u0446\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043A\u0430\u043C\u0435\u0440\u043E\u0439, \u2014 \u043A\u043E\u0434 \u043D\u0435 \u043F\u043E\u043C\u043E\u0436\u0435\u0442."
        ]
      }
    ],
    faq: [
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043E\u0434\u043D\u0438\u043C \u043A\u043E\u0434\u043E\u043C \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u0434\u0430\u0447?",
        a: "\u041E\u0434\u0438\u043D \u043A\u043E\u0434 \u043D\u0435\u0441\u0451\u0442 \u043E\u0434\u043D\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435. \u0415\u0441\u043B\u0438 \u0437\u0430\u0434\u0430\u0447 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E, \u043A\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443-\u0445\u0430\u0431 \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u0430\u043C\u0438 \u2014 \u043D\u043E \u0442\u043E\u0433\u0434\u0430 \u043D\u0443\u0436\u0435\u043D \u0441\u0435\u0440\u0432\u0435\u0440 \u0438, \u0441\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430."
      },
      {
        q: "\u041D\u0443\u0436\u0435\u043D \u043B\u0438 QR \u0432 \u043C\u0435\u043D\u044E, \u0435\u0441\u043B\u0438 \u0435\u0441\u0442\u044C \u043E\u0444\u0438\u0446\u0438\u0430\u043D\u0442?",
        a: "\u042D\u0442\u043E \u0432\u043E\u043F\u0440\u043E\u0441 \u0443\u0434\u043E\u0431\u0441\u0442\u0432\u0430, \u0430 \u043D\u0435 \u0438\u0434\u0435\u043E\u043B\u043E\u0433\u0438\u0438. \u041A\u043E\u0434 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442, \u043A\u043E\u0433\u0434\u0430 \u0433\u043E\u0441\u0442\u0435\u0439 \u043C\u043D\u043E\u0433\u043E, \u043A\u043E\u0433\u0434\u0430 \u043C\u0435\u043D\u044E \u0447\u0430\u0441\u0442\u043E \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438\u043B\u0438 \u043A\u043E\u0433\u0434\u0430 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0444\u043E\u0442\u043E \u0438 \u0441\u043E\u0441\u0442\u0430\u0432. \u0415\u0441\u043B\u0438 \u043E\u0444\u0438\u0446\u0438\u0430\u043D\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u2014 \u043F\u0443\u0441\u0442\u044C \u0431\u0443\u0434\u0435\u0442 \u043E\u0444\u0438\u0446\u0438\u0430\u043D\u0442."
      },
      {
        q: "\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043B\u0438 \u0442\u0430\u043A\u043E\u0439 \u043A\u043E\u0434 \u0431\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430?",
        a: "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u2014 \u0434\u0430: \u0434\u0430\u043D\u043D\u044B\u0435 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438, \u0441\u0435\u0442\u044C \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043D\u0435 \u043D\u0443\u0436\u043D\u0430. \u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0442\u043A\u0440\u043E\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u0441\u0432\u044F\u0437\u0438."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u043A\u043E\u0434\u0435 \u0441\u0443\u043C\u043C\u0443 \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C?",
        a: "\u0422\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438 \u043C\u043E\u0436\u043D\u043E, \u043D\u043E \u0441\u043C\u044B\u0441\u043B\u0430 \u043C\u0430\u043B\u043E: \u043B\u044E\u0431\u043E\u0439, \u043A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u043A\u043E\u0434, \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u044D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435. \u041F\u0430\u0440\u043E\u043B\u0438 \u0438 \u0441\u0443\u043C\u043C\u044B \u043B\u0443\u0447\u0448\u0435 \u043D\u0435 \u0437\u0430\u0448\u0438\u0432\u0430\u0442\u044C \u2014 \u043A\u043E\u0434 \u043D\u0435 \u0448\u0438\u0444\u0440\u0443\u0435\u0442."
      }
    ],
    cta: "\u0421\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u0439 \u043A\u043E\u0434",
    ctaHref: "/"
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "\u0422\u0438\u043F\u044B \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u043E\u0432: EAN, Code 128, ITF \u0438 \u0433\u0434\u0435 \u0447\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C",
    description: "\u041A\u0430\u043A\u0438\u0435 \u0431\u044B\u0432\u0430\u044E\u0442 \u043B\u0438\u043D\u0435\u0439\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u044B \u0438 \u0447\u0435\u043C \u043E\u043D\u0438 \u043E\u0442\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F: \u0442\u043E\u0432\u0430\u0440\u043D\u044B\u0435 EAN-13 \u0438 UPC, \u0441\u043A\u043B\u0430\u0434\u0441\u043A\u0438\u0435 Code 128 \u0438 Code 39, \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 ITF-14 \u0438 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B.",
    h1: "\u0422\u0438\u043F\u044B \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u043E\u0432: EAN, Code 128, ITF \u0438 \u0433\u0434\u0435 \u0447\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C",
    lede: "\u0428\u0442\u0440\u0438\u0445\u043A\u043E\u0434 \u2014 \u044D\u0442\u043E \u043D\u0435 \u043E\u0434\u0438\u043D \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442, \u0430 \u0434\u0435\u0441\u044F\u0442\u043E\u043A \u0440\u0430\u0437\u043D\u044B\u0445. \u0424\u043E\u0440\u043C\u0430\u0442 \u0437\u0430\u0434\u0430\u0451\u0442, \u043A\u0430\u043A\u0438\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u0442\u044C, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u0430\u043D\u043D\u044B\u0445 \u0432\u043B\u0435\u0437\u0435\u0442 \u0438 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u043B\u0438 \u043A\u043E\u0434 \u043E\u0431\u044B\u0447\u043D\u0430\u044F \u043A\u0430\u0441\u0441\u0430.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440 \u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A"
    },
    sections: [
      {
        heading: "\u0417\u0430\u0447\u0435\u043C \u0432\u043E\u043E\u0431\u0449\u0435 \u0440\u0430\u0437\u043D\u044B\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B",
        paragraphs: [
          "\u041B\u0438\u043D\u0435\u0439\u043D\u044B\u0439 \u043A\u043E\u0434 \u0445\u0440\u0430\u043D\u0438\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0448\u0438\u0440\u0438\u043D\u0435 \u043F\u043E\u043B\u043E\u0441: \u0447\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432, \u0442\u0435\u043C \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043A\u043E\u0434. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0444\u043E\u0440\u043C\u0430\u0442\u0430 \u0441\u0432\u043E\u0439 \u0430\u043B\u0444\u0430\u0432\u0438\u0442 \u0438 \u0441\u0432\u043E\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C: \u043E\u0434\u043D\u043E \u0434\u0435\u043B\u043E \u2014 \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430 \u0438\u0437 \u0442\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u0438 \u0446\u0438\u0444\u0440, \u0434\u0440\u0443\u0433\u043E\u0435 \u2014 \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u0441 \u0431\u0443\u043A\u0432\u0430\u043C\u0438 \u0438 \u0434\u0435\u0444\u0438\u0441\u0430\u043C\u0438.",
          "\u0424\u043E\u0440\u043C\u0430\u0442\u044B \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F \u0442\u0440\u0435\u043C\u044F \u0432\u0435\u0449\u0430\u043C\u0438: \u043D\u0430\u0431\u043E\u0440\u043E\u043C \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 (\u0442\u043E\u043B\u044C\u043A\u043E \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 \u0432\u0435\u0441\u044C ASCII), \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043E\u0448\u0438\u0431\u043E\u043A (\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0446\u0438\u0444\u0440\u0430, \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0438\u043B\u0438 \u043D\u0435\u0442) \u0438 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C\u044E. \u0427\u0435\u043C \u043F\u043B\u043E\u0442\u043D\u0435\u0435 \u043A\u043E\u0434, \u0442\u0435\u043C \u043C\u0435\u043B\u044C\u0447\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u0438 \u0442\u0435\u043C \u0432\u044B\u0448\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043A \u043F\u0435\u0447\u0430\u0442\u0438."
        ]
      },
      {
        heading: "\u0422\u043E\u0432\u0430\u0440\u043D\u044B\u0435 \u043A\u043E\u0434\u044B: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 \u2014 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0440\u043E\u0437\u043D\u0438\u0446\u044B \u043F\u043E\u0447\u0442\u0438 \u0432\u0435\u0437\u0434\u0435, \u043A\u0440\u043E\u043C\u0435 \u0421\u0428\u0410 \u0438 \u041A\u0430\u043D\u0430\u0434\u044B, \u0433\u0434\u0435 \u0436\u0438\u0432\u0451\u0442 UPC-A. \u0422\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440 \u0434\u0435\u043B\u044F\u0442\u0441\u044F \u043D\u0430 \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0441\u0442\u0440\u0430\u043D\u044B \u0438\u043B\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438, \u043D\u043E\u043C\u0435\u0440 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F \u0438 \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430, \u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0446\u0438\u0444\u0440\u0430 \u2014 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F: \u0435\u0451 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A \u043F\u043E \u043F\u0435\u0440\u0432\u044B\u043C \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u0438.",
          "EAN-8 \u043D\u0443\u0436\u0435\u043D \u0442\u0430\u043C, \u0433\u0434\u0435 \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435 \u043D\u0435\u0442 \u043C\u0435\u0441\u0442\u0430: \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0435 \u043A\u043E\u0440\u043E\u0431\u043A\u0438, \u0441\u0442\u0438\u043A\u0438, \u043A\u043E\u0441\u043C\u0435\u0442\u0438\u043A\u0430. UPC-A \u2014 \u0442\u0435 \u0436\u0435 \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440 \u0434\u043B\u044F \u0430\u043C\u0435\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u0440\u044B\u043D\u043A\u0430; \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0441\u043A\u0430\u043D\u0435\u0440\u044B \u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0431\u0430, \u043D\u043E \u043A\u0430\u0441\u0441\u0430 \u0432 \u0421\u0428\u0410 \u0436\u0434\u0451\u0442 UPC.",
          "\u0412\u0430\u0436\u043D\u043E: \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0446\u0435\u043D\u0443. \u041E\u043D \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440, \u0430 \u0446\u0435\u043D\u0443 \u043A\u0430\u0441\u0441\u0430 \u0431\u0435\u0440\u0451\u0442 \u0438\u0437 \u0441\u0432\u043E\u0435\u0439 \u0431\u0430\u0437\u044B. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \xAB\u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0446\u0435\u043D\u0443 \u0432 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u0435\xBB \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u2014 \u0438 \u043D\u0435 \u043D\u0443\u0436\u043D\u043E."
        ]
      },
      {
        heading: "\u0421\u043A\u043B\u0430\u0434 \u0438 \u043B\u043E\u0433\u0438\u0441\u0442\u0438\u043A\u0430: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 \u2014 \u0441\u0430\u043C\u044B\u0439 \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u0438\u0437 \u0440\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445: \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 \u0432\u0435\u0441\u044C ASCII, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043D\u044B\u0435 \u0431\u0443\u043A\u0432\u044B \u0438 \u0441\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B, \u0438 \u043F\u043E\u0442\u043E\u043C\u0443 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0445 \u043D\u043E\u043C\u0435\u0440\u043E\u0432, \u0430\u0434\u0440\u0435\u0441\u043E\u0432 \u0438 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0430\u0440\u0442\u0438\u043A\u0443\u043B\u043E\u0432. \u0423 \u043D\u0435\u0433\u043E \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0434\u043B\u0438\u043D\u0430.",
          "Code 39 \u2014 \u0441\u0442\u0430\u0440\u044B\u0439 \u0438 \u043E\u0447\u0435\u043D\u044C \u0442\u0435\u0440\u043F\u0438\u043C\u044B\u0439 \u043A \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0443 \u043F\u0435\u0447\u0430\u0442\u0438: \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u0433\u043B\u0430\u0432\u043D\u044B\u0435 \u0431\u0443\u043A\u0432\u044B, \u0446\u0438\u0444\u0440\u044B \u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0437\u043D\u0430\u043A\u043E\u0432, \u0437\u0430\u0442\u043E \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0434\u0430\u0436\u0435 \u043D\u0430 \u0434\u0435\u0448\u0451\u0432\u043E\u043C \u043F\u0440\u0438\u043D\u0442\u0435\u0440\u0435 \u0438 \u043B\u0435\u0433\u043A\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u0433\u043B\u0430\u0437\u0430\u043C\u0438. \u0415\u0433\u043E \u0447\u0430\u0441\u0442\u043E \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0448\u044C \u043D\u0430 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u043D\u044B\u0445 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0430\u0445.",
          "ITF-14 \u2014 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0435: \u0447\u0435\u0442\u044B\u0440\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440, \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u043F\u043E\u043B\u043E\u0441\u044B, \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D \u043D\u0430 \u0447\u0442\u0435\u043D\u0438\u0435 \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0438 \u043D\u0430 \u0433\u0440\u044F\u0437\u043D\u044B\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F. \u0412 \u0440\u043E\u0437\u043D\u0438\u0447\u043D\u043E\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0435 \u0435\u0433\u043E \u043D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u2014 \u044D\u0442\u043E \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0438 \u0438 \u0441\u043A\u043B\u0430\u0434\u0430."
        ]
      },
      {
        heading: "\u0421\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B",
        paragraphs: [
          "Codabar \u2014 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438, \u0431\u0430\u043D\u043A\u0438 \u043A\u0440\u043E\u0432\u0438, \u0441\u0442\u0430\u0440\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0443\u0447\u0451\u0442\u0430: \u0446\u0438\u0444\u0440\u044B \u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0437\u043D\u0430\u043A\u043E\u0432, \u043E\u0447\u0435\u043D\u044C \u043F\u0440\u043E\u0441\u0442\u0430\u044F \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430. Code 93 \u2014 \u0431\u043E\u043B\u0435\u0435 \u043F\u043B\u043E\u0442\u043D\u044B\u0439 \u0440\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A Code 39, \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442\u0441\u044F \u0432 \u043F\u0440\u043E\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u0441\u0442\u0438.",
          "MSI \u2014 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u044F \u0432 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043E\u0442\u0440\u0430\u0441\u043B\u044F\u0445, \u0442\u043E\u043B\u044C\u043A\u043E \u0446\u0438\u0444\u0440\u044B. Pharmacode \u2014 \u0430\u043F\u0442\u0435\u0447\u043D\u0430\u044F \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0430: \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439 \u043A\u043E\u0434 \u0441 \u0447\u0438\u0441\u043B\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0447\u0438\u0442\u0430\u044E\u0442 \u043D\u0435 \u043A\u0430\u0441\u0441\u044B, \u0430 \u0444\u0430\u0440\u043C\u0430\u0446\u0435\u0432\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043B\u0438\u043D\u0438\u0438.",
          "\u0412\u044B\u0432\u043E\u0434 \u043F\u0440\u043E\u0441\u0442\u043E\u0439: \u0435\u0441\u043B\u0438 \u0442\u043E\u0432\u0430\u0440 \u0438\u0434\u0451\u0442 \u0432 \u0440\u043E\u0437\u043D\u0438\u0446\u0443 \u2014 EAN-13 \u0438\u043B\u0438 UPC \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0435. \u0415\u0441\u043B\u0438 \u044D\u0442\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0443\u0447\u0451\u0442 \u2014 Code 128 \u0438\u043B\u0438 Code 39. \u0415\u0441\u043B\u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0438 \u043D\u0430 \u043F\u0430\u043B\u043B\u0435\u0442\u0435 \u2014 ITF-14. \u0412\u0441\u0451 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u2014 \u043A\u043E\u0433\u0434\u0430 \u044D\u0442\u043E\u0433\u043E \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430."
        ]
      }
    ],
    faq: [
      {
        q: "\u0427\u0435\u043C EAN-13 \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 UPC-A?",
        a: "EAN-13 \u2014 \u0442\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440, \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u044B\u0439 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0440\u043E\u0437\u043D\u0438\u0446\u044B. UPC-A \u2014 \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440 \u0434\u043B\u044F \u0421\u0428\u0410 \u0438 \u041A\u0430\u043D\u0430\u0434\u044B. \u0421\u043A\u0430\u043D\u0435\u0440\u044B \u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0431\u0430, \u043D\u043E \u0442\u043E\u0440\u0433\u043E\u0432\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043C\u043E\u0436\u0435\u0442 \u0436\u0434\u0430\u0442\u044C \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442."
      },
      {
        q: "\u041D\u0443\u0436\u0435\u043D \u043B\u0438 GS1, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u044B?",
        a: "\u0414\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0432 \u0440\u043E\u0437\u043D\u0438\u0446\u0435 \u043D\u0443\u0436\u0435\u043D GTIN, \u0430 \u0435\u0433\u043E \u0432\u044B\u0434\u0430\u0451\u0442 GS1. \u0414\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0443\u0447\u0451\u0442\u0430, \u0441\u043A\u043B\u0430\u0434\u0430 \u0438\u043B\u0438 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u043A\u043E\u0434\u044B \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u2014 \u043E\u043D\u0438 \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0435 \u0431\u0443\u0434\u0443\u0442 \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C\u0438."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u0441\u043A\u0430\u043D\u0435\u0440 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043C\u043E\u0439 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434?",
        a: "\u0427\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043E \u0432\u0438\u043D\u043E\u0432\u0430\u0442\u044B \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442, \u0440\u0430\u0437\u043C\u0435\u0440 \u0438 \u0442\u0438\u0445\u0430\u044F \u0437\u043E\u043D\u0430: \u043F\u043E\u043B\u044F \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u0434\u043E\u043B\u0436\u043D\u044B \u043E\u0441\u0442\u0430\u0432\u0430\u0442\u044C\u0441\u044F \u0431\u0435\u043B\u044B\u043C\u0438. \u0415\u0449\u0451 \u043F\u043E\u043B\u043E\u0441\u044B \u043D\u0435\u043B\u044C\u0437\u044F \u0440\u0430\u0441\u0442\u044F\u0433\u0438\u0432\u0430\u0442\u044C \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E \u2014 \u043F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 \u0444\u043E\u0440\u043C\u0430\u0442\u0430 \u0432\u0430\u0436\u043D\u044B."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u044B \u0434\u043E\u043C\u0430?",
        a: "\u0414\u0430, \u043B\u0430\u0437\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u0438\u043D\u0442\u0435\u0440 \u043D\u0430 300 dpi \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F Code 128 \u0438 Code 39. \u0414\u043B\u044F EAN-13 \u043D\u0443\u0436\u0435\u043D \u0440\u0430\u0437\u043C\u0435\u0440 \u043F\u043E\u0431\u043E\u043B\u044C\u0448\u0435 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u043A\u0430\u043D\u0435\u0440\u043E\u043C: \u0442\u043E\u0432\u0430\u0440\u043D\u044B\u0435 \u043A\u043E\u0434\u044B \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B \u043A \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438."
      }
    ],
    cta: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434",
    ctaHref: "/barcode"
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "\u041A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434: \u043F\u043E\u0448\u0430\u0433\u043E\u0432\u0430\u044F \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F",
    description: "\u041E\u0442 \u0432\u044B\u0431\u043E\u0440\u0430 \u0444\u043E\u0440\u043C\u0430\u0442\u0430 \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u043A\u0430\u043D\u0435\u0440\u043E\u043C: \u043A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434, \u043A\u0430\u043A\u043E\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0432\u044B\u0431\u0440\u0430\u0442\u044C, \u0433\u0434\u0435 \u0432\u0437\u044F\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u0447\u0435\u043C\u0443 \u043A\u043E\u0434 \u0438\u043D\u043E\u0433\u0434\u0430 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0440\u0430\u0437\u0430.",
    h1: "\u041A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434: \u043F\u043E\u0448\u0430\u0433\u043E\u0432\u0430\u044F \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F",
    lede: "\u0428\u0442\u0440\u0438\u0445\u043A\u043E\u0434 \u0434\u0435\u043B\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u043F\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442, \u0435\u0441\u043B\u0438 \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0440\u0435\u0448\u0438\u0442\u044C \u0442\u0440\u0438 \u0432\u0435\u0449\u0438: \u043A\u0430\u043A\u043E\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043D\u0443\u0436\u0435\u043D, \u043A\u0430\u043A\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432\u044B \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442\u0435 \u0438 \u043D\u0430 \u0447\u0451\u043C \u044D\u0442\u043E \u0431\u0443\u0434\u0435\u0442 \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u043D\u043E.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: \u0431\u0443\u043A\u0432\u044B, \u0446\u0438\u0444\u0440\u044B \u0438 \u0434\u0435\u0444\u0438\u0441\u044B \u2014 \u0434\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0430\u0440\u0442\u0438\u043A\u0443\u043B\u043E\u0432"
    },
    sections: [
      {
        heading: "\u0428\u0430\u0433 1. \u041F\u043E\u043D\u044F\u0442\u044C, \u0434\u043B\u044F \u043A\u043E\u0433\u043E \u043A\u043E\u0434",
        paragraphs: [
          "\u041E\u0442 \u044D\u0442\u043E\u0433\u043E \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u0444\u043E\u0440\u043C\u0430\u0442. \u0415\u0441\u043B\u0438 \u0442\u043E\u0432\u0430\u0440 \u0438\u0434\u0451\u0442 \u0432 \u0440\u043E\u0437\u043D\u0438\u0447\u043D\u0443\u044E \u0441\u0435\u0442\u044C, \u043D\u0443\u0436\u0435\u043D EAN-13 \u0438\u043B\u0438 UPC-A: \u0438\u0445 \u0447\u0438\u0442\u0430\u0435\u0442 \u043A\u0430\u0441\u0441\u0430, \u0438 \u0431\u0435\u0437 GTIN \u043E\u0442 GS1 \u043A\u043E\u0434 \u043D\u0435 \u043F\u0440\u0438\u043C\u0443\u0442. \u0415\u0441\u043B\u0438 \u044D\u0442\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0443\u0447\u0451\u0442 \u2014 \u0441\u043A\u043B\u0430\u0434, \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442, \u043F\u0430\u043F\u043A\u0438, \u2014 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 Code 128 \u0438\u043B\u0438 Code 39.",
          "\u0415\u0441\u043B\u0438 \u043A\u043E\u0434 \u043D\u0443\u0436\u0435\u043D \u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0435 \u0434\u043B\u044F \u043B\u043E\u0433\u0438\u0441\u0442\u0438\u043A\u0438, \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 ITF-14. \u041E\u0448\u0438\u0431\u043A\u0430 \u043D\u0430 \u044D\u0442\u043E\u043C \u0448\u0430\u0433\u0435 \u0434\u043E\u0440\u043E\u0436\u0435 \u0432\u0441\u0435\u0433\u043E: \u043F\u0435\u0440\u0435\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0438 \u043C\u043E\u0436\u043D\u043E, \u0430 \u0442\u0438\u0440\u0430\u0436 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0438 \u0441 \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u043E\u043C \u2014 \u0443\u0436\u0435 \u043D\u0435\u0442."
        ]
      },
      {
        heading: "\u0428\u0430\u0433 2. \u0421\u043E\u0431\u0440\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435",
        paragraphs: [
          "\u0414\u043B\u044F EAN-13 \u044D\u0442\u043E \u0442\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440: \u043F\u0440\u0435\u0444\u0438\u043A\u0441, \u043D\u043E\u043C\u0435\u0440 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F, \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430 \u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F. \u0415\u0441\u043B\u0438 \u0432\u044B \u043F\u0435\u0447\u0430\u0442\u0430\u0435\u0442\u0435 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043A\u043E\u0434, \u043C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u043B\u044E\u0431\u044B\u0435 \u0446\u0438\u0444\u0440\u044B \u2014 \u043D\u043E \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0443\u044E \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043D\u0430\u0434\u043E \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0442\u044C, \u0438\u043D\u0430\u0447\u0435 \u043A\u0430\u0441\u0441\u0430 \u043E\u0442\u043A\u0430\u0436\u0435\u0442\u0441\u044F \u043E\u0442 \u043A\u043E\u0434\u0430.",
          "\u0414\u043B\u044F Code 128 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u043F\u043E\u0447\u0442\u0438 \u0432\u0441\u0451: \u0430\u0440\u0442\u0438\u043A\u0443\u043B, \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440, \u0430\u0434\u0440\u0435\u0441 \u044F\u0447\u0435\u0439\u043A\u0438. \u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0435 \u043E\u0434\u043D\u043E \u2014 \u0434\u043B\u0438\u043D\u0430: \u0447\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432, \u0442\u0435\u043C \u0448\u0438\u0440\u0435 \u043A\u043E\u0434. \u041D\u0430 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0439 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435 \u0434\u0435\u0441\u044F\u0442\u044C \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F \u043B\u0443\u0447\u0448\u0435, \u0447\u0435\u043C \u0442\u0440\u0438\u0434\u0446\u0430\u0442\u044C."
        ]
      },
      {
        heading: "\u0428\u0430\u0433 3. \u0421\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
        paragraphs: [
          "\u0412 Qrix \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0444\u043E\u0440\u043C\u0430\u0442, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0440\u0435\u0432\u044C\u044E: \u043F\u043E\u0434 \u043F\u043E\u043B\u043E\u0441\u0430\u043C\u0438 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0442\u0435 \u0436\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B, \u0447\u0442\u043E \u0432\u044B \u0432\u0432\u0435\u043B\u0438, \u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0446\u0438\u0444\u0440\u0430 \u2014 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438. \u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 SVG \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438 \u0438\u043B\u0438 PNG \u0434\u043B\u044F \u044D\u043A\u0440\u0430\u043D\u0430.",
          "SVG \u043B\u0443\u0447\u0448\u0435 \u0434\u043B\u044F \u043F\u043E\u043B\u0438\u0433\u0440\u0430\u0444\u0438\u0438: \u043E\u043D \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0431\u0435\u0437 \u0440\u0430\u0437\u043C\u044B\u0442\u0438\u044F, \u0438 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u043D\u0435 \u0441\u043A\u0430\u0436\u0435\u0442 \xAB\u043F\u0440\u0438\u043D\u0435\u0441\u0438\u0442\u0435 \u0432\u0435\u043A\u0442\u043E\u0440\xBB. PNG \u0431\u0435\u0440\u0438\u0442\u0435 \u0441 \u0437\u0430\u043F\u0430\u0441\u043E\u043C \u043F\u043E \u043F\u0438\u043A\u0441\u0435\u043B\u044F\u043C, \u0447\u0442\u043E\u0431\u044B \u043A\u043E\u0434 \u043D\u0435 \u043C\u044B\u043B\u0438\u043B\u0441\u044F \u043F\u0440\u0438 \u0432\u0441\u0442\u0430\u0432\u043A\u0435 \u0432 \u043C\u0430\u043A\u0435\u0442."
        ]
      },
      {
        heading: "\u0428\u0430\u0433 4. \u041D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C",
        paragraphs: [
          "\u041F\u0435\u0447\u0430\u0442\u0430\u0439\u0442\u0435 \u043D\u0430 \u0431\u0435\u043B\u043E\u043C \u0438 \u043D\u0435 \u0442\u044F\u043D\u0438\u0442\u0435 \u043F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438: \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434 \u043D\u0435\u043B\u044C\u0437\u044F \u0440\u0430\u0441\u0442\u044F\u0433\u0438\u0432\u0430\u0442\u044C \u043F\u043E \u0448\u0438\u0440\u0438\u043D\u0435 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u0432\u044B\u0441\u043E\u0442\u044B \u2014 \u0444\u043E\u0440\u043C\u0430\u0442\u044B \u044D\u0442\u043E \u043D\u0435 \u043B\u044E\u0431\u044F\u0442. \u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u043E\u043B\u044F \u043F\u043E \u043A\u0440\u0430\u044F\u043C: \u0442\u0438\u0445\u0430\u044F \u0437\u043E\u043D\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043E\u0441\u0442\u0430\u0432\u0430\u0442\u044C\u0441\u044F \u0431\u0435\u043B\u043E\u0439, \u0438\u043D\u0430\u0447\u0435 \u0441\u043A\u0430\u043D\u0435\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0451\u0442 \u043D\u0430\u0447\u0430\u043B\u043E \u043A\u043E\u0434\u0430.",
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0442\u0435\u043C \u0441\u043A\u0430\u043D\u0435\u0440\u043E\u043C, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u0431\u0443\u0434\u0443\u0442 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F: \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C, \u0440\u0443\u0447\u043D\u044B\u043C \u0441\u043A\u0430\u043D\u0435\u0440\u043E\u043C, \u043A\u0430\u0441\u0441\u043E\u0439. \u0415\u0441\u043B\u0438 \u043A\u043E\u0434 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043D\u0435 \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0440\u0430\u0437\u0430 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u043E\u043B\u043E\u0441 \u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442, \u0430 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u0442\u0435\u0440\u0430.",
          "\u0418 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435: \u043F\u043E\u0434\u043F\u0438\u0448\u0438\u0442\u0435 \u043F\u043E\u0434 \u043A\u043E\u0434\u043E\u043C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u0447\u0438\u0442\u0430\u0435\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435. \u0415\u0441\u043B\u0438 \u0441\u043A\u0430\u043D\u0435\u0440 \u0441\u043B\u043E\u043C\u0430\u0435\u0442\u0441\u044F, \u043D\u043E\u043C\u0435\u0440 \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0432\u0432\u0435\u0441\u0442\u0438 \u0440\u0443\u043A\u0430\u043C\u0438 \u2014 \u044D\u0442\u043E \u0441\u043F\u0430\u0441\u0430\u0435\u0442 \u043D\u0430 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u0438."
        ]
      }
    ],
    faq: [
      {
        q: "\u041A\u0430\u043A\u043E\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0443\u0447\u0451\u0442\u0430?",
        a: "Code 128 \u2014 \u0435\u0441\u043B\u0438 \u043D\u0443\u0436\u043D\u044B \u0431\u0443\u043A\u0432\u044B \u0438 \u0446\u0438\u0444\u0440\u044B, Code 39 \u2014 \u0435\u0441\u043B\u0438 \u0432\u0430\u0436\u043D\u0430 \u0442\u0435\u0440\u043F\u0438\u043C\u043E\u0441\u0442\u044C \u043A \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0443 \u043F\u0435\u0447\u0430\u0442\u0438. \u0414\u043B\u044F \u0441\u043A\u043B\u0430\u0434\u0430 \u0441 \u0434\u043B\u0438\u043D\u043D\u044B\u043C\u0438 \u043D\u043E\u043C\u0435\u0440\u0430\u043C\u0438 Code 128 \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0435\u0435 \u0438 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0434\u0451\u0436\u043D\u0435\u0435."
      },
      {
        q: "\u041D\u0443\u0436\u043D\u043E \u043B\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434?",
        a: "\u0414\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430\u0445 \u2014 \u0434\u0430, GTIN \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 \u0432 GS1. \u0414\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u043D\u0443\u0436\u0434 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043D\u0435 \u043D\u0443\u0436\u043D\u0430: \u043A\u043E\u0434 \u0443\u043D\u0438\u043A\u0430\u043B\u0435\u043D \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 \u0432\u0430\u0448\u0435\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B, \u0438 \u044D\u0442\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043A\u043E\u0434 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430?",
        a: "\u0427\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043E \u043C\u0435\u0448\u0430\u044E\u0442 \u0431\u043B\u0438\u043A\u0438, \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u043F\u043E\u043B\u0435\u0439. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u043E\u043B\u043E\u0441, \u0443\u0431\u0440\u0430\u0442\u044C \u0433\u043B\u044F\u043D\u0435\u0446 \u0438 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u0431\u0435\u043B\u043E\u0435 \u043F\u043E\u043B\u0435 \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 \u0434\u0435\u0441\u044F\u0442\u0438 \u0448\u0438\u0440\u0438\u043D\u044B \u0441\u0430\u043C\u043E\u0433\u043E \u0443\u0437\u043A\u043E\u0433\u043E \u0448\u0442\u0440\u0438\u0445\u0430."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u044B\u0447\u043D\u043E\u043C \u043F\u0440\u0438\u043D\u0442\u0435\u0440\u0435?",
        a: "\u0414\u0430, \u043B\u0430\u0437\u0435\u0440\u043D\u044B\u0439 \u043D\u0430 300 dpi \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F Code 128 \u0438 Code 39. \u0421\u0442\u0440\u0443\u0439\u043D\u044B\u0439 \u0442\u043E\u0436\u0435 \u0441\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F, \u0435\u0441\u043B\u0438 \u0431\u0443\u043C\u0430\u0433\u0430 \u043D\u0435 \u0440\u0430\u0441\u0442\u0435\u043A\u0430\u0435\u0442\u0441\u044F: \u0442\u043E\u043D\u043A\u0438\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u2014 \u043F\u0435\u0440\u0432\u043E\u0435, \u0447\u0442\u043E \u0442\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0432\u043F\u0438\u0442\u044B\u0432\u0430\u043D\u0438\u0438 \u043A\u0440\u0430\u0441\u043A\u0438."
      }
    ],
    cta: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434",
    ctaHref: "/barcode"
  },
  {
    slug: "qr-kod-vizitka",
    title: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F \u0432\u0438\u0437\u0438\u0442\u043A\u0438: vCard \u0431\u0435\u0437 \u043E\u0448\u0438\u0431\u043E\u043A",
    description: "\u041A\u0430\u043A \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0432\u0438\u0437\u0438\u0442\u043A\u0443 \u0432 QR-\u043A\u043E\u0434\u0435: \u043A\u0430\u043A\u0438\u0435 \u043F\u043E\u043B\u044F \u043D\u0443\u0436\u043D\u044B, \u043F\u043E\u0447\u0435\u043C\u0443 \u043A\u0438\u0440\u0438\u043B\u043B\u0438\u0446\u0430 \u043B\u043E\u043C\u0430\u0435\u0442\u0441\u044F, \u0447\u0435\u043C \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F vCard 2.1 \u043E\u0442 3.0 \u0438 \u043A\u0430\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043A\u043E\u0434 \u0434\u043E \u043F\u0435\u0447\u0430\u0442\u0438 \u0442\u0438\u0440\u0430\u0436\u0430.",
    h1: "QR-\u043A\u043E\u0434 \u0434\u043B\u044F \u0432\u0438\u0437\u0438\u0442\u043A\u0438: vCard \u0431\u0435\u0437 \u043E\u0448\u0438\u0431\u043E\u043A",
    lede: "\u0412\u043D\u0443\u0442\u0440\u0438 \u0442\u0430\u043A\u043E\u0433\u043E \u043A\u043E\u0434\u0430 \u043B\u0435\u0436\u0438\u0442 \u043D\u0435 \u0441\u0441\u044B\u043B\u043A\u0430, \u0430 \u0441\u0430\u043C\u0430 \u0432\u0438\u0437\u0438\u0442\u043A\u0430: \u0438\u043C\u044F, \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F, \u0442\u0435\u043B\u0435\u0444\u043E\u043D. \u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0447\u0438\u0442\u0430\u0435\u0442 \u0435\u0451 \u0438 \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u2014 \u0431\u0435\u0437 \u043D\u0430\u0431\u043E\u0440\u0430 \u0446\u0438\u0444\u0440 \u0438 \u0431\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432 \u043A\u043E\u043D\u0442\u0430\u043A\u0442"
    },
    sections: [
      {
        heading: "\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 vCard \u0438 \u043F\u043E\u0447\u0435\u043C\u0443 \u043E\u043D\u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430",
        paragraphs: [
          "vCard \u2014 \u044D\u0442\u043E \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0437\u0438\u0442\u043A\u0438, \u043A\u043E\u0442\u043E\u0440\u043E\u043C\u0443 \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u0438 \u043B\u0435\u0442. \u0412 \u043D\u0451\u043C \u0435\u0441\u0442\u044C \u043F\u043E\u043B\u044F \u043F\u043E\u0434 \u0438\u043C\u044F, \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044E, \u0434\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C, \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u044B, \u043F\u043E\u0447\u0442\u0443, \u0430\u0434\u0440\u0435\u0441 \u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0443. \u0422\u0435\u043B\u0435\u0444\u043E\u043D\u044B \u0438 \u043F\u043E\u0447\u0442\u043E\u0432\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u044B \u043F\u043E\u043D\u0438\u043C\u0430\u044E\u0442 \u0435\u0433\u043E \u0431\u0435\u0437 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0439.",
          "\u041A\u043E\u0434 \u0445\u0440\u0430\u043D\u0438\u0442 \u044D\u0442\u0438 \u0441\u0442\u0440\u043E\u043A\u0438 \u0446\u0435\u043B\u0438\u043A\u043E\u043C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432\u0438\u0437\u0438\u0442\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043E\u0444\u043B\u0430\u0439\u043D \u0438 \u043D\u0435 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043D\u0438 \u043E\u0442 \u043A\u0430\u043A\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430. \u0427\u0435\u043B\u043E\u0432\u0435\u043A \u043D\u0430\u0432\u043E\u0434\u0438\u0442 \u043A\u0430\u043C\u0435\u0440\u0443, \u0432\u0438\u0434\u0438\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430 \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0435\u0451 \u043E\u0434\u043D\u0438\u043C \u043D\u0430\u0436\u0430\u0442\u0438\u0435\u043C.",
          "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430: \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 \u043A\u043E\u0434\u0435 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u0432 \u0441\u0441\u044B\u043B\u043A\u0435, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043A\u043E\u0434 \u043F\u043B\u043E\u0442\u043D\u0435\u0435. \u041D\u0430 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0439 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435 \u043E\u043D \u043C\u043E\u0436\u0435\u0442 \u043D\u0435 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C\u0441\u044F \u2014 \u0432\u0438\u0437\u0438\u0442\u043A\u0443 \u0441\u0442\u043E\u0438\u0442 \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043A\u0440\u0443\u043F\u043D\u0435\u0435 \u043E\u0431\u044B\u0447\u043D\u043E\u0433\u043E."
        ]
      },
      {
        heading: "\u041C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u043D\u0430\u0431\u043E\u0440 \u043F\u043E\u043B\u0435\u0439",
        paragraphs: [
          "\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u043C\u0438\u043D\u0438\u043C\u0443\u043C: \u0438\u043C\u044F (FN), \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F (ORG) \u0438 \u043E\u0434\u0438\u043D \u0441\u043F\u043E\u0441\u043E\u0431 \u0441\u0432\u044F\u0437\u0438 \u2014 \u0442\u0435\u043B\u0435\u0444\u043E\u043D (TEL) \u0438\u043B\u0438 \u043F\u043E\u0447\u0442\u0430 (EMAIL). \u042D\u0442\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E, \u0447\u0442\u043E\u0431\u044B \u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0441\u044F \u0438 \u0431\u044B\u043B \u0443\u0437\u043D\u0430\u0432\u0430\u0435\u043C.",
          "\u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u2014 \u043F\u043E \u0432\u043A\u0443\u0441\u0443: \u0434\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C (TITLE), \u0441\u0430\u0439\u0442 (URL), \u0430\u0434\u0440\u0435\u0441 (ADR), \u0437\u0430\u043C\u0435\u0442\u043A\u0430 (NOTE). \u0427\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u043E\u043B\u0435\u0439, \u0442\u0435\u043C \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043A\u043E\u0434, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0434\u0435\u0441\u044F\u0442\u044C \u0441\u0442\u0440\u043E\u043A \u043F\u0440\u043E \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F \u043B\u0443\u0447\u0448\u0435 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u0431\u0443\u043C\u0430\u0433\u0435.",
          "\u0424\u043E\u0440\u043C\u0430\u0442 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0438 BEGIN:VCARD \u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 END:VCARD. \u0415\u0441\u043B\u0438 \u0438\u0445 \u0437\u0430\u0431\u044B\u0442\u044C, \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u043F\u043E\u0439\u043C\u0451\u0442, \u0447\u0442\u043E \u044D\u0442\u043E \u0432\u0438\u0437\u0438\u0442\u043A\u0430, \u0438 \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u043F\u0440\u043E\u0441\u0442\u043E \u0442\u0435\u043A\u0441\u0442."
        ]
      },
      {
        heading: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043A\u0438\u0440\u0438\u043B\u043B\u0438\u0446\u0430 \u043B\u043E\u043C\u0430\u0435\u0442\u0441\u044F",
        paragraphs: [
          "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442 vCard 2.1 \u043D\u0435 \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u0442 UTF-8 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E, \u0438 \u0447\u0430\u0441\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0445 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u0432 \u0447\u0438\u0442\u0430\u0435\u0442 \u0440\u0443\u0441\u0441\u043A\u0438\u0435 \u0431\u0443\u043A\u0432\u044B \u043A\u0430\u043A \u043C\u0443\u0441\u043E\u0440. \u0412 vCard 3.0 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u043A\u0430 UTF-8 \u0443\u0436\u0435 \u043E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0447\u0438\u0442\u0430\u044E\u0442 \u0435\u0451 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E.",
          "\u0412\u043D\u0443\u0442\u0440\u0438 \u043F\u043E\u043B\u0435\u0439 \u0435\u0441\u0442\u044C \u0441\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B: \u0442\u043E\u0447\u043A\u0430 \u0441 \u0437\u0430\u043F\u044F\u0442\u043E\u0439 \u0440\u0430\u0437\u0434\u0435\u043B\u044F\u0435\u0442 \u0447\u0430\u0441\u0442\u0438 \u0438\u043C\u0435\u043D\u0438, \u0437\u0430\u043F\u044F\u0442\u0430\u044F \u2014 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0441\u043F\u0438\u0441\u043A\u0430, \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u043A\u043E\u0441\u0430\u044F \u0447\u0435\u0440\u0442\u0430 \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u0443\u0435\u0442. \u0415\u0441\u043B\u0438 \u0438\u0445 \u043D\u0435 \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C, \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043E\u0431\u0440\u0435\u0436\u0435\u0442 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u2014 \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F \xAB\u0418\u0432\u0430\u043D\u043E\u0432; \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u044B\xBB \u043F\u0440\u0435\u0432\u0440\u0430\u0442\u0438\u0442\u0441\u044F \u0432 \u0434\u0432\u0435.",
          "\u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0434\u043B\u0438\u043D\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0442\u044C \u043D\u0430 \u0436\u0438\u0432\u043E\u043C \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435: \u0438 \u043D\u0430 iPhone, \u0438 \u043D\u0430 Android. \u042D\u0442\u043E \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043C \u0432\u044B\u044F\u0441\u043D\u044F\u0442\u044C \u043D\u0430 \u0442\u0438\u0440\u0430\u0436\u0435, \u043F\u043E\u0447\u0435\u043C\u0443 \u0441\u043A\u0430\u043D\u0435\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F."
        ]
      },
      {
        heading: "\u041D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C",
        paragraphs: [
          "\u0420\u0430\u0437\u043C\u0435\u0440 \u2014 \u043A\u0430\u043A \u0443 \u043E\u0431\u044B\u0447\u043D\u043E\u0433\u043E \u043A\u043E\u0434\u0430 \u0441 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u043E\u0439: \u043E\u0442 \u0442\u0440\u0451\u0445 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432, \u0430 \u0435\u0441\u043B\u0438 \u043F\u043E\u043B\u0435\u0439 \u043C\u043D\u043E\u0433\u043E, \u0442\u043E \u043A\u0440\u0443\u043F\u043D\u0435\u0435. \u0412\u0438\u0437\u0438\u0442\u043A\u0430 \u0440\u0435\u0434\u043A\u043E \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432\u0430\u0436\u043D\u0435\u0435 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0438 \u0440\u0435\u0437\u043A\u043E\u0441\u0442\u044C \u043F\u0435\u0447\u0430\u0442\u0438.",
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043D\u0430 \u0434\u0432\u0443\u0445 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u0445 \u0440\u0430\u0437\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C: \u043E\u0434\u0438\u043D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430, \u0434\u0440\u0443\u0433\u043E\u0439 \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u0435\u043A\u0441\u0442. \u042D\u0442\u043E \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E, \u043D\u043E \u0443\u0431\u0435\u0434\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E \u0432\u0441\u0435 \u043F\u043E\u043B\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043E\u0431\u0440\u0435\u0437\u0430\u043B\u043E\u0441\u044C.",
          "\u0418 \u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043D\u0430 \u0431\u0443\u043C\u0430\u0433\u0435 \u0447\u0438\u0442\u0430\u0435\u043C\u044B\u0439 \u0442\u0435\u043A\u0441\u0442: \u0438\u043C\u044F, \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u043F\u043E\u0447\u0442\u0430. \u041A\u043E\u0434 \u0443\u0441\u043A\u043E\u0440\u044F\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435, \u043D\u043E \u0435\u0441\u043B\u0438 \u043A\u0430\u043C\u0435\u0440\u0430 \u043D\u0435 \u0441\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F, \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0434\u043E\u043B\u0436\u0435\u043D \u043F\u043E\u043D\u044F\u0442\u044C, \u043A\u043E\u043C\u0443 \u0437\u0432\u043E\u043D\u0438\u0442\u044C."
        ]
      }
    ],
    faq: [
      {
        q: "\u0427\u0435\u043C \u0432\u0438\u0437\u0438\u0442\u043A\u0430 \u0432 QR \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u0441\u0430\u0439\u0442?",
        a: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0438 \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430. vCard \u0445\u0440\u0430\u043D\u0438\u0442 \u0441\u0430\u043C \u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u0434\u0430 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043E\u0444\u043B\u0430\u0439\u043D, \u0437\u0430\u0442\u043E \u043A\u043E\u0434 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442\u0441\u044F \u043F\u043B\u043E\u0442\u043D\u0435\u0435."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044E \u0432 vCard?",
        a: "\u0422\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438 \u0434\u0430, \u043D\u043E \u043A\u043E\u0434 \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0440\u0430\u0437\u044B \u0438 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0451\u0442 \u0447\u0438\u0442\u0430\u0442\u044C\u0441\u044F \u0441 \u0431\u0443\u043C\u0430\u0433\u0438. \u0414\u043B\u044F \u0444\u043E\u0442\u043E \u043B\u0443\u0447\u0448\u0435 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0438\u043B\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430."
      },
      {
        q: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u0435\u0439 \u0432\u043B\u0435\u0437\u0430\u0435\u0442 \u0432 \u043A\u043E\u0434?",
        a: "\u0427\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u043E\u043B\u0435\u0439, \u0442\u0435\u043C \u043F\u043B\u043E\u0442\u043D\u0435\u0435 \u043A\u043E\u0434 \u0438 \u0442\u0435\u043C \u043A\u0440\u0443\u043F\u043D\u0435\u0435 \u0435\u0433\u043E \u043D\u0430\u0434\u043E \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C. \u041F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043F\u0440\u0435\u0434\u0435\u043B \u0434\u043B\u044F \u0432\u0438\u0437\u0438\u0442\u043A\u0438 \u2014 \u0438\u043C\u044F, \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F, \u0434\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C, \u0434\u0432\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430, \u043F\u043E\u0447\u0442\u0430 \u0438 \u0441\u0430\u0439\u0442."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442?",
        a: "\u0421\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430: \u043D\u0435\u0442 BEGIN:VCARD \u0438\u043B\u0438 END:VCARD, \u043D\u0435 \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0442\u043E\u0447\u043A\u0438 \u0441 \u0437\u0430\u043F\u044F\u0442\u043E\u0439 \u043B\u0438\u0431\u043E \u0432\u044B\u0431\u0440\u0430\u043D \u0441\u0442\u0430\u0440\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0441 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u043A\u043E\u0439, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043D\u0435 \u043F\u043E\u043D\u044F\u043B\u043E."
      }
    ],
    cta: "\u0421\u043E\u0431\u0440\u0430\u0442\u044C \u0432\u0438\u0437\u0438\u0442\u043A\u0443 \u0432 QR",
    ctaHref: "/?type=contact"
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "\u0420\u0430\u0437\u043C\u0435\u0440 QR-\u043A\u043E\u0434\u0430 \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438: \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432 \u043D\u0443\u0436\u043D\u043E",
    description: "\u041A\u0430\u043A \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 QR-\u043A\u043E\u0434\u0430: \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u0438, \u043F\u043E\u0447\u0435\u043C\u0443 \u043C\u043E\u0434\u0443\u043B\u044C \u0432\u0430\u0436\u043D\u0435\u0435 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432, \u043A\u0430\u043A\u0438\u0435 \u043D\u0443\u0436\u043D\u044B \u043F\u043E\u043B\u044F \u0438 \u043F\u043E\u0447\u0435\u043C\u0443 \u043A\u043E\u0434 \u0441 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0445\u0443\u0436\u0435 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E.",
    h1: "\u0420\u0430\u0437\u043C\u0435\u0440 QR-\u043A\u043E\u0434\u0430 \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438: \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432 \u043D\u0443\u0436\u043D\u043E",
    lede: "\u041A\u043E\u0434 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F, \u0435\u0441\u043B\u0438 \u043C\u043E\u0434\u0443\u043B\u044C \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0435\u043B\u043A\u0438\u0439 \u2014 \u0430 \u0440\u0430\u0437\u043C\u0435\u0440 \u0432 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u0430\u0445 \u0441\u0430\u043C \u043F\u043E \u0441\u0435\u0431\u0435 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u043D\u0430\u0447\u0438\u0442. \u0412\u0441\u0451 \u0440\u0435\u0448\u0430\u044E\u0442 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C \u043A\u043E\u0434\u0430, \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044F \u0438 \u043F\u043E\u043B\u044F \u0432\u043E\u043A\u0440\u0443\u0433.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430: \u043C\u0435\u043D\u044C\u0448\u0435 \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u2014 \u043A\u0440\u0443\u043F\u043D\u0435\u0435 \u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u0438 \u0442\u043E\u043C \u0436\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0435"
    },
    sections: [
      {
        heading: "\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u0438",
        paragraphs: [
          "\u0420\u0430\u0431\u043E\u0447\u0435\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E: \u043E\u0434\u0438\u043D \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043A\u043E\u0434\u0430 \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u044C \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432 \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u0438. \u041A\u043E\u0434 3 \u0441\u043C \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441 30 \u0441\u043C, \u043A\u043E\u0434 10 \u0441\u043C \u2014 \u0441 \u043C\u0435\u0442\u0440\u0430, \u043F\u043B\u0430\u043A\u0430\u0442 30 \u0441\u043C \u2014 \u0441 \u0442\u0440\u0451\u0445 \u043C\u0435\u0442\u0440\u043E\u0432.",
          "\u0414\u043B\u044F \u0432\u0438\u0437\u0438\u0442\u043A\u0438 \u0438 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0438 \u043D\u0430 \u0442\u043E\u0432\u0430\u0440\u0435 \u043D\u0438\u0436\u043D\u044F\u044F \u0433\u0440\u0430\u043D\u0438\u0446\u0430 \u2014 2 \u0441\u043C, \u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u0430\u044F \u2014 3 \u0441\u043C. \u041C\u0435\u043D\u044C\u0448\u0435 \u0434\u0432\u0443\u0445 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0435\u0449\u0451 \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C, \u043D\u043E \u0443\u0436\u0435 \u043F\u0440\u0438 \u0445\u043E\u0440\u043E\u0448\u0435\u043C \u0441\u0432\u0435\u0442\u0435 \u0438 \u0431\u0435\u0437 \u0431\u043B\u0438\u043A\u0430, \u0430 \u043D\u0430 \u043C\u0430\u0442\u043E\u0432\u043E\u0439 \u0431\u0443\u043C\u0430\u0433\u0435 \u044D\u0442\u043E \u043B\u043E\u0442\u0435\u0440\u0435\u044F."
        ]
      },
      {
        heading: "\u041C\u043E\u0434\u0443\u043B\u044C \u0432\u0430\u0436\u043D\u0435\u0435 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u043E\u0432",
        paragraphs: [
          "QR \u0441\u043E\u0441\u0442\u043E\u0438\u0442 \u0438\u0437 \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u2014 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043E\u0432. \u0412 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0435 \u0438\u0445 \u043C\u0435\u043D\u044C\u0448\u0435, \u0432 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u0431\u043E\u043B\u044C\u0448\u0435. \u0415\u0441\u043B\u0438 \u0432\u043F\u0438\u0441\u0430\u0442\u044C \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432 \u0442\u0435 \u0436\u0435 2 \u0441\u043C, \u043A\u0430\u0436\u0434\u044B\u0439 \u043C\u043E\u0434\u0443\u043B\u044C \u0441\u0442\u0430\u043D\u0435\u0442 \u043C\u0435\u043B\u044C\u0447\u0435, \u0438 \u043A\u043E\u0434 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C\u0441\u044F, \u0445\u043E\u0442\u044F \u0440\u0430\u0437\u043C\u0435\u0440 \u043D\u0430 \u0431\u0443\u043C\u0430\u0433\u0435 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F.",
          "\u041F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440: \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u043C\u043E\u0434\u0443\u043B\u044F \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 0,3\u20130,4 \u043C\u043C \u043D\u0430 \u043F\u0435\u0447\u0430\u0442\u0438. \u041F\u043E\u0441\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u043E: \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440 \u043A\u043E\u0434\u0430 \u043D\u0430 \u0447\u0438\u0441\u043B\u043E \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u043F\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u2014 \u0443 \u0432\u0435\u0440\u0441\u0438\u0438 3 \u044D\u0442\u043E 29 \u043C\u043E\u0434\u0443\u043B\u0435\u0439, \u0443 \u0432\u0435\u0440\u0441\u0438\u0438 10 \u2014 57.",
          "\u041E\u0442\u0441\u044E\u0434\u0430 \u0432\u044B\u0432\u043E\u0434: \u0445\u043E\u0442\u0438\u0442\u0435 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439 \u043A\u043E\u0434 \u2014 \u0441\u043E\u043A\u0440\u0430\u0442\u0438\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443. \u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441 \u0443\u043C\u0435\u043D\u044C\u0448\u0430\u0435\u0442 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0437\u0430\u043F\u0430\u0441 \u043D\u0430 \u043D\u0435\u0442\u043E\u0447\u043D\u0443\u044E \u043F\u0435\u0447\u0430\u0442\u044C."
        ]
      },
      {
        heading: "\u041F\u043E\u043B\u044F, \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B",
        paragraphs: [
          "\u0412\u043E\u043A\u0440\u0443\u0433 \u043A\u043E\u0434\u0430 \u043D\u0443\u0436\u043D\u0430 \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u0437\u043E\u043D\u0430 \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u043C\u043E\u0434\u0443\u043B\u0435\u0439: \u043F\u043E \u043D\u0435\u0439 \u0441\u043A\u0430\u043D\u0435\u0440 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0433\u0440\u0430\u043D\u0438\u0446\u044B. \u041A\u043E\u0434, \u043F\u0440\u0438\u0436\u0430\u0442\u044B\u0439 \u043A \u0442\u0451\u043C\u043D\u043E\u043C\u0443 \u043A\u0440\u0430\u044E \u0438\u043B\u0438 \u043E\u0431\u0440\u0435\u0437\u0430\u043D\u043D\u044B\u0439 \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0445\u0443\u0436\u0435, \u0434\u0430\u0436\u0435 \u0435\u0441\u043B\u0438 \u0432\u0441\u0451 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0434\u0435\u0430\u043B\u044C\u043D\u043E.",
          "\u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0432\u044B\u0441\u043E\u043A\u0438\u043C: \u0442\u0451\u043C\u043D\u044B\u0435 \u043C\u043E\u0434\u0443\u043B\u0438 \u043D\u0430 \u0441\u0432\u0435\u0442\u043B\u043E\u043C \u0444\u043E\u043D\u0435. \u0418\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043A\u043E\u0434 \u2014 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043D\u0430 \u0442\u0451\u043C\u043D\u043E\u043C \u2014 \u0447\u0438\u0442\u0430\u044E\u0442 \u043D\u0435 \u0432\u0441\u0435 \u0441\u043A\u0430\u043D\u0435\u0440\u044B, \u0430 \u0433\u043B\u044F\u043D\u0446\u0435\u0432\u0430\u044F \u043B\u0430\u043C\u0438\u043D\u0430\u0446\u0438\u044F \u0434\u0430\u0451\u0442 \u0431\u043B\u0438\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0443\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u043D\u0438\u0435.",
          "\u041D\u0430 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0439 \u043F\u043B\u0451\u043D\u043A\u0435 \u0438 \u043D\u0430 \u043C\u0435\u0442\u0430\u043B\u043B\u0435 \u043A\u043E\u0434 \u043B\u0443\u0447\u0448\u0435 \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043D\u0430 \u0431\u0435\u043B\u043E\u0439 \u043F\u043E\u0434\u043B\u043E\u0436\u043A\u0435: \u0441\u043A\u0430\u043D\u0435\u0440\u0443 \u043D\u0443\u0436\u0435\u043D \u0444\u043E\u043D, \u0438\u043D\u0430\u0447\u0435 \u043E\u043D \u0432\u0438\u0434\u0438\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u043E\u043A\u0440\u0443\u0436\u0430\u044E\u0449\u0435\u0433\u043E \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430."
        ]
      },
      {
        heading: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u0434 \u0442\u0438\u0440\u0430\u0436\u043E\u043C",
        paragraphs: [
          "\u041D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0439\u0442\u0435 \u043A\u043E\u0434 \u0441 \u044D\u043A\u0440\u0430\u043D\u0430: \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0439\u0442\u0435 \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u043D\u0430 \u0442\u043E\u0439 \u0436\u0435 \u0431\u0443\u043C\u0430\u0433\u0435 \u0438 \u0442\u0435\u043C \u0436\u0435 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u043C. \u042D\u043A\u0440\u0430\u043D \u044F\u0440\u0447\u0435 \u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u0435\u0435 \u043B\u044E\u0431\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043D\u0430 \u043D\u0451\u043C \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0442\u043E, \u0447\u0442\u043E \u043D\u0430 \u0431\u0443\u043C\u0430\u0433\u0435 \u0443\u0436\u0435 \u043D\u0435\u0442.",
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u0438 \u0438 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u0445: \u043E\u0434\u0438\u043D \u0441\u043A\u0430\u043D\u0435\u0440 \u0441\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0443\u0447\u0448\u0435, \u0434\u0440\u0443\u0433\u043E\u0439 \u0445\u0443\u0436\u0435. \u0415\u0441\u043B\u0438 \u043A\u043E\u0434 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043D\u0435 \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0440\u0430\u0437\u0430, \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0432\u0430\u0439\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440, \u0430 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430."
        ]
      }
    ],
    faq: [
      {
        q: "\u041A\u0430\u043A\u043E\u0439 \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 QR-\u043A\u043E\u0434\u0430?",
        a: "\u041E\u043A\u043E\u043B\u043E 2 \u0441\u043C \u043F\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u0434\u043B\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0438 \u043F\u0440\u0438 \u0447\u0442\u0435\u043D\u0438\u0438 \u0441 20\u201330 \u0441\u043C. \u0414\u043B\u044F \u0434\u043B\u0438\u043D\u043D\u043E\u0433\u043E \u0430\u0434\u0440\u0435\u0441\u0430 \u043C\u0438\u043D\u0438\u043C\u0443\u043C \u0432\u044B\u0448\u0435: \u043C\u043E\u0434\u0443\u043B\u0438 \u043D\u0435 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u043C\u0435\u043B\u044C\u0447\u0435 0,3 \u043C\u043C."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043A\u043E\u0434 \u0441 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0445\u0443\u0436\u0435?",
        a: "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u043C\u043E\u0434\u0443\u043B\u0435\u0439. \u041F\u0440\u0438 \u0442\u043E\u043C \u0436\u0435 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043A\u0430\u0436\u0434\u044B\u0439 \u043C\u043E\u0434\u0443\u043B\u044C \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043C\u0435\u043D\u044C\u0448\u0435, \u0438 \u043A\u0430\u043C\u0435\u0440\u0435 \u0442\u0440\u0443\u0434\u043D\u0435\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0442\u044C \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u044B."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043A\u043E\u0434 \u043D\u0430 \u0446\u0432\u0435\u0442\u043D\u043E\u043C \u0444\u043E\u043D\u0435?",
        a: "\u041C\u043E\u0436\u043D\u043E, \u0435\u0441\u043B\u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0441 \u043C\u043E\u0434\u0443\u043B\u044F\u043C\u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0439: \u0442\u0451\u043C\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 \u0441\u0432\u0435\u0442\u043B\u043E\u043C \u0444\u043E\u043D\u0435. \u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044E \u0438 \u043D\u0438\u0437\u043A\u0438\u0439 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u043C\u043D\u043E\u0433\u0438\u0435 \u0441\u043A\u0430\u043D\u0435\u0440\u044B \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u044E\u0442."
      },
      {
        q: "\u041D\u0443\u0436\u043D\u044B \u043B\u0438 \u043F\u043E\u043B\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u043E\u0434\u0430?",
        a: "\u0414\u0430, \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u043C\u043E\u0434\u0443\u043B\u0435\u0439 \u0441\u0432\u0435\u0442\u043B\u043E\u0433\u043E \u043F\u043E\u043B\u044F. \u0411\u0435\u0437 \u043D\u0435\u0433\u043E \u0441\u043A\u0430\u043D\u0435\u0440 \u043D\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0433\u0440\u0430\u043D\u0438\u0446\u0443 \u043A\u043E\u0434\u0430, \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0435\u0441\u043B\u0438 \u0440\u044F\u0434\u043E\u043C \u0434\u0440\u0443\u0433\u043E\u0439 \u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u043A\u0440\u0430\u0439 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0438."
      }
    ],
    cta: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0434 \u043D\u0443\u0436\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u043C\u0435\u0440\u0430",
    ctaHref: "/"
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 \u0438\u0437\u043D\u0443\u0442\u0440\u0438: \u0447\u0442\u043E \u0437\u043D\u0430\u0447\u0430\u0442 \u0446\u0438\u0444\u0440\u044B \u0438 \u043A\u0430\u043A \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F",
    description: "\u0420\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u043C \u0442\u043E\u0432\u0430\u0440\u043D\u044B\u0439 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434 \u043F\u043E \u0447\u0430\u0441\u0442\u044F\u043C: \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0441\u0442\u0440\u0430\u043D\u044B, \u043D\u043E\u043C\u0435\u0440 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F, \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430 \u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0446\u0438\u0444\u0440\u0430 \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u043C \u0440\u0430\u0441\u0447\u0451\u0442\u0430.",
    h1: "EAN-13 \u0438\u0437\u043D\u0443\u0442\u0440\u0438: \u0447\u0442\u043E \u0437\u043D\u0430\u0447\u0430\u0442 \u0446\u0438\u0444\u0440\u044B \u0438 \u043A\u0430\u043A \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F",
    lede: "\u0422\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440 \u043F\u043E\u0434 \u043F\u043E\u043B\u043E\u0441\u0430\u043C\u0438 \u2014 \u043D\u0435 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u043D\u0430\u0431\u043E\u0440. \u0412 \u043D\u0438\u0445 \u0437\u0430\u0448\u0438\u0442\u044B \u0441\u0442\u0440\u0430\u043D\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438, \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C, \u0442\u043E\u0432\u0430\u0440 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u043B\u043E\u0432\u0438\u0442 \u043E\u043F\u0435\u0447\u0430\u0442\u043A\u0438.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "\u0422\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440: \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u2014 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F, \u0435\u0451 \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u043F\u043E \u043F\u0435\u0440\u0432\u044B\u043C \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u0438"
    },
    sections: [
      {
        heading: "\u0418\u0437 \u0447\u0435\u0433\u043E \u0441\u043E\u0441\u0442\u043E\u0438\u0442 \u043D\u043E\u043C\u0435\u0440",
        paragraphs: [
          "EAN-13 \u2014 \u044D\u0442\u043E GTIN \u0438\u0437 \u0442\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u0438 \u0446\u0438\u0444\u0440. \u041F\u0435\u0440\u0432\u044B\u0435 \u0434\u0432\u0435-\u0442\u0440\u0438 \u043E\u0431\u043E\u0437\u043D\u0430\u0447\u0430\u044E\u0442 \u0441\u0442\u0440\u0430\u043D\u0443 \u0438\u043B\u0438 \u0440\u0435\u0433\u0438\u043E\u043D \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438, \u0434\u0430\u043B\u044C\u0448\u0435 \u0438\u0434\u0451\u0442 \u043D\u043E\u043C\u0435\u0440 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F, \u0432\u044B\u0434\u0430\u043D\u043D\u044B\u0439 GS1, \u0437\u0430\u0442\u0435\u043C \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F \u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0446\u0438\u0444\u0440\u0430 \u2014 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F.",
          "\u041F\u0440\u0435\u0444\u0438\u043A\u0441 \u043D\u0435 \u0433\u043E\u0432\u043E\u0440\u0438\u0442, \u0433\u0434\u0435 \u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0451\u043D \u0442\u043E\u0432\u0430\u0440: \u043E\u043D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0433\u0434\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D \u043D\u043E\u043C\u0435\u0440. \u0428\u043E\u043A\u043E\u043B\u0430\u0434, \u0441\u0434\u0435\u043B\u0430\u043D\u043D\u044B\u0439 \u0432 \u0420\u043E\u0441\u0441\u0438\u0438, \u043C\u043E\u0436\u0435\u0442 \u0438\u043C\u0435\u0442\u044C \u043D\u0435\u043C\u0435\u0446\u043A\u0438\u0439 \u043F\u0440\u0435\u0444\u0438\u043A\u0441, \u0435\u0441\u043B\u0438 \u0431\u0440\u0435\u043D\u0434 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B \u043A\u043E\u0434 \u0432 \u0413\u0435\u0440\u043C\u0430\u043D\u0438\u0438.",
          "\u041D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430 \u0443\u043D\u0438\u043A\u0430\u043B\u0435\u043D \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F. \u041E\u0434\u0438\u043D GTIN \u2014 \u043E\u0434\u0438\u043D \u0442\u043E\u0432\u0430\u0440 \u0441 \u043E\u0434\u043D\u0438\u043C \u0432\u0435\u0441\u043E\u043C \u0438 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u043E\u0439: \u0435\u0441\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043E\u0431\u044A\u0451\u043C \u0438\u043B\u0438 \u0432\u043A\u0443\u0441, \u043D\u0443\u0436\u0435\u043D \u043D\u043E\u0432\u044B\u0439 \u043A\u043E\u0434."
        ]
      },
      {
        heading: "\u041A\u0430\u043A \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0446\u0438\u0444\u0440\u0430",
        paragraphs: [
          "\u0412\u043E\u0437\u044C\u043C\u0451\u043C \u043F\u0435\u0440\u0432\u044B\u0435 \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0446\u0438\u0444\u0440 \u0438 \u043F\u0440\u043E\u043D\u0443\u043C\u0435\u0440\u0443\u0435\u043C \u0438\u0445 \u0441\u043B\u0435\u0432\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043E. \u0426\u0438\u0444\u0440\u044B \u043D\u0430 \u043D\u0435\u0447\u0451\u0442\u043D\u044B\u0445 \u043F\u043E\u0437\u0438\u0446\u0438\u044F\u0445 \u0443\u043C\u043D\u043E\u0436\u0430\u0435\u043C \u043D\u0430 1, \u043D\u0430 \u0447\u0451\u0442\u043D\u044B\u0445 \u2014 \u043D\u0430 3. \u0421\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0435\u043C \u0432\u0441\u0451, \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u043C \u0434\u0435\u0441\u044F\u0442\u043A\u0438 \u0438 \u0434\u043E\u043F\u043E\u043B\u043D\u044F\u0435\u043C \u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0434\u043E \u0434\u0435\u0441\u044F\u0442\u0438.",
          "\u041F\u0440\u0438\u043C\u0435\u0440: 4 6 0 1 2 3 4 5 6 7 8 9. \u0421\u0443\u043C\u043C\u0430 \u0441 \u0432\u0435\u0441\u0430\u043C\u0438: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0446\u0438\u0444\u0440\u0430 7, \u0437\u043D\u0430\u0447\u0438\u0442 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F 3 \u2014 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442\u0441\u044F 4601234567893.",
          "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043B\u043E\u0432\u0438\u0442 \u0438\u043C\u0435\u043D\u043D\u043E \u043E\u043F\u0435\u0447\u0430\u0442\u043A\u0438: \u0435\u0441\u043B\u0438 \u043E\u0434\u043D\u0443 \u0446\u0438\u0444\u0440\u0443 \u043F\u0435\u0440\u0435\u043F\u0443\u0442\u0430\u0442\u044C, \u0441\u0443\u043C\u043C\u0430 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u0438 \u043A\u043E\u0434 \u043D\u0435 \u0441\u043E\u0439\u0434\u0451\u0442\u0441\u044F. \u041A\u0430\u0441\u0441\u0430 \u0438\u043B\u0438 \u0441\u043A\u0430\u043D\u0435\u0440 \u043E\u0442\u043A\u0430\u0436\u0435\u0442\u0441\u044F \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C \u0442\u0430\u043A\u043E\u0439 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434."
        ]
      },
      {
        heading: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043A\u0430\u0441\u0441\u0430 \u0440\u0443\u0433\u0430\u0435\u0442\u0441\u044F",
        paragraphs: [
          "\u0422\u0440\u0438 \u0447\u0430\u0441\u0442\u044B\u0435 \u043F\u0440\u0438\u0447\u0438\u043D\u044B: \u043D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0446\u0438\u0444\u0440\u0430, \u043D\u043E\u043C\u0435\u0440 \u043D\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D \u0432 \u0431\u0430\u0437\u0435 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430 \u0438 \u043A\u043E\u0434 \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442 \u0434\u0440\u0443\u0433\u0438\u043C \u0442\u043E\u0432\u0430\u0440\u043E\u043C. \u041F\u0435\u0440\u0432\u043E\u0435 \u0432\u0438\u0434\u043D\u043E \u0441\u0440\u0430\u0437\u0443 \u2014 \u0441\u043A\u0430\u043D\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0430\u0435\u0442 \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u0430.",
          "\u0412\u0442\u043E\u0440\u043E\u0435 \u2014 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0435: \u043A\u043E\u0434 \u0432\u0435\u0440\u043D\u044B\u0439, \u043D\u043E \u0442\u043E\u0432\u0430\u0440 \u043D\u0435 \u0432\u043D\u0435\u0441\u0451\u043D \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A. \u0422\u0440\u0435\u0442\u044C\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0440\u0443\u0447\u043D\u043E\u0439 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0441\u0430\u043C \u043F\u0440\u0438\u0434\u0443\u043C\u044B\u0432\u0430\u0435\u0442 \u043D\u043E\u043C\u0435\u0440\u0430 \u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0434\u0443\u0431\u043B\u0438.",
          "\u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0434\u043B\u044F \u0440\u043E\u0437\u043D\u0438\u0446\u044B \u0431\u0435\u0440\u0443\u0442 GTIN \u0443 GS1: \u0442\u043E\u0433\u0434\u0430 \u043D\u043E\u043C\u0435\u0440 \u0443\u043D\u0438\u043A\u0430\u043B\u0435\u043D \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E \u0438 \u0435\u0433\u043E \u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u044B\u0432\u0430\u0442\u044C \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E."
        ]
      },
      {
        heading: "\u0421\u0432\u043E\u0439 \u043A\u043E\u0434 \u0431\u0435\u0437 GS1",
        paragraphs: [
          "\u0414\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0443\u0447\u0451\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043D\u0435 \u043D\u0443\u0436\u043D\u0430. \u041F\u0440\u0435\u0444\u0438\u043A\u0441\u044B 02 \u0438 20\u201329 \u0437\u0430\u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u043F\u043E\u0434 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u0443\u0436\u0434\u044B: \u0442\u0430\u043A\u0438\u0435 \u043A\u043E\u0434\u044B \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0432 \u0440\u043E\u0437\u043D\u0438\u0446\u0443, \u043D\u043E \u043F\u0440\u0435\u043A\u0440\u0430\u0441\u043D\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435 \u0438 \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u0438.",
          "\u0415\u0441\u043B\u0438 \u0442\u043E\u0432\u0430\u0440 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438, \u043C\u043E\u0436\u043D\u043E \u0431\u0440\u0430\u0442\u044C \u043B\u044E\u0431\u044B\u0435 \u043D\u043E\u043C\u0435\u0440\u0430 \u2014 \u0432\u0430\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0443\u044E \u0438 \u0441\u043B\u0435\u0434\u0438\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u043A\u043E\u0434\u044B \u043D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u043B\u0438\u0441\u044C. Qrix \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0443\u044E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438."
        ]
      }
    ],
    faq: [
      {
        q: "\u0413\u0434\u0435 \u0432\u0437\u044F\u0442\u044C GTIN \u0434\u043B\u044F \u0442\u043E\u0432\u0430\u0440\u0430?",
        a: "\u0412 GS1: \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0432\u044B\u0434\u0430\u0451\u0442 \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0438 \u0432\u0435\u0434\u0451\u0442 \u0440\u0435\u0435\u0441\u0442\u0440. \u0414\u043B\u044F \u0420\u043E\u0441\u0441\u0438\u0438 \u044D\u0442\u043E GS1 Russia, \u0434\u043B\u044F \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u0442\u0440\u0430\u043D \u2014 \u043C\u0435\u0441\u0442\u043D\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0435 GS1."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0443\u044E \u0446\u0438\u0444\u0440\u0443 \u0432\u0440\u0443\u0447\u043D\u0443\u044E?",
        a: "\u0414\u0430, \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0443 \u0432\u0435\u0441\u043E\u0432 1 \u0438 3: \u0441\u0443\u043C\u043C\u0430 \u0446\u0438\u0444\u0440 \u043D\u0430 \u043D\u0435\u0447\u0451\u0442\u043D\u044B\u0445 \u043F\u043E\u0437\u0438\u0446\u0438\u044F\u0445 \u043F\u043B\u044E\u0441 \u0443\u0442\u0440\u043E\u0435\u043D\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u043D\u0430 \u0447\u0451\u0442\u043D\u044B\u0445, \u0437\u0430\u0442\u0435\u043C \u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0434\u043E \u0434\u0435\u0441\u044F\u0442\u0438. \u0412 Qrix \u044D\u0442\u043E \u0434\u0435\u043B\u0430\u0435\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438."
      },
      {
        q: "\u0427\u0442\u043E \u0431\u0443\u0434\u0435\u0442, \u0435\u0441\u043B\u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0446\u0438\u0444\u0440\u0430 \u043D\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F?",
        a: "\u0421\u043A\u0430\u043D\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0438\u0442 \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u0430, \u0430 \u043A\u0430\u0441\u0441\u0430 \u043D\u0435 \u043F\u0440\u0438\u043C\u0435\u0442 \u0442\u043E\u0432\u0430\u0440. \u041A\u043E\u0434 \u043F\u0440\u0438\u0434\u0451\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C: \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0437\u0430\u043B\u043E\u0436\u0435\u043D\u0430 \u0432 \u0441\u0430\u043C \u0444\u043E\u0440\u043C\u0430\u0442."
      },
      {
        q: "\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u043B\u0438 EAN-13 \u0432 \u0420\u043E\u0441\u0441\u0438\u0438?",
        a: "\u0414\u043B\u044F \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0432 \u0440\u043E\u0437\u043D\u0438\u0446\u0435 \u0438 \u0434\u043B\u044F \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u2014 \u0434\u0430, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F GTIN. \u0414\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u043D\u0443\u0436\u0434 \u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u043A\u043E\u0434\u044B \u0432 \u0437\u0430\u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430\u0445."
      }
    ],
    cta: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434",
    ctaHref: "/barcode"
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix \u0438 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0430: \u0447\u0435\u043C \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 QR",
    description: "\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 DataMatrix, \u0437\u0430\u0447\u0435\u043C \u043E\u043D \u043D\u0443\u0436\u0435\u043D \u0432 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0435 \u0442\u043E\u0432\u0430\u0440\u043E\u0432, \u0447\u0435\u043C \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 QR-\u043A\u043E\u0434\u0430 \u0438 \u043F\u043E\u0447\u0435\u043C\u0443 \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435 \u0438\u043D\u043E\u0433\u0434\u0430 \u0441\u0442\u043E\u044F\u0442 \u0434\u0432\u0430 \u043A\u043E\u0434\u0430 \u0440\u044F\u0434\u043E\u043C.",
    h1: "DataMatrix \u0438 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0430: \u0447\u0435\u043C \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 QR",
    lede: "\u041D\u0430 \u043F\u0430\u0447\u043A\u0435 \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u0430 \u0438\u043B\u0438 \u0441\u0438\u0433\u0430\u0440\u0435\u0442 \u0447\u0430\u0441\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u043D\u0435 QR, \u0430 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439 \u043A\u0432\u0430\u0434\u0440\u0430\u0442 \u0438\u0437 \u0442\u043E\u0447\u0435\u043A. \u042D\u0442\u043E DataMatrix \u2014 \u0444\u043E\u0440\u043C\u0430\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u044B\u0431\u0440\u0430\u043B\u0438 \u0434\u043B\u044F \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "\u0422\u0430 \u0436\u0435 \u0441\u0442\u0440\u043E\u043A\u0430 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0438, \u043D\u043E \u0432 QR \u2014 \u0447\u0442\u043E\u0431\u044B \u0435\u0451 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043B \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D"
    },
    sections: [
      {
        heading: "\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 DataMatrix",
        paragraphs: [
          "DataMatrix \u2014 \u0434\u0432\u0443\u043C\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434, \u043A\u0430\u043A \u0438 QR, \u043D\u043E \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0435\u0439: \u0443 \u043D\u0435\u0433\u043E \u0435\u0441\u0442\u044C \u0441\u043F\u043B\u043E\u0448\u043D\u044B\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B-\xAB\u0443\u0433\u043E\u043B\u043A\u0438\xBB, \u043F\u043E \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u0441\u043A\u0430\u043D\u0435\u0440 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u043E\u0440\u0438\u0435\u043D\u0442\u0430\u0446\u0438\u044E, \u0430 \u0434\u0430\u043D\u043D\u044B\u0435 \u043B\u0435\u0436\u0430\u0442 \u0432 \u043F\u043B\u043E\u0442\u043D\u043E\u0439 \u0441\u0435\u0442\u043A\u0435 \u0442\u043E\u0447\u0435\u043A.",
          "\u041F\u0440\u0438 \u0442\u043E\u043C \u0436\u0435 \u043E\u0431\u044A\u0451\u043C\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 DataMatrix \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0435\u0435 QR, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0435\u0433\u043E \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0434\u043B\u044F \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u0443\u043F\u0430\u043A\u043E\u0432\u043E\u043A: \u0430\u043C\u043F\u0443\u043B, \u0441\u0438\u0433\u0430\u0440\u0435\u0442\u043D\u044B\u0445 \u043F\u0430\u0447\u0435\u043A, \u044E\u0432\u0435\u043B\u0438\u0440\u043D\u044B\u0445 \u0431\u0438\u0440\u043E\u043A. \u041D\u0430 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u0435 \u0432 \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440 \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430."
        ]
      },
      {
        heading: "\u0417\u0430\u0447\u0435\u043C \u043E\u043D \u0432 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0435",
        paragraphs: [
          "\u041C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u043F\u0440\u043E\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0435\u0442 \u043F\u0443\u0442\u044C \u0442\u043E\u0432\u0430\u0440\u0430: \u043E\u0442 \u0437\u0430\u0432\u043E\u0434\u0430 \u0434\u043E \u043A\u0430\u0441\u0441\u044B. \u0412 \u043A\u043E\u0434\u0435 \u043B\u0435\u0436\u0438\u0442 \u043D\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u043E\u043C\u0435\u0440 \u0442\u043E\u0432\u0430\u0440\u0430, \u043D\u043E \u0438 \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0438, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0434\u0432\u0435 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u043F\u0430\u0447\u043A\u0438 \u043E\u0442\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F.",
          "\u042D\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0434\u043B\u044F \u0431\u043E\u0440\u044C\u0431\u044B \u0441 \u043F\u043E\u0434\u0434\u0435\u043B\u043A\u0430\u043C\u0438 \u0438 \u0434\u043B\u044F \u0443\u0447\u0451\u0442\u0430: \u043F\u0440\u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0435 \u043A\u0430\u0441\u0441\u0430 \u0433\u0430\u0441\u0438\u0442 \u043A\u043E\u0434, \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u043F\u0440\u043E\u0434\u0430\u0442\u044C \u0442\u0443 \u0436\u0435 \u043F\u0430\u0447\u043A\u0443 \u0443\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F. \u0418\u043C\u0435\u043D\u043D\u043E \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 DataMatrix \u0441 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u043C \u043D\u043E\u043C\u0435\u0440\u043E\u043C."
        ]
      },
      {
        heading: "\u0427\u0435\u043C \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 QR",
        paragraphs: [
          "QR \u0447\u0438\u0442\u0430\u044E\u0442 \u043B\u044E\u0431\u044B\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u044B, DataMatrix \u2014 \u043D\u0435 \u0432\u0441\u0435. \u041A\u0430\u043C\u0435\u0440\u0430 iPhone \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0451\u0442 \u0435\u0433\u043E \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \xAB\u041A\u0430\u043C\u0435\u0440\u0430\xBB \u043D\u0435 \u0432\u0441\u0435\u0433\u0434\u0430, \u0437\u0430\u0442\u043E \u0441\u043A\u0430\u043D\u0435\u0440\u044B \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0431\u0430 \u0444\u043E\u0440\u043C\u0430\u0442\u0430.",
          "QR \u043E\u0431\u044B\u0447\u043D\u043E \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442, DataMatrix \u0432 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0435 \u2014 \u0441\u0442\u0440\u043E\u0433\u0443\u044E \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0443: \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0442\u043E\u0432\u0430\u0440\u0430, \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440, \u043A\u043E\u0434 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438. \u042D\u0442\u043E \u043D\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442, \u0430 \u043F\u043E\u043B\u044F \u0441 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D\u043D\u044B\u043C\u0438 \u0434\u043B\u0438\u043D\u0430\u043C\u0438.",
          "\u0415\u0449\u0451 \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u2014 \u0432 \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u0438 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u0438: DataMatrix \u0434\u0435\u043B\u0430\u044E\u0442 \u043E\u0447\u0435\u043D\u044C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u043C, QR \u0434\u043B\u044F \u0442\u0435\u0445 \u0436\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043A\u0440\u0443\u043F\u043D\u0435\u0435."
        ]
      },
      {
        heading: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435 \u0434\u0432\u0430 \u043A\u043E\u0434\u0430",
        paragraphs: [
          "\u0427\u0430\u0441\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441\u0442\u043E\u044F\u0442 DataMatrix \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u0438 QR \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u0441\u0430\u0439\u0442 \u0431\u0440\u0435\u043D\u0434\u0430. \u041F\u0435\u0440\u0432\u044B\u0439 \u043D\u0443\u0436\u0435\u043D \u0433\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0443 \u0438 \u043A\u0430\u0441\u0441\u0435, \u0432\u0442\u043E\u0440\u043E\u0439 \u2014 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044E, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0445\u043E\u0447\u0435\u0442 \u0443\u0437\u043D\u0430\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435.",
          "\u042D\u0442\u043E \u0440\u0430\u0437\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438, \u0438 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0442\u044C \u0438\u0445 \u0432 \u043E\u0434\u0438\u043D \u043A\u043E\u0434 \u043D\u0435\u043B\u044C\u0437\u044F: \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043D\u0435\u0438\u0437\u043C\u0435\u043D\u044F\u0435\u043C\u043E\u0433\u043E \u0441\u0435\u0440\u0438\u0439\u043D\u043E\u0433\u043E \u043D\u043E\u043C\u0435\u0440\u0430, \u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0430\u0439\u0442 \u043C\u043E\u0436\u0435\u0442 \u043C\u0435\u043D\u044F\u0442\u044C\u0441\u044F. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0438 \u043F\u0435\u0447\u0430\u0442\u0430\u044E\u0442 \u043E\u0431\u0430."
        ]
      }
    ],
    faq: [
      {
        q: "DataMatrix \u2014 \u044D\u0442\u043E \u0442\u043E\u0442 \u0436\u0435 QR?",
        a: "\u041D\u0435\u0442. \u042D\u0442\u043E \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0432\u0443\u043C\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442: \u0434\u0440\u0443\u0433\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F, \u0434\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0434\u0430\u043D\u043D\u044B\u0445. \u0421\u043A\u0430\u043D\u0435\u0440\u044B \u043E\u0431\u044B\u0447\u043D\u043E \u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0431\u0430, \u043D\u043E \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u044B \u2014 \u0442\u043E\u043B\u044C\u043A\u043E QR."
      },
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C DataMatrix \u0434\u043B\u044F \u0441\u0432\u043E\u0435\u0433\u043E \u0443\u0447\u0451\u0442\u0430?",
        a: "\u0414\u0430, \u043D\u043E \u043D\u0443\u0436\u0435\u043D \u0441\u043A\u0430\u043D\u0435\u0440, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0435\u0433\u043E \u0447\u0438\u0442\u0430\u0435\u0442: \u043E\u0431\u044B\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u0441\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043D\u0435 \u0432\u0441\u0435\u0433\u0434\u0430. \u0414\u043B\u044F \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0437\u0430\u0434\u0430\u0447 \u043F\u0440\u043E\u0449\u0435 \u0432\u0437\u044F\u0442\u044C QR \u0438\u043B\u0438 Code 128."
      },
      {
        q: "\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u043A\u043E\u0434 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0438?",
        a: "\u0421\u0442\u0440\u043E\u043A\u0430 \u0441 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u043E\u043C \u0442\u043E\u0432\u0430\u0440\u0430, \u0441\u0435\u0440\u0438\u0439\u043D\u044B\u043C \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043E\u0447\u043D\u044B\u043C \u043A\u043E\u0434\u043E\u043C. \u041E\u043D\u0430 \u043D\u0430\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0443 \u0438 \u0433\u0430\u0441\u0438\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0435, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u0442\u043E\u0432\u0430\u0440 \u043D\u0435 \u043F\u0440\u043E\u0434\u0430\u0442\u044C."
      },
      {
        q: "\u041F\u043E\u0447\u0435\u043C\u0443 \u043D\u0430 \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0435 \u0438 QR, \u0438 DataMatrix?",
        a: "\u0423 \u043D\u0438\u0445 \u0440\u0430\u0437\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438: DataMatrix \u043D\u0443\u0436\u0435\u043D \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0435\u043C\u043E\u0441\u0442\u0438 \u0438 \u043A\u0430\u0441\u0441\u044B, QR \u2014 \u0434\u043B\u044F \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044F, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0431\u0440\u0435\u043D\u0434\u0430 \u0438\u043B\u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E."
      }
    ],
    cta: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C QR-\u043A\u043E\u0434",
    ctaHref: "/"
  },
  {
    slug: "chto-skaner-uznaet",
    title: "\u0427\u0442\u043E \u0441\u043A\u0430\u043D\u0435\u0440 \u0443\u0437\u043D\u0430\u0451\u0442 \u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043E\u0442\u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043B QR",
    description: "\u0427\u0442\u043E \u0432\u0438\u0434\u043D\u043E \u043F\u0440\u0438 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438 \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043A\u043E\u0434\u0430: \u043A\u0430\u043A\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F, \u0437\u0430\u0447\u0435\u043C \u043D\u0443\u0436\u0435\u043D \u0445\u0435\u0448 IP, \u0441\u0442\u0430\u0432\u044F\u0442\u0441\u044F \u043B\u0438 cookie \u0438 \u043C\u043E\u0436\u043D\u043E \u043B\u0438 \u0443\u0437\u043D\u0430\u0442\u044C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430.",
    h1: "\u0427\u0442\u043E \u0441\u043A\u0430\u043D\u0435\u0440 \u0443\u0437\u043D\u0430\u0451\u0442 \u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043E\u0442\u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043B QR",
    lede: "\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u2014 \u044D\u0442\u043E \u043D\u0435 \u0441\u043B\u0435\u0436\u043A\u0430, \u0430 \u0437\u0430\u043F\u0440\u043E\u0441. \u041D\u043E \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0432\u0441\u0451 \u0436\u0435 \u0437\u043D\u0430\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439, \u0438 \u0432\u0430\u0436\u043D\u043E \u043F\u043E\u043D\u0438\u043C\u0430\u0442\u044C, \u0447\u0442\u043E \u0438\u043C\u0435\u043D\u043D\u043E \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434: \u0441\u0435\u0440\u0432\u0435\u0440 \u0432\u0438\u0434\u0438\u0442 \u0444\u0430\u043A\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430, \u043D\u043E \u043D\u0435 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430"
    },
    sections: [
      {
        heading: "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442",
        paragraphs: [
          "\u041F\u043E\u043A\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u043D\u0435 \u043E\u0442\u043A\u0440\u043E\u0435\u0442 \u0441\u0441\u044B\u043B\u043A\u0443, \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442: QR \u2014 \u044D\u0442\u043E \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430, \u0430 \u043D\u0435 \u043C\u0430\u044F\u0447\u043E\u043A. \u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0442 \u0435\u0451 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E, \u0438 \u0434\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043F\u043E \u0430\u0434\u0440\u0435\u0441\u0443 \u043D\u0438\u043A\u0442\u043E \u043D\u0438 \u043E \u0447\u0451\u043C \u043D\u0435 \u0443\u0437\u043D\u0430\u0451\u0442.",
          "\u0414\u0430\u0436\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0441\u0435\u0440\u0432\u0435\u0440 \u0432\u0438\u0434\u0438\u0442 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441: \u0430\u0434\u0440\u0435\u0441 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B, \u0442\u0438\u043F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u044B\u0439 \u0440\u0435\u0433\u0438\u043E\u043D \u043F\u043E IP. \u042D\u0442\u043E \u0442\u043E \u0436\u0435 \u0441\u0430\u043C\u043E\u0435, \u0447\u0442\u043E \u043F\u0440\u0438 \u043D\u0430\u0431\u043E\u0440\u0435 \u0430\u0434\u0440\u0435\u0441\u0430 \u0432\u0440\u0443\u0447\u043D\u0443\u044E, \u2014 QR \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442."
        ]
      },
      {
        heading: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0437\u043D\u0430\u0435\u0442 \u0444\u0430\u043A\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430",
        paragraphs: [
          "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0434\u043E\u043C\u0435\u043D \u0441\u0435\u0440\u0432\u0438\u0441\u0430, \u0438 \u0440\u0435\u0434\u0438\u0440\u0435\u043A\u0442 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0432\u0435\u0440. \u0417\u043D\u0430\u0447\u0438\u0442, \u0441\u0435\u0440\u0432\u0438\u0441 \u0437\u043D\u0430\u0435\u0442 \u0432\u0440\u0435\u043C\u044F \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430, \u0441\u0442\u0440\u0430\u043D\u0443 \u043F\u043E \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0443 \u0438 \u0442\u0438\u043F \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0412\u0441\u0451 \u044D\u0442\u043E \u0430\u0433\u0440\u0435\u0433\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0432 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443: \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u043A\u0430\u043D\u043E\u0432, \u043E\u0442\u043A\u0443\u0434\u0430, \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u0438\u043B\u0438 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430.",
          "\u0427\u0442\u043E\u0431\u044B \u0441\u0447\u0438\u0442\u0430\u0442\u044C \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u043A\u0430\u043D\u044B, \u043D\u0443\u0436\u0435\u043D \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440. \u0417\u0434\u0435\u0441\u044C \u0435\u0441\u0442\u044C \u0434\u0432\u0430 \u043F\u0443\u0442\u0438: \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C cookie \u2014 \u0438\u043B\u0438 \u0441\u0447\u0438\u0442\u0430\u0442\u044C \u0445\u0435\u0448 \u0438\u0437 IP \u0438 \u0434\u043D\u044F. \u0412 Qrix \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0432\u0442\u043E\u0440\u043E\u0439: cookie \u043D\u0435 \u043D\u0443\u0436\u043D\u044B, \u0430 \u0445\u0435\u0448 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u044B\u0435 \u0441\u0443\u0442\u043A\u0438, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E \u043D\u0435\u043C\u0443 \u043D\u0435\u043B\u044C\u0437\u044F \u0441\u0432\u044F\u0437\u0430\u0442\u044C \u0432\u0447\u0435\u0440\u0430\u0448\u043D\u0438\u0439 \u0432\u0438\u0437\u0438\u0442 \u0441 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u043C."
        ]
      },
      {
        heading: "\u0427\u0435\u0433\u043E \u0443\u0437\u043D\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F",
        paragraphs: [
          "\u041A\u043E\u0434 \u043D\u0435 \u0437\u043D\u0430\u0435\u0442 \u043D\u0438 \u0438\u043C\u0435\u043D\u0438, \u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430, \u043D\u0438 \u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u043E\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F. \u041E\u043D \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C \u0438 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u2014 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u043D\u0443\u0436\u043D\u044B \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043F\u0440\u0438 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u0430\u0451\u0442.",
          "\u0421\u0442\u0440\u0430\u043D\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u043E IP \u0438 \u043C\u043E\u0436\u0435\u0442 \u043E\u0448\u0438\u0431\u0430\u0442\u044C\u0441\u044F: VPN \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0442\u0440\u0430\u043D\u0443, \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u2014 \u0433\u043E\u0440\u043E\u0434 \u0443\u0437\u043B\u0430 \u0441\u0432\u044F\u0437\u0438. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0446\u0438\u0444\u0440\u044B \xAB\u043E\u0442\u043A\u0443\u0434\u0430 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043B\u0438\xBB \u0441\u0442\u043E\u0438\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u043A\u0430\u043A \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440, \u0430 \u043D\u0435 \u043A\u0430\u043A \u0444\u0430\u043A\u0442.",
          "\u0418 \u0433\u043B\u0430\u0432\u043D\u043E\u0435: \u0441\u0430\u043C \u043F\u043E \u0441\u0435\u0431\u0435 \u043A\u043E\u0434 \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0442\u0440\u0435\u043A\u0435\u0440\u043E\u043C. \u041E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F, \u0442\u043E\u043B\u044C\u043A\u043E \u0435\u0441\u043B\u0438 \u0441\u0435\u0440\u0432\u0438\u0441 \u0441\u043E\u0437\u043D\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u043B\u0438\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435."
        ]
      },
      {
        heading: "\u041A\u0430\u043A \u0432\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u0441\u0435\u0440\u0432\u0438\u0441",
        paragraphs: [
          "\u0421\u043F\u0440\u043E\u0441\u0438\u0442\u0435, \u0447\u0442\u043E \u0438\u043C\u0435\u043D\u043D\u043E \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F: \u0441\u044B\u0440\u044B\u0435 IP \u0438\u043B\u0438 \u0445\u0435\u0448, \u0441\u0442\u0430\u0432\u044F\u0442\u0441\u044F \u043B\u0438 cookie, \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0442\u0441\u044F \u043B\u0438 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u0430\u043C, \u043A\u0430\u043A \u0434\u043E\u043B\u0433\u043E \u0436\u0438\u0432\u0443\u0442 \u0437\u0430\u043F\u0438\u0441\u0438. \u0425\u043E\u0440\u043E\u0448\u0438\u0439 \u0441\u0435\u0440\u0432\u0438\u0441 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043D\u0430 \u044D\u0442\u043E \u0432 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u0438, \u0430 \u043D\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0438\u0441\u044C\u043C\u0430 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443.",
          "\u0415\u0441\u043B\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043D\u0435 \u043D\u0443\u0436\u043D\u0430, \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u0432\u0441\u0435\u0433\u0434\u0430 \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u0435\u0435: \u043E\u043D \u043D\u0435 \u043F\u043E\u043A\u0438\u0434\u0430\u0435\u0442 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443. \u0415\u0441\u043B\u0438 \u043D\u0443\u0436\u043D\u0430, \u0432\u044B\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u043D\u0430\u0431\u043E\u0440 \u2014 \u0434\u0435\u043D\u044C, \u0441\u0442\u0440\u0430\u043D\u0430, \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E."
        ]
      }
    ],
    faq: [
      {
        q: "\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u043E QR-\u043A\u043E\u0434\u0443 \u043E\u0442\u0441\u043B\u0435\u0434\u0438\u0442\u044C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430?",
        a: "\u0421\u0430\u043C \u043A\u043E\u0434 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0438\u0447\u0435\u0433\u043E \u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0435. \u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0430\u043D\u043E\u043D\u0438\u043C\u043D\u044B\u0439 \u0444\u0430\u043A\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430, \u043D\u043E \u043D\u0435 \u043B\u0438\u0447\u043D\u043E\u0441\u0442\u044C, \u043D\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u043D\u0435 \u0442\u043E\u0447\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E."
      },
      {
        q: "\u0425\u0440\u0430\u043D\u0438\u0442 \u043B\u0438 Qrix IP-\u0430\u0434\u0440\u0435\u0441\u0430?",
        a: "\u041D\u0435\u0442. \u0414\u043B\u044F \u043F\u043E\u0434\u0441\u0447\u0451\u0442\u0430 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u043A\u0430\u043D\u043E\u0432 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0445\u0435\u0448 \u0438\u0437 \u0430\u0434\u0440\u0435\u0441\u0430, \u0441\u043E\u043B\u0438 \u0438 \u0434\u043D\u044F \u2014 \u0432 \u0441\u0430\u043C\u043E\u043C \u0432\u0438\u0434\u0435 IP \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0438 \u043D\u0435 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F."
      },
      {
        q: "\u0417\u0430\u0447\u0435\u043C \u043D\u0443\u0436\u043D\u044B cookie \u043F\u0440\u0438 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438?",
        a: "\u041E\u0431\u044B\u0447\u043D\u043E \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043B\u0435\u0438\u0442\u044C \u0432\u0438\u0437\u0438\u0442\u044B \u043E\u0434\u043D\u043E\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430. Qrix \u0438\u0445 \u043D\u0435 \u0441\u0442\u0430\u0432\u0438\u0442: \u0434\u043B\u044F \u0441\u0447\u0451\u0442\u0447\u0438\u043A\u0430 \u0441\u043A\u0430\u043D\u043E\u0432 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0434\u043D\u0435\u0432\u043D\u043E\u0433\u043E \u0445\u0435\u0448\u0430."
      },
      {
        q: "\u0427\u0442\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u043A\u043E\u0434\u0430 \u0432\u0438\u0434\u0438\u0442 \u0432 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0435?",
        a: "\u0427\u0438\u0441\u043B\u043E \u0441\u043A\u0430\u043D\u043E\u0432 \u043F\u043E \u0434\u043D\u044F\u043C, \u0441\u0442\u0440\u0430\u043D\u044B \u0438 \u0442\u0438\u043F \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430. \u0411\u0435\u0437 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445: \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u043F\u043E \u044D\u0442\u0438\u043C \u0446\u0438\u0444\u0440\u0430\u043C \u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u044C."
      }
    ],
    cta: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u0434",
    ctaHref: "/"
  }
];
var ru = { chrome: chrome2, pages: pages2 };

// src/landing/pages/fr.ts
var chrome3 = {
  htmlLang: "fr",
  langName: "Fran\xE7ais",
  tagline: "Pas de carr\xE9. Juste un code.",
  openApp: "Ouvrir le g\xE9n\xE9rateur",
  demoTitle: "Ce que contient ce code",
  faqTitle: "L'essentiel en bref",
  guidesTitle: "Autres guides",
  hubTitle: "Guides QR et codes-barres",
  hubLede: "Des guides concrets : Wi-Fi invit\xE9, logo dans le code, statique ou dynamique, types de codes-barres et marquage des produits.",
  groupQr: "QR",
  groupBarcode: "Code-barres",
  filterAll: "Tous",
  footerNote: "Les codes sont g\xE9n\xE9r\xE9s enti\xE8rement dans le navigateur : adresses, mots de passe et montants ne sont jamais envoy\xE9s.",
  breadcrumbHome: "G\xE9n\xE9rateur de QR codes",
  langSwitchLabel: "Langue de la page",
  footerAuthor: "Qrix \u2014 g\xE9n\xE9rateur de QR codes"
};
var pages3 = [
  {
    slug: "qr-code-wifi",
    title: "QR code Wi-Fi : vos invit\xE9s se connectent seuls",
    description: "Comment cr\xE9er un QR code Wi-Fi pour que vos invit\xE9s se connectent sans mot de passe sur un papier. Format WIFI:, \xE9chappement des caract\xE8res et r\xE9seau masqu\xE9.",
    h1: "QR code Wi-Fi : vos invit\xE9s se connectent sans mot de passe sur un papier",
    lede: "On pointe l'appareil photo du t\xE9l\xE9phone, et le syst\xE8me propose de se connecter au r\xE9seau. Plus besoin de dicter le mot de passe ni de l'\xE9peler lettre par lettre.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Type de chiffrement, nom du r\xE9seau et mot de passe : tout est dans le code"
    },
    sections: [
      {
        heading: "Comment \xE7a fonctionne",
        paragraphs: [
          "Le QR contient une cha\xEEne au format WIFI: qui r\xE9unit quatre champs : le type de chiffrement (T), le nom du r\xE9seau (S), le mot de passe (P) et l'indicateur de r\xE9seau masqu\xE9 (H). Le t\xE9l\xE9phone la d\xE9coupe et pr\xE9remplit la fen\xEAtre de connexion du syst\xE8me. Aucune application et aucune connexion internet ne sont n\xE9cessaires : l'information est d\xE9j\xE0 dans l'image.",
          "Le code fonctionne donc ind\xE9finiment : il ne renvoie vers aucun site, ne d\xE9pend d'aucun h\xE9bergement et continuera de s'ouvrir m\xEAme apr\xE8s un changement de fournisseur d'acc\xE8s. Seul l'\xE9tat physique peut l'ab\xEEmer : soleil, eau ou impression trop petite."
        ]
      },
      {
        heading: "Les caract\xE8res qui cassent le code",
        paragraphs: [
          "Dans le format WIFI:, les s\xE9parateurs sont le point-virgule, les deux-points, la virgule, l'antislash et le guillemet double. Si le mot de passe en contient un, il faut l'\xE9chapper avec un antislash, sinon le t\xE9l\xE9phone coupe le mot de passe au s\xE9parateur et la connexion \xE9choue.",
          "Qrix applique l'\xE9chappement normalis\xE9 automatiquement : un mot de passe du type `coffee;2026` ne se retrouve pas scind\xE9 en deux. M\xEAme chose pour les accents dans le nom du r\xE9seau : ils sont encod\xE9s en UTF-8 et lus correctement par les t\xE9l\xE9phones."
        ]
      },
      {
        heading: "O\xF9 l'afficher",
        paragraphs: [
          "Sur le comptoir de l'accueil, sur une table de caf\xE9, dans une salle de r\xE9union, sur le Wi-Fi invit\xE9 d'un appartement, dans l'espace d'attente d'un salon. Le plus pratique est de le placer pr\xE8s d'une prise ou bien en vue \xE0 l'entr\xE9e, l\xE0 o\xF9 le visiteur a d\xE9j\xE0 son t\xE9l\xE9phone en main.",
          "Pour l'imprim\xE9, prenez le SVG : il ne perd pas en nettet\xE9 \xE0 l'agrandissement et s'imprime \xE0 n'importe quelle taille. Pour un \xE9cran ou une messagerie, un PNG suffit. Le c\xF4t\xE9 minimal du code tourne autour de 2 centim\xE8tres en impression, sinon l'appareil photo ne distingue plus les modules."
        ]
      },
      {
        heading: "\xC0 garder en t\xEAte",
        paragraphs: [
          "Le QR code ne chiffre pas le mot de passe : quiconque le voit obtient l'acc\xE8s au r\xE9seau. N'affichez donc pas celui du r\xE9seau principal : cr\xE9ez plut\xF4t un SSID invit\xE9 distinct, que vous pouvez changer en une manipulation sans reconfigurer les appareils de travail.",
          "Et ne donnez pas au r\xE9seau invit\xE9 l'acc\xE8s aux ressources locales : imprimantes, NAS, cam\xE9ras. Le QR r\xE9pond au besoin de se connecter vite, pas \xE0 celui de se connecter de fa\xE7on s\xFBre."
        ]
      }
    ],
    faq: [
      {
        q: "Faut-il internet pour se connecter avec ce code ?",
        a: "Non. Les informations du r\xE9seau sont dans le code lui-m\xEAme, le t\xE9l\xE9phone n'a rien \xE0 t\xE9l\xE9charger. Internet arrive une fois la connexion \xE9tablie."
      },
      {
        q: "Que faire s'il faut changer le mot de passe ?",
        a: "Un code statique doit \xEAtre r\xE9imprim\xE9. C'est justement pourquoi on cr\xE9e un r\xE9seau invit\xE9 \xE0 part : changer son mot de passe co\xFBte moins cher que refaire les affiches de tout l'\xE9tablissement."
      },
      {
        q: "Pourquoi l'appareil photo voit le code mais ne propose pas de se connecter ?",
        a: "Le plus souvent, le type de chiffrement manque ou il est erron\xE9. Autre possibilit\xE9 : le code est trop petit ou ab\xEEm\xE9, le t\xE9l\xE9phone lit l'adresse mais ne d\xE9code pas la cha\xEEne WIFI:. V\xE9rifiez le code avec un scanner avant l'impression."
      },
      {
        q: "Peut-on faire un seul code pour plusieurs r\xE9seaux ?",
        a: "Non, un code correspond \xE0 un r\xE9seau. Pour deux r\xE9seaux, il faut deux codes ou une page d'instructions avec un lien."
      }
    ],
    cta: "Cr\xE9er un code Wi-Fi",
    ctaHref: "/?type=wifi"
  },
  {
    slug: "qr-code-avec-logo",
    title: "QR code avec logo : la marque dans le code",
    description: "Comment cr\xE9er un QR code avec logo sans le rendre illisible : d\xE9coupe des modules au lieu d'une image pos\xE9e dessus, correction d'erreur et rendu vectoriel SVG.",
    h1: "QR code avec logo : la marque dans le code, pas par-dessus",
    lede: "Le logo n'est pas coll\xE9 au-dessus : les modules qu'il occupe sont d\xE9coup\xE9s, une marge nette reste autour, et le code se lit toujours au scanner.",
    demo: {
      value: "https://qr-ix.com/",
      label: "Lien vers le g\xE9n\xE9rateur : le logo est d\xE9coup\xE9 dans les modules, pas superpos\xE9"
    },
    sections: [
      {
        heading: "Pourquoi on ne pose pas simplement une image",
        paragraphs: [
          "Un QR code est une grille de modules, o\xF9 chaque carr\xE9 porte des bits de donn\xE9es et des informations de service. Si une image recouvre une partie des modules, les donn\xE9es sont perdues. La correction d'erreur compense en partie ces pertes : au niveau H, le code tol\xE8re jusqu'\xE0 30 % de surface perdue, mais on franchit vite la limite \xE0 l'aveugle, surtout sur les liens courts o\xF9 il y a moins de modules.",
          "\xAB Poser le logo au centre dans un logiciel \xBB rel\xE8ve donc du hasard. Tant\xF4t \xE7a se lit, tant\xF4t non, et on le d\xE9couvre en g\xE9n\xE9ral apr\xE8s l'impression du tirage."
        ]
      },
      {
        heading: "Comment Qrix proc\xE8de",
        paragraphs: [
          "Les modules sous le logo ne sont pas recouverts : ils sont retir\xE9s du code, et le motif autour est recalcul\xE9 avec une marge nette. Si vous changez la taille, l'espacement ou l'arrondi, la zone d\xE9coup\xE9e est recalcul\xE9e en m\xEAme temps.",
          "Si le logo devient trop grand pour le niveau de correction choisi, l'interface pr\xE9vient avant l'export, et non apr\xE8s. Ce n'est pas une garantie valable pour tous les scanners du monde, mais cela supprime la fa\xE7on la plus courante de ruiner un code."
        ]
      },
      {
        heading: "Taille et correction d'erreur",
        paragraphs: [
          "Gardez le logo dans un ordre de grandeur d'un quart de la surface du code et r\xE9glez la correction sur H. Mieux vaut un logo contrast\xE9 et sans petits d\xE9tails : sur un \xE9cran r\xE9duit ou un scanner bon march\xE9, les traits fins se m\xE9langent.",
          "Testez imp\xE9rativement le code final sur deux ou trois t\xE9l\xE9phones et en faible luminosit\xE9. Un code \xE9l\xE9gant qui ne se lit pas dans la rue n'est qu'une image."
        ]
      },
      {
        heading: "Le logo reste vectoriel",
        paragraphs: [
          "Un logo SVG est int\xE9gr\xE9 au fichier sous forme de trac\xE9s r\xE9els, et non d'une image matricielle plac\xE9e en dessous. Dans Figma et Illustrator, ce code s'ouvre comme un vecteur : on peut l'agrandir jusqu'au format d'une enseigne sans perte de qualit\xE9.",
          "Le logo vient de votre fichier et il est trait\xE9 dans le navigateur : il n'est pas envoy\xE9 \xE0 un serveur. C'est utile si le logo contient une marque non publi\xE9e ou des droits appartenant \xE0 un tiers."
        ]
      }
    ],
    faq: [
      {
        q: "Quelle taille le logo peut-il atteindre ?",
        a: "En pratique, environ un quart de la surface du code avec la correction H. Au-del\xE0, le risque augmente qu'un scanner bon march\xE9 ne suive pas, surtout si le lien est court."
      },
      {
        q: "Faut-il vraiment la correction H ?",
        a: "Pour un code avec logo, oui, c'est le minimum raisonnable. H restaure jusqu'\xE0 30 % de surface ab\xEEm\xE9e, Q jusqu'\xE0 25 %."
      },
      {
        q: "Peut-on charger son propre logo ?",
        a: "Oui, en PNG ou en SVG jusqu'\xE0 1 Mo. Le fichier est trait\xE9 localement dans le navigateur et n'est envoy\xE9 nulle part."
      },
      {
        q: "Que faire si le code avec logo ne se lit pas ?",
        a: "R\xE9duisez le logo, augmentez la marge autour du code et passez la correction en H. Si cela ne suffit pas, retirez la forme d\xE9corative des modules : elle aussi consomme de la surface."
      }
    ],
    cta: "Ajouter un logo au code",
    ctaHref: "/"
  },
  {
    slug: "qr-code-bitcoin",
    title: "QR code Bitcoin : adresse, montant et libell\xE9",
    description: "QR code Bitcoin au standard BIP-21 : adresse, montant, libell\xE9 et message. Comment le portefeuille pr\xE9remplit le montant et pourquoi la pr\xE9cision compte.",
    h1: "QR code Bitcoin : adresse, montant et libell\xE9 au format BIP-21",
    lede: "Le portefeuille remplit l'adresse et le montant tout seul : le payeur ne recopie pas l'adresse \xE0 la main et ne se trompe pas du nombre de z\xE9ros.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Adresse, montant de 0.015 BTC et libell\xE9 du destinataire, au standard BIP-21"
    },
    sections: [
      {
        heading: "Ce que contient le code",
        paragraphs: [
          "Une demande de paiement en bitcoin est d\xE9crite par le standard BIP-21 : le sch\xE9ma bitcoin:, l'adresse, puis, apr\xE8s le point d'interrogation, des param\xE8tres. amount fixe le montant, label le nom du destinataire, message un texte libre que le payeur verra.",
          "Le montant s'exprime en BTC sous forme d\xE9cimale, et non en satoshi. C'est une source fr\xE9quente de confusion : un code assembl\xE9 \xAB \xE0 vue \xBB injecte un montant cent millions de fois trop grand ou trop petit."
        ]
      },
      {
        heading: "La pr\xE9cision du montant",
        paragraphs: [
          "0.015 BTC n'est pas repr\xE9sentable exactement en virgule flottante binaire, un calcul na\xEFf donne donc 0.01499999. Qrix convertit le montant via BigInt, et ce qui entre dans le code est exactement ce que vous avez saisi.",
          "Pour les cryptomonnaies, ce n'est pas du p\xE9dantisme : un \xE9cart d'un satoshi signifie que le portefeuille affichera un montant diff\xE9rent de celui convenu, et que le paiement devra \xEAtre rapproch\xE9 \xE0 la main."
        ]
      },
      {
        heading: "Des r\xE9seaux, des sch\xE9mas",
        paragraphs: [
          "Bitcoin, Litecoin et Dogecoin utilisent BIP-21. Ethereum passe par ERC-681, o\xF9 le montant se compte en wei. Solana utilise Solana Pay, TON dispose de son propre sch\xE9ma en nanoton. Un \xAB adresse et montant \xBB universel n'existe pas : c'est pourquoi les codes issus de services qui appliquent un seul gabarit \xE0 tout ne remplissent souvent pas le montant.",
          "Qrix construit le sch\xE9ma r\xE9seau par r\xE9seau et contr\xF4le le format de l'adresse : base58, bech32, hex. Pour les jetons comme USDT, seule l'adresse entre dans le code : c'est le portefeuille qui d\xE9termine le r\xE9seau et le contrat."
        ]
      },
      {
        heading: "Ce que le QR ne r\xE8gle pas",
        paragraphs: [
          "Le code contient une adresse et un montant, rien de plus. Les cl\xE9s priv\xE9es n'y figurent pas, et aucune signature ne peut \xEAtre falsifi\xE9e via un QR. Il ne prot\xE8ge pas non plus d'une substitution d'adresse : quelqu'un qui acc\xE8de \xE0 votre mise en page peut remplacer le code entier.",
          "On v\xE9rifie donc toujours \xE0 l'\u0153il les premiers et derniers caract\xE8res de l'adresse, et pour les grosses sommes on contr\xF4le l'adresse dans le portefeuille lui-m\xEAme. Le QR supprime les fautes de frappe, il ne remplace pas l'attention."
        ]
      }
    ],
    faq: [
      {
        q: "Peut-on faire un code sans montant ?",
        a: "Oui. Le portefeuille ne pr\xE9remplit alors que l'adresse et le payeur saisit le montant lui-m\xEAme, ce qui convient aux dons et aux pourboires."
      },
      {
        q: "Pourquoi le portefeuille ouvre l'adresse sans remplir le montant ?",
        a: "Le sch\xE9ma ne correspond probablement pas au r\xE9seau : par exemple BIP-21 pour un r\xE9seau qui ne le prend pas en charge, ou un montant en satoshi au lieu de BTC."
      },
      {
        q: "Est-il s\xFBr de publier un tel code ?",
        a: "Oui. Le code ne contient qu'une adresse publique et un montant. Les cl\xE9s priv\xE9es, la phrase seed et les mots de passe n'y entrent jamais."
      },
      {
        q: "Lightning est-il pris en charge ?",
        a: "Non. Les paiements Lightning utilisent un format distinct, BOLT11 : c'est un autre sch\xE9ma, et un code bitcoin classique ne le remplace pas."
      }
    ],
    cta: "Cr\xE9er un code Bitcoin",
    ctaHref: "/?type=crypto&coin=btc"
  },
  {
    slug: "qr-code-svg",
    title: "QR code en SVG : un seul vecteur pour l'impression",
    description: "Pourquoi l'imprim\xE9 demande du SVG et non du PNG : un seul trac\xE9 vectoriel au lieu de cent calques, de vrais trous dans les rep\xE8res et un libell\xE9 en courbes.",
    h1: "QR code en SVG : un seul vecteur pour l'impression et les maquettes",
    lede: "Tout le code tient dans un seul trac\xE9 vectoriel. Dans Figma et Illustrator, c'est un objet unique qui s'agrandit au format d'une enseigne sans perte de qualit\xE9.",
    demo: {
      value: "https://example.com/poster",
      label: "Lien pour une maquette imprim\xE9e : le code reste vectoriel \xE0 toute taille"
    },
    sections: [
      {
        heading: "Pourquoi pas du PNG",
        paragraphs: [
          "Le PNG est une image matricielle : une grille de pixels de taille fixe. \xC0 l'\xE9cran, il passe bien, mais d\xE8s qu'on l'agrandit dans une maquette ou \xE0 l'impression, les bords des modules bavent et les petits \xE9l\xE9ments se m\xE9langent. Le scanner a besoin de limites nettes, pas de lissage.",
          "Pour une carte de visite ou un flyer, un PNG de 1000 pixels suffit souvent. Pour une b\xE2che, une enseigne ou un emballage, il faut du vectoriel : sinon l'imprimeur refuse simplement le fichier, ou imprime une bouillie."
        ]
      },
      {
        heading: "Un seul trac\xE9 au lieu de cent calques",
        paragraphs: [
          "\xC0 l'export Qrix, les modules, les contours des motifs de rep\xE9rage et leur noyau central sont r\xE9unis dans un unique \xE9l\xE9ment path avec la r\xE8gle de remplissage nonzero. Les contours int\xE9rieurs des rep\xE8res tournent dans le sens antihoraire et produisent de vrais trous, et non des pastilles blanches.",
          "La diff\xE9rence en pratique : dans Illustrator et Figma, le fichier s'ouvre comme un objet unique. On peut le colorer, le mettre \xE0 l'\xE9chelle et le poser sur une maquette sans d\xE9monter cent carr\xE9s s\xE9par\xE9s."
        ]
      },
      {
        heading: "Contraintes d'impression",
        paragraphs: [
          "Laissez une zone de silence autour du code : au minimum quatre modules, et davantage si possible. N'imprimez pas sur du brillant, du film m\xE9tallis\xE9 ou un fond sombre : les reflets et le faible contraste tuent la lecture plus vite qu'une erreur dans les donn\xE9es.",
          "La taille minimale sur papier tourne autour de 2 centim\xE8tres de c\xF4t\xE9, davantage pour les liens longs. V\xE9rifiez la maquette sur une imprimante r\xE9elle et scannez \xE0 la distance depuis laquelle les gens scanneront."
        ]
      },
      {
        heading: "Le libell\xE9 reste vectoriel lui aussi",
        paragraphs: [
          "Si vous activez le libell\xE9 sous le code, le texte est converti en courbes de sa propre police. Dans la maquette, il ne sera pas remplac\xE9 par une police syst\xE8me et ne se d\xE9calera pas \xE0 l'ouverture sur une autre machine, ce qui arrive justement souvent aux calques de texte dans les fichiers qu'on re\xE7oit.",
          "Le libell\xE9 se place en dehors de la zone de silence du symbole : il n'affecte donc pas la lecture, conform\xE9ment au standard."
        ]
      }
    ],
    faq: [
      {
        q: "Quelle r\xE9solution pour le PNG, alors ?",
        a: "Pour l'impression, prenez au moins 1000 pixels de c\xF4t\xE9 et v\xE9rifiez la taille physique : 300 dpi pour 5 centim\xE8tres, c'est environ 590 pixels."
      },
      {
        q: "Peut-on obtenir du CMYK ?",
        a: "Le SVG stocke la couleur en RGB. Pour l'imprimeur, convertissez dans la maquette ou \xE0 l'export PDF : mieux vaut le faire une seule fois et contr\xF4ler sur une \xE9preuve."
      },
      {
        q: "Faut-il un fond perdu ?",
        a: "Si le code est proche du bord, oui, ajoutez un fond perdu dans la maquette. Mais gardez le code lui-m\xEAme \xE0 distance de la ligne de coupe, pour qu'il ne soit pas rogn\xE9."
      },
      {
        q: "Le SVG convient-il \xE0 la broderie ou \xE0 la gravure ?",
        a: "Pour la gravure, en g\xE9n\xE9ral oui, si les contours sont nets. Pour la broderie, une pr\xE9paration sp\xE9cifique est n\xE9cessaire : les modules fins se perdent dans les points, il vaut mieux agrandir le code et simplifier la forme."
      }
    ],
    cta: "T\xE9l\xE9charger le code en SVG",
    ctaHref: "/"
  },
  {
    slug: "istoriya-qr-kodov",
    title: "Histoire du QR code : du stock de pi\xE8ces au menu du caf\xE9",
    description: "Comment Denso Wave a invent\xE9 le QR code en 1994 : pourquoi les usines automobiles en avaient besoin, ce que le jeu de go y fait et pourquoi le standard s'est impos\xE9.",
    h1: "Histoire du QR code : du stock de pi\xE8ces au menu du caf\xE9",
    lede: "Le QR code n'a pas \xE9t\xE9 invent\xE9 pour la publicit\xE9. Il est n\xE9 dans une usine pour scanner plus vite les pi\xE8ces sur une cha\xEEne \u2014 et trente ans plus tard, il a atterri sur les tables de caf\xE9.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "La toute premi\xE8re ligne qu'on aurait pu mettre dans un code"
    },
    sections: [
      {
        heading: "Le probl\xE8me d'origine",
        paragraphs: [
          "Au d\xE9but des ann\xE9es quatre-vingt-dix, chez Denso, fabricant de composants automobiles, les pi\xE8ces portaient de simples codes-barres lin\xE9aires. Un code contenait peu : une r\xE9f\xE9rence, parfois un lot. Les op\xE9rateurs scannaient plusieurs \xE9tiquettes \xE0 la suite, et sur une cha\xEEne chaque seconde perdue se multiplie par des milliers d'op\xE9rations par jour.",
          "Il fallait un code plus riche et plus rapide \xE0 lire, sous n'importe quel angle : l'op\xE9rateur passe le lecteur sur la pi\xE8ce au lieu de viser une bande droite. Un code-barres lin\xE9aire ne sait pas faire cela \u2014 il n'encode les donn\xE9es que sur sa largeur, sur une seule ligne."
        ]
      },
      {
        heading: "Du plateau de go \xE0 une grille de modules",
        paragraphs: [
          "L'\xE9quipe \xE9tait dirig\xE9e par Masahiro Hara. Selon son r\xE9cit, l'id\xE9e vient du plateau de go : la position des pierres sur une grille peut se coder aussi dens\xE9ment que des cases noires et blanches. C'est ainsi qu'une matrice bidimensionnelle de modules a remplac\xE9 une rang\xE9e de barres.",
          "Pour que le code se lise dans n'importe quelle position, trois carr\xE9s de rep\xE9rage ont \xE9t\xE9 plac\xE9s dans les angles \u2014 les trois carr\xE9s que la cam\xE9ra utilise pour trouver le code et comprendre son orientation. Le lecteur s'appuie sur eux : le code peut \xEAtre pos\xE9 de travers, \xE0 l'envers ou l\xE9g\xE8rement inclin\xE9, il suffit que les trois rep\xE8res soient visibles.",
          "Le nom Quick Response \u2014 \xAB r\xE9ponse rapide \xBB \u2014 traduisait l'exigence principale : la reconnaissance devait \xEAtre nettement plus rapide que celle d'un code-barres. Le premier prototype fonctionnel date de 1994."
        ]
      },
      {
        heading: "Un standard que personne n'a verrouill\xE9",
        paragraphs: [
          "En 1999, le code entre dans la norme japonaise JIS X 0510, en 2000 dans l'ISO/IEC 18004. La sp\xE9cification fixe les versions de 21\xD721 \xE0 177\xD7177 modules, quatre niveaux de correction d'erreur et les r\xE8gles d'encodage du texte, des chiffres et des octets.",
          "La correction d'erreur explique en partie son succ\xE8s. La redondance est pr\xE9vue d'avance : au niveau H, jusqu'\xE0 30 % de la surface peuvent \xEAtre perdus et le message reste lisible. C'est pourquoi un logo au centre, une \xE9tiquette us\xE9e ou un reflet ne tuent g\xE9n\xE9ralement pas le code.",
          "Denso Wave d\xE9tenait un brevet, mais n'a jamais r\xE9clam\xE9 de redevances et a publi\xE9 la sp\xE9cification. Cette ouverture a fait du QR un standard commun : n'importe qui pouvait fabriquer lecteurs et g\xE9n\xE9rateurs sans autorisation."
        ]
      },
      {
        heading: "Comment le code a quitt\xE9 l'usine",
        paragraphs: [
          "Le QR s'est d'abord impos\xE9 au Japon : cartes de visite, billets, emballages, et des t\xE9l\xE9phones capables de le lire plus t\xF4t qu'ailleurs. Ailleurs, il est longtemps rest\xE9 exotique \u2014 il fallait un lecteur, puis une application d\xE9di\xE9e.",
          "Le tournant est venu quand les cam\xE9ras des smartphones ont su le lire seules : en 2017, le scanner est apparu directement dans l'appareil photo d'iOS 11, et Android a propos\xE9 la m\xEAme chose via les services Google. Puis la pand\xE9mie de 2020 a banalis\xE9 le QR : menus, contr\xF4les d'acc\xE8s, paiements, cartes d'embarquement.",
          "Le code lui-m\xEAme n'a presque pas chang\xE9 \u2014 c'est ce qui l'entoure qui a chang\xE9. Des codes dynamiques dont le lien se modifie apr\xE8s impression sont apparus, avec des statistiques de scans. La matrice reste la m\xEAme grille, invent\xE9e pour un entrep\xF4t."
        ]
      }
    ],
    faq: [
      {
        q: "Qui a invent\xE9 le QR code et quand ?",
        a: "L'\xE9quipe de Denso Wave dirig\xE9e par Masahiro Hara, en 1994. La demande \xE9tait industrielle : lire plus vite et plus s\xFBrement les donn\xE9es des pi\xE8ces en usine."
      },
      {
        q: "Pourquoi l'appelle-t-on Quick Response ?",
        a: "Litt\xE9ralement \xAB r\xE9ponse rapide \xBB : le code devait remplacer le code-barres, plus lent \xE0 lire et de moindre capacit\xE9."
      },
      {
        q: "Le QR code est-il un standard ouvert ?",
        a: "Oui. La sp\xE9cification est publi\xE9e et fix\xE9e dans l'ISO/IEC 18004, et Denso Wave ne per\xE7oit pas de redevances."
      },
      {
        q: "Est-il vrai qu'un code partiellement masqu\xE9 reste lisible ?",
        a: "Oui, gr\xE2ce \xE0 la correction d'erreur. Au niveau H, jusqu'\xE0 30 % de la surface peuvent manquer et le code se lit encore \u2014 d'o\xF9 les logos au centre."
      }
    ],
    cta: "Cr\xE9er son QR code",
    ctaHref: "/"
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "QR statique ou dynamique : diff\xE9rences et choix",
    description: "Ce qui distingue un QR statique d'un QR dynamique : ce qu'il contient, la possibilit\xE9 de changer le lien apr\xE8s impression, l'origine des statistiques et le prix de la souplesse.",
    h1: "QR statique ou dynamique : diff\xE9rences et choix",
    lede: "L'un contient les donn\xE9es elles-m\xEAmes, l'autre une adresse courte. Tout en d\xE9coule : peut-on changer le contenu apr\xE8s impression, faut-il un serveur et que se passe-t-il si le service ferme.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Une adresse courte : derri\xE8re elle, un lien modifiable"
    },
    sections: [
      {
        heading: "Ce que contient le code",
        paragraphs: [
          "Un code statique porte les donn\xE9es : adresse d'un site, texte, cha\xEEne Wi-Fi, num\xE9ro de t\xE9l\xE9phone. Le t\xE9l\xE9phone lit la matrice et obtient la valeur imm\xE9diatement, sans interm\xE9diaire. On peut l'imprimer sur un carton, l'ins\xE9rer dans un PDF et l'oublier : il fonctionne tant que l'image reste lisible.",
          "Un code dynamique porte une adresse courte du type qr-ix.com/d/abc123. Le t\xE9l\xE9phone ouvre cette adresse, le serveur regarde ce qui est enregistr\xE9 dans le code et envoie la personne plus loin, vers le nouveau lien. La matrice ne change pas ; la r\xE9ponse du serveur, si.",
          "D'o\xF9 la cons\xE9quence principale : un code statique ne se reprogramme pas. Si le lien devient obsol\xE8te, il faut r\xE9imprimer. Un code dynamique se modifie autant de fois que n\xE9cessaire, tant que l'enregistrement sur le serveur existe."
        ]
      },
      {
        heading: "Ce qui est possible et ce qui ne l'est pas",
        paragraphs: [
          "Un code dynamique apporte deux choses qu'un statique n'a pas : la modification du contenu apr\xE8s impression et les statistiques de scans. On voit combien de fois le code a \xE9t\xE9 scann\xE9, quels jours, depuis quels pays et sur quels appareils. Cela permet aussi de comparer deux emplacements ou deux tirages sans retoucher la maquette.",
          "Mais la souplesse ne concerne que le lien. Si le code doit contenir des donn\xE9es et non une adresse \u2014 Wi-Fi, cha\xEEne de paiement Bitcoin, vCard \u2014, le dynamique n'a pas de sens : le t\xE9l\xE9phone attend ces donn\xE9es dans le code, pas une page qui les affiche. Un tel code reste statique quel que soit le service.",
          "La r\xE8gle honn\xEAte est donc simple : on rend dynamique ce qu'une personne ouvre comme un lien. Le reste est statique, ce n'est pas une limite mais une propri\xE9t\xE9 du format."
        ]
      },
      {
        heading: "Ce que co\xFBte la souplesse",
        paragraphs: [
          "Un code dynamique d\xE9pend d'un serveur. Tant que le service vit, le lien change et les statistiques s'accumulent. Si le service ferme, tous les codes imprim\xE9s du tirage cessent de mener quelque part : la matrice reste sur le carton, mais il n'y a plus de r\xE9ponse derri\xE8re. C'est le risque principal, \xE0 garder en t\xEAte pour un emballage destin\xE9 \xE0 durer des ann\xE9es.",
          "Il y a aussi un co\xFBt de confidentialit\xE9 : un code statique ne touche jamais au r\xE9seau, un code dynamique sait qu'il a \xE9t\xE9 scann\xE9. Un bon service collecte peu \u2014 comptage par empreinte d'IP et de jour, sans adresses brutes ni cookies. Mais le fait du scan passe tout de m\xEAme par un serveur.",
          "Troisi\xE8me co\xFBt : le hors-ligne. Un code statique se lit dans l'avion, dans une mine ou au sous-sol : la donn\xE9e est d\xE9j\xE0 dans l'image. Un code dynamique sans r\xE9seau ouvrira la page du navigateur, mais la redirection n'aura pas lieu."
        ]
      },
      {
        heading: "Comment choisir",
        paragraphs: [
          "Choisissez le statique si le contenu ne changera pas : adresse d'un site, Wi-Fi invit\xE9, contact sur une carte de visite, num\xE9ro sur un emballage, notice. C'est moins cher, plus fiable et ind\xE9pendant du serveur d'autrui.",
          "Choisissez le dynamique si le contenu peut changer, s'il faut des statistiques ou si plusieurs codes partagent une m\xEAme destination : menu de caf\xE9, campagne sur un flyer, promo sur un emballage, lien dans une publication \xE0 rediriger plus tard.",
          "Il existe aussi un compromis : imprimer un code statique qui pointe vers votre propre page de redirection. Vous gardez alors la main sur la dur\xE9e de vie du lien \u2014 aussi longtemps que votre domaine existe."
        ]
      }
    ],
    faq: [
      {
        q: "Peut-on transformer un code statique en code dynamique ?",
        a: "Non. Les donn\xE9es sont d\xE9j\xE0 fix\xE9es dans la matrice, l'ancien code continuera de mener au m\xEAme endroit. Seul un nouveau code imprim\xE9 peut devenir dynamique."
      },
      {
        q: "Que devient un code dynamique si le service ferme ?",
        a: "Le code cesse de fonctionner : la matrice pointe vers le domaine du service et, sans r\xE9ponse, il n'y a pas de redirection. Pour un emballage durable, choisissez un service de confiance ou gardez la redirection sur votre domaine."
      },
      {
        q: "Les codes dynamiques comptent-ils les scans sans cookies ?",
        a: "Oui. Compter le fait de la visite suffit : jour, pays et type d'appareil. Qrix ne stocke pas d'IP brute et ne pose pas de cookies \u2014 un compteur n'en a pas besoin."
      },
      {
        q: "Pourquoi le Wi-Fi et la crypto ne peuvent-ils pas \xEAtre dynamiques ?",
        a: "Le t\xE9l\xE9phone attend les donn\xE9es dans le code : une cha\xEEne WIFI: avec le mot de passe ou une URI de paiement. Un lien vers une page ne connecte pas au r\xE9seau et ne remplit pas l'adresse d'un portefeuille."
      }
    ],
    cta: "Cr\xE9er un QR code",
    ctaHref: "/"
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "\xC0 quoi servent encore les QR codes : 20 usages",
    description: "Un QR code n'est pas qu'un lien vers un site. Wi-Fi invit\xE9, carte de visite, menu, inventaire, cartels de mus\xE9e et une dizaine d'autres t\xE2ches o\xF9 il fait gagner du temps.",
    h1: "\xC0 quoi servent encore les QR codes : 20 usages",
    lede: "Le plus souvent, un QR m\xE8ne \xE0 un site. Le format sait faire plus : connecter \xE0 un r\xE9seau, enregistrer un contact, ouvrir une notice, \xE9tiqueter du mat\xE9riel ou raconter un objet de mus\xE9e.",
    demo: {
      value: "20 usages : menu, Wi-Fi, carte, billet, stock",
      label: "Du texte simple : un code peut aussi porter un message"
    },
    sections: [
      {
        heading: "Maison et quotidien",
        paragraphs: [
          "Le Wi-Fi invit\xE9 sur le frigo est le cas le plus \xE9vident : personne n'\xE9pelle le mot de passe, l'invit\xE9 vise et se connecte. \xC0 c\xF4t\xE9, une carte de visite vCard : le contact entre dans le t\xE9l\xE9phone d'un geste, sans taper de chiffres.",
          "\xC9lectrom\xE9nager : un code sur la machine \xE0 laver ou la cafeti\xE8re ouvre la notice ou la page des consommables. Une \xE9tag\xE8re d'outils, un carton de guirlandes, un tiroir de documents \u2014 une \xE9tiquette dit ce qu'il y a dedans sans l'ouvrir.",
          "Plantes d'int\xE9rieur : un code par pot, avec le nom, la fr\xE9quence d'arrosage et la date du rempotage. Une valise avec un code sur la poign\xE9e : si elle se perd, celui qui la trouve sait o\xF9 \xE9crire, et votre num\xE9ro n'est pas imprim\xE9 \xE0 vue."
        ]
      },
      {
        heading: "Commerce et entreprise",
        paragraphs: [
          "Menu, paiement, avis et fid\xE9lit\xE9 forment la base des caf\xE9s et des salons. Un code sur la table remplace la pile de menus plastifi\xE9s, un code en caisse ouvre la page d'avis, un code en vitrine m\xE8ne \xE0 la fiche produit avec tailles et stock.",
          "Promo sur l'emballage : on photographie le code du carton et on arrive sur l'offre. C'est pr\xE9cis\xE9ment l\xE0 que la diff\xE9rence entre statique et dynamique compte \u2014 un code statique ne saura jamais que la campagne est termin\xE9e.",
          "\xC9v\xE9nements : badge de participant, programme du colloque, lien pour joindre l'organisateur, QR sur une diapositive au lieu d'une longue adresse que personne ne tapera."
        ]
      },
      {
        heading: "Production et entrep\xF4t",
        paragraphs: [
          "Inventaire : un code sur une machine, un rayon ou une caisse ouvre la fiche de l'objet \u2014 num\xE9ro de s\xE9rie, responsable, historique des r\xE9parations. On scanne sur le terrain, l\xE0 o\xF9 ouvrir un ordinateur n'a pas de sens.",
          "Check-lists et rondes : un code sur une armoire ou un point de service ouvre le formulaire d'inspection, et l'op\xE9rateur coche sur place. Plus simple qu'une feuille papier qui se perd.",
          "Logistique : lignes de bon de livraison, adresses, num\xE9ros de conteneur. Les entrep\xF4ts utilisent surtout des codes-barres et du DataMatrix, mais le QR aide quand il faut plus de donn\xE9es ou du texte lisible."
        ]
      },
      {
        heading: "Ville, culture et \xE9tudes",
        paragraphs: [
          "Cartels de mus\xE9e : un code \xE0 c\xF4t\xE9 de l'objet ouvre un audioguide ou une page sur son histoire, en plusieurs langues. Panneaux de ville, arr\xEAts, monuments \u2014 m\xEAme principe.",
          "\xC9ducation : liens vers des ressources dans un manuel ou sur une feuille, QR au tableau au lieu d'une adresse interminable, codes en biblioth\xE8que au lieu d'un formulaire.",
          "L\xE0 o\xF9 le code ne sert \xE0 rien : en marchant vite, dans le noir, sur une petite \xE9tiquette vue de loin. Si taper l'adresse est plus simple que viser avec la cam\xE9ra, le code n'aide pas."
        ]
      }
    ],
    faq: [
      {
        q: "Un seul code peut-il couvrir plusieurs t\xE2ches ?",
        a: "Un code porte une valeur. S'il y a plusieurs t\xE2ches, le code m\xE8ne \xE0 une page hub avec des liens \u2014 ce qui demande un serveur et, le plus souvent, un code dynamique."
      },
      {
        q: "Faut-il un QR dans le menu s'il y a un serveur ?",
        a: "C'est une question de confort, pas d'id\xE9ologie. Le code aide quand la salle est pleine, que le menu change souvent ou qu'on veut des photos et la composition. Si le serveur va plus vite, gardez le serveur."
      },
      {
        q: "Un tel code fonctionne-t-il sans internet ?",
        a: "Un code statique oui : la donn\xE9e est dans l'image, le r\xE9seau n'est pas n\xE9cessaire pour le lire. Un code dynamique n'ouvrira sa page qu'avec une connexion."
      },
      {
        q: "Peut-on stocker un montant ou un mot de passe dans le code ?",
        a: "Techniquement oui, mais cela n'a gu\xE8re de sens : quiconque voit le code obtient la valeur. N'inscrivez pas de mots de passe ni de montants \u2014 le code ne chiffre pas."
      }
    ],
    cta: "Cr\xE9er son code",
    ctaHref: "/"
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Types de codes-barres : EAN, Code 128, ITF et usages",
    description: "Les codes-barres lin\xE9aires \xE0 conna\xEEtre : EAN-13 et UPC pour la vente, Code 128 et Code 39 pour l'entrep\xF4t, ITF-14 pour les cartons, plus quelques formats sp\xE9ciaux.",
    h1: "Types de codes-barres : EAN, Code 128, ITF et usages",
    lede: "Le code-barres n'est pas une norme mais une dizaine. Le format d\xE9cide des caract\xE8res possibles, du volume de donn\xE9es et du fait qu'une caisse ordinaire saura le lire.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13 : douze chiffres et la cl\xE9 de contr\xF4le calcul\xE9e par l'encodeur"
    },
    sections: [
      {
        heading: "Pourquoi autant de formats",
        paragraphs: [
          "Un code lin\xE9aire stocke les donn\xE9es dans la largeur des barres : plus il y a de caract\xE8res, plus le code est long. Chaque format a donc son alphabet et son m\xE9tier : un num\xE9ro d'article \xE0 treize chiffres n'est pas un num\xE9ro de s\xE9rie avec lettres et tirets.",
          "Les formats diff\xE8rent sur trois points : le jeu de caract\xE8res (chiffres seuls ou ASCII complet), la d\xE9tection d'erreur (cl\xE9 de contr\xF4le obligatoire ou non) et la densit\xE9. Plus le code est dense, plus les barres sont fines et plus l'impression doit \xEAtre pr\xE9cise."
        ]
      },
      {
        heading: "Codes de vente : EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 est la norme du commerce partout sauf aux \xC9tats-Unis et au Canada, o\xF9 r\xE8gne UPC-A. Ses treize chiffres se r\xE9partissent en pr\xE9fixe de pays ou d'enregistrement, num\xE9ro de fabricant et num\xE9ro d'article ; le dernier chiffre est une cl\xE9 calcul\xE9e \xE0 partir des douze premiers.",
          "EAN-8 existe l\xE0 o\xF9 l'emballage manque de place : petites bo\xEEtes, sticks, cosm\xE9tiques. UPC-A reprend l'id\xE9e avec douze chiffres pour le march\xE9 am\xE9ricain ; les lecteurs modernes lisent les deux, mais une caisse am\xE9ricaine attend UPC.",
          "\xC0 retenir : le code-barres ne contient pas le prix. Il encode un identifiant, et la caisse cherche le prix dans sa base. On ne \xAB change pas le prix dans le code \xBB \u2014 et ce n'est pas n\xE9cessaire."
        ]
      },
      {
        heading: "Entrep\xF4t et logistique : Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 est le plus compact des formats courants : il encode tout l'ASCII, minuscules et caract\xE8res de contr\xF4le compris, ce qui en fait le choix des num\xE9ros de s\xE9rie, adresses et r\xE9f\xE9rences internes. Somme de contr\xF4le obligatoire, longueur variable.",
          "Code 39 est ancien et tr\xE8s tol\xE9rant \xE0 la qualit\xE9 d'impression : majuscules, chiffres et quelques symboles seulement, mais il se lit m\xEAme sur une imprimante bon march\xE9 et se v\xE9rifie \xE0 l'\u0153il. On le voit souvent sur les \xE9tiquettes d'inventaire.",
          "ITF-14 est le code du carton : quatorze chiffres, barres larges, con\xE7u pour la lecture \xE0 distance et les conditions sales. Il ne sert jamais en caisse \u2014 c'est le niveau de l'emballage et de l'entrep\xF4t."
        ]
      },
      {
        heading: "Formats sp\xE9ciaux",
        paragraphs: [
          "Codabar appara\xEEt dans les biblioth\xE8ques, les banques du sang et les anciens syst\xE8mes : chiffres et quelques symboles, structure tr\xE8s simple. Code 93 est un parent plus dense du Code 39, pr\xE9sent dans l'industrie.",
          "MSI sert \xE0 l'inventaire dans certains secteurs, chiffres uniquement. Pharmacode est r\xE9serv\xE9 \xE0 l'emballage pharmaceutique : petit code num\xE9rique lu non par les caisses mais par les lignes de production.",
          "La r\xE8gle courte : un produit vendu en magasin prend EAN-13 ou UPC selon le pays. Un suivi interne prend Code 128 ou Code 39. Des cartons sur palette prennent ITF-14. Le reste existe parce qu'un syst\xE8me pr\xE9cis l'exige."
        ]
      }
    ],
    faq: [
      {
        q: "Quelle diff\xE9rence entre EAN-13 et UPC-A ?",
        a: "EAN-13 compte treize chiffres et sert de norme internationale. UPC-A en compte douze pour les \xC9tats-Unis et le Canada. Les lecteurs lisent les deux, mais le syst\xE8me de caisse peut attendre un format pr\xE9cis."
      },
      {
        q: "Faut-il GS1 pour imprimer des codes-barres ?",
        a: "Vendre en magasin exige un GTIN, d\xE9livr\xE9 par GS1. Pour un suivi interne, un entrep\xF4t ou un inventaire, vous pouvez imprimer vos propres codes \u2014 ils ne seront simplement pas uniques \xE0 l'\xE9chelle mondiale."
      },
      {
        q: "Pourquoi mon code-barres n'est-il pas lu ?",
        a: "Le plus souvent : contraste, taille et zone de silence \u2014 les marges doivent rester blanches. Les barres ne doivent pas non plus \xEAtre \xE9tir\xE9es de fa\xE7on irr\xE9guli\xE8re : les proportions du format comptent."
      },
      {
        q: "Peut-on imprimer des codes-barres chez soi ?",
        a: "Oui, une imprimante laser \xE0 300 dpi suffit pour Code 128 et Code 39. Pour EAN-13, il faut une taille plus grande et une v\xE9rification au lecteur : les codes de vente sont sensibles \xE0 la g\xE9om\xE9trie."
      }
    ],
    cta: "Cr\xE9er un code-barres",
    ctaHref: "/barcode"
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "Comment cr\xE9er un code-barres : pas \xE0 pas",
    description: "Du choix du format au test au lecteur : comment cr\xE9er un code-barres, quelle taille choisir, d'o\xF9 viennent les donn\xE9es et pourquoi un code ne se lit pas du premier coup.",
    h1: "Comment cr\xE9er un code-barres : pas \xE0 pas",
    lede: "Un code-barres se fait en cinq minutes d\xE8s qu'on a tranch\xE9 trois points : le format n\xE9cessaire, les donn\xE9es \xE0 encoder et le support d'impression.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128 : lettres, chiffres et tirets pour les r\xE9f\xE9rences internes"
    },
    sections: [
      {
        heading: "\xC9tape 1. Savoir qui lit le code",
        paragraphs: [
          "C'est ce qui d\xE9cide du format. Si le produit va en magasin, il faut EAN-13 ou UPC-A : une caisse le lit, et sans GTIN d\xE9livr\xE9 par GS1 il sera refus\xE9. Pour un suivi interne \u2014 stock, outillage, dossiers \u2014 Code 128 ou Code 39 suffisent.",
          "Si le code vit sur un carton logistique, regardez ITF-14. L'erreur \xE0 cette \xE9tape co\xFBte le plus cher : des \xE9tiquettes se r\xE9impriment, un emballage imprim\xE9 au mauvais format non."
        ]
      },
      {
        heading: "\xC9tape 2. Rassembler les donn\xE9es",
        paragraphs: [
          "Pour EAN-13, treize chiffres : pr\xE9fixe, num\xE9ro de fabricant, num\xE9ro d'article et cl\xE9 de contr\xF4le. Pour un code interne, n'importe quels chiffres conviennent \u2014 mais la cl\xE9 doit \xEAtre calcul\xE9e, sinon la caisse refusera le code.",
          "Code 128 accepte presque tout : r\xE9f\xE9rence, num\xE9ro de s\xE9rie, adresse d'emplacement. Seule limite, la longueur : plus de caract\xE8res, code plus large. Sur une petite \xE9tiquette, dix caract\xE8res se lisent mieux que trente."
        ]
      },
      {
        heading: "\xC9tape 3. G\xE9n\xE9rer et enregistrer",
        paragraphs: [
          "Dans Qrix, choisissez le format, saisissez la valeur et v\xE9rifiez l'aper\xE7u : les barres doivent porter les m\xEAmes caract\xE8res, et la cl\xE9 doit \xEAtre ajout\xE9e automatiquement. Enregistrez en SVG pour l'impression, en PNG pour l'\xE9cran.",
          "Le SVG est pr\xE9f\xE9rable pour l'imprimerie : il s'agrandit sans flou et l'atelier ne r\xE9clamera pas de vectoriel. En PNG, prenez de la marge en pixels pour que le code ne devienne pas flou dans une maquette."
        ]
      },
      {
        heading: "\xC9tape 4. Imprimer et tester",
        paragraphs: [
          "Imprimez sur blanc et ne d\xE9formez pas : un code-barres ne se redimensionne pas en largeur ind\xE9pendamment de la hauteur, les formats n'aiment pas \xE7a. Laissez des marges : la zone de silence doit rester blanche, sinon le lecteur ne trouve pas le d\xE9but du code.",
          "Testez avec le lecteur qui servira vraiment : t\xE9l\xE9phone, douchette, caisse. Si le code ne se lit pas du premier coup, augmentez la hauteur des barres et le contraste, pas la r\xE9solution de l'imprimante.",
          "Enfin, imprimez la valeur lisible sous le code. Si le lecteur tombe en panne, le num\xE9ro se saisit \xE0 la main \u2014 ce qui sauve un inventaire."
        ]
      }
    ],
    faq: [
      {
        q: "Quel format pour un suivi interne ?",
        a: "Code 128 s'il faut lettres et chiffres, Code 39 si la tol\xE9rance d'impression prime. Pour un entrep\xF4t avec de longs num\xE9ros, Code 128 est plus compact et plus fiable."
      },
      {
        q: "Faut-il enregistrer un code-barres ?",
        a: "Pour vendre en magasin, oui : le GTIN s'obtient aupr\xE8s de GS1. Pour un usage interne, aucune inscription n'est n\xE9cessaire \u2014 le code doit seulement \xEAtre unique dans votre syst\xE8me."
      },
      {
        q: "Pourquoi mon t\xE9l\xE9phone ne lit-il pas le code ?",
        a: "Souvent des reflets, une taille trop petite et l'absence de marges. Augmentez la hauteur des barres, supprimez le brillant et laissez une marge blanche d'au moins dix fois la largeur de la barre la plus fine."
      },
      {
        q: "Peut-on imprimer sur une imprimante ordinaire ?",
        a: "Oui, une laser 300 dpi suffit pour Code 128 et Code 39. Le jet d'encre fonctionne aussi si le papier ne bave pas : les barres fines sont les premi\xE8res perdues quand l'encre p\xE9n\xE8tre."
      }
    ],
    cta: "Cr\xE9er un code-barres",
    ctaHref: "/barcode"
  },
  {
    slug: "qr-kod-vizitka",
    title: "Carte de visite en QR : vCard sans erreurs",
    description: "Comment mettre une carte de visite dans un QR : quels champs garder, pourquoi le cyrillique casse, vCard 2.1 contre 3.0 et comment tester avant un tirage.",
    h1: "Carte de visite en QR : vCard sans erreurs",
    lede: "Ce code ne contient pas un lien mais la carte elle-m\xEAme : nom, soci\xE9t\xE9, t\xE9l\xE9phone. Le t\xE9l\xE9phone la lit et propose d'enregistrer le contact, sans saisie et sans internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard : quelques lignes de texte que le t\xE9l\xE9phone transforme en contact"
    },
    sections: [
      {
        heading: "Ce qu'est vCard et pourquoi elle est dans le code",
        paragraphs: [
          "vCard est un format de carte de visite en texte, vieux de plus de vingt ans. Il pr\xE9voit des champs pour le nom, la soci\xE9t\xE9, la fonction, les t\xE9l\xE9phones, l'e-mail, l'adresse et une note. T\xE9l\xE9phones et messageries le comprennent sans application.",
          "Le code stocke ces lignes enti\xE8rement : la carte fonctionne hors ligne et ne d\xE9pend d'aucun site. On vise avec la cam\xE9ra, la fiche de contact appara\xEEt, on l'enregistre d'un geste.",
          "Contrepartie : il y a plus de donn\xE9es que dans un lien, donc le code est plus dense. Sur une petite \xE9tiquette il peut ne pas se lire \u2014 une vCard s'imprime plus grand qu'un code ordinaire."
        ]
      },
      {
        heading: "Le jeu minimal de champs",
        paragraphs: [
          "Minimum utile : nom (FN), soci\xE9t\xE9 (ORG) et un moyen de contact \u2014 t\xE9l\xE9phone (TEL) ou e-mail (EMAIL). Cela suffit pour que le contact s'enregistre et reste reconnaissable.",
          "Le reste est optionnel : fonction (TITLE), site (URL), adresse (ADR), note (NOTE). Plus de champs, code plus long : les dix lignes sur les r\xE9ussites sont mieux \xE0 leur place sur le papier.",
          "Le format exige BEGIN:VCARD en premi\xE8re ligne et END:VCARD en derni\xE8re. Sans elles, le t\xE9l\xE9phone ne sait pas que c'est une carte et affiche du texte brut."
        ]
      },
      {
        heading: "Pourquoi le cyrillique casse",
        paragraphs: [
          "vCard 2.1 ne suppose pas l'UTF-8 par d\xE9faut, et certains t\xE9l\xE9phones anciens lisent les lettres russes comme des d\xE9chets. vCard 3.0 attend l'UTF-8, les appareils modernes la lisent correctement.",
          "Les champs contiennent des caract\xE8res de service : le point-virgule s\xE9pare les parties d'un nom, la virgule les \xE9l\xE9ments d'une liste, l'antislash \xE9chappe. Sans \xE9chappement, le t\xE9l\xE9phone coupe la valeur \u2014 une soci\xE9t\xE9 \xAB Ivanov; associ\xE9s \xBB devient deux.",
          "Testez donc les valeurs longues sur un vrai t\xE9l\xE9phone : iPhone et Android. C'est plus rapide que de d\xE9couvrir sur un tirage pourquoi le scanner affiche la moiti\xE9 du nom."
        ]
      },
      {
        heading: "Imprimer et v\xE9rifier",
        paragraphs: [
          "Taille comparable \xE0 un code avec un lien long : \xE0 partir de trois centim\xE8tres, davantage s'il y a beaucoup de champs. Une carte se lit rarement de loin : le contraste et la nettet\xE9 comptent plus que la taille.",
          "V\xE9rifiez sur deux t\xE9l\xE9phones de syst\xE8mes diff\xE9rents : l'un montre un aper\xE7u du contact, l'autre peut ouvrir du texte. C'est normal, mais assurez-vous que tous les champs sont l\xE0.",
          "Et gardez du texte lisible sur le papier : nom, t\xE9l\xE9phone, e-mail. Le code acc\xE9l\xE8re l'enregistrement, mais si la cam\xE9ra \xE9choue, il faut savoir qui appeler."
        ]
      }
    ],
    faq: [
      {
        q: "Quelle diff\xE9rence entre vCard et lien vers un site ?",
        a: "Un lien ouvre une page et exige internet. Une vCard garde le contact dans le code et fonctionne hors ligne, au prix d'un code plus dense."
      },
      {
        q: "Peut-on mettre une photo dans une vCard ?",
        a: "Techniquement oui, mais le code gonfle et ne se lit plus sur papier. Pour une photo, pr\xE9f\xE9rez un lien vers un profil ou une page de contact."
      },
      {
        q: "Combien de champs tiennent ?",
        a: "Plus il y a de champs, plus le code est dense et doit \xEAtre imprim\xE9 grand. Limite pratique : nom, soci\xE9t\xE9, fonction, deux t\xE9l\xE9phones, e-mail et site."
      },
      {
        q: "Pourquoi mon t\xE9l\xE9phone ne propose pas d'enregistrer le contact ?",
        a: "La structure est probablement cass\xE9e : il manque BEGIN:VCARD ou END:VCARD, points-virgules non \xE9chapp\xE9s, ou ancien format avec un encodage incompris."
      }
    ],
    cta: "Cr\xE9er une vCard QR",
    ctaHref: "/?type=contact"
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "Taille d'un QR \xE0 imprimer : combien de centim\xE8tres",
    description: "Comment choisir la taille d'un QR : r\xE8gle de distance, pourquoi le module compte plus que les centim\xE8tres, quelles marges pr\xE9voir et pourquoi un lien long se lit moins bien.",
    h1: "Taille d'un QR \xE0 imprimer : combien de centim\xE8tres",
    lede: "Un code \xE9choue quand ses modules sont trop petits \u2014 et la taille en centim\xE8tres ne veut rien dire \xE0 elle seule. Ce sont la densit\xE9, la distance et les marges qui d\xE9cident.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "Un lien court : moins de modules, donc un point plus gros \xE0 taille \xE9gale"
    },
    sections: [
      {
        heading: "La r\xE8gle de distance",
        paragraphs: [
          "R\xE8gle de travail : un centim\xE8tre de c\xF4t\xE9 pour dix centim\xE8tres de distance. Un code de 3 cm se lit \xE0 30 cm, un code de 10 cm \xE0 un m\xE8tre, une affiche de 30 cm \xE0 trois m\xE8tres.",
          "Pour une carte de visite ou un autocollant, la limite basse est 2 cm, le confort 3 cm. En dessous de deux centim\xE8tres un t\xE9l\xE9phone peut encore lire, mais seulement avec une bonne lumi\xE8re et sans reflet \u2014 sur papier mat, c'est une loterie."
        ]
      },
      {
        heading: "Le module compte plus que les centim\xE8tres",
        paragraphs: [
          "Un QR est fait de modules, les petits carr\xE9s. Un lien court en contient moins, un lien long davantage. Mettez une adresse longue dans les m\xEAmes 2 cm : chaque module r\xE9tr\xE9cit et le code cesse de se lire, alors que la taille imprim\xE9e n'a pas chang\xE9.",
          "Rep\xE8re pratique : le c\xF4t\xE9 du module ne doit pas descendre sous 0,3\u20130,4 mm \xE0 l'impression. Le calcul est simple : divisez la taille du code par le nombre de modules d'un c\xF4t\xE9 \u2014 29 pour la version 3, 57 pour la version 10.",
          "Conclusion : pour un petit code, raccourcissez le lien. Une adresse courte r\xE9duit la densit\xE9 et laisse de la marge \xE0 une impression impr\xE9cise."
        ]
      },
      {
        heading: "Marges, contraste et support",
        paragraphs: [
          "Le code a besoin d'une zone claire d'au moins quatre modules : c'est ainsi que le lecteur trouve les bords. Un code coll\xE9 contre un bord sombre ou coup\xE9 net se lit moins bien, m\xEAme si le reste est parfait.",
          "Le contraste doit \xEAtre \xE9lev\xE9 : modules sombres sur fond clair. Un code invers\xE9 \u2014 clair sur sombre \u2014 n'est pas lu par tous les lecteurs, et une pellicule brillante cr\xE9e un reflet qui tue la lecture.",
          "Sur film transparent et sur m\xE9tal, imprimez le code sur un fond blanc : le lecteur a besoin d'un fond, sinon il voit le contraste de l'objet derri\xE8re."
        ]
      },
      {
        heading: "V\xE9rifier avant le tirage",
        paragraphs: [
          "Ne testez pas \xE0 l'\xE9cran : imprimez une \xE9preuve sur le m\xEAme papier et par le m\xEAme proc\xE9d\xE9. Un \xE9cran est plus lumineux et plus net que toute impression, ce qui s'y lit peut d\xE9j\xE0 \xE9chouer sur papier.",
          "Testez \xE0 la distance r\xE9elle et sur plusieurs t\xE9l\xE9phones : un lecteur s'en sort mieux, un autre moins. Si le code ne se lit pas du premier coup, augmentez la taille, pas la r\xE9solution du fichier."
        ]
      }
    ],
    faq: [
      {
        q: "Quelle taille minimale pour un QR ?",
        a: "Environ 2 cm de c\xF4t\xE9 pour un lien court lu \xE0 20\u201330 cm. Pour une adresse longue, le minimum augmente : les modules ne doivent pas descendre sous 0,3 mm."
      },
      {
        q: "Pourquoi un code avec un lien long se lit-il moins bien ?",
        a: "Un lien long demande plus de modules. \xC0 taille physique \xE9gale, chaque module r\xE9tr\xE9cit et la cam\xE9ra distingue moins bien les carr\xE9s voisins."
      },
      {
        q: "Peut-on imprimer un QR sur fond color\xE9 ?",
        a: "Oui, si le contraste avec les modules est \xE9lev\xE9 : code sombre sur fond clair. Beaucoup de lecteurs refusent l'inversion et le faible contraste."
      },
      {
        q: "Faut-il des marges autour du code ?",
        a: "Oui, au moins quatre modules de marge claire. Sans elles, le lecteur ne trouve pas le bord du code, surtout \xE0 c\xF4t\xE9 d'un texte ou du bord de l'\xE9tiquette."
      }
    ],
    cta: "Cr\xE9er un code \xE0 la bonne taille",
    ctaHref: "/"
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 de l'int\xE9rieur : les chiffres et la cl\xE9 de contr\xF4le",
    description: "D\xE9monter un code-barres de vente : pr\xE9fixe pays, num\xE9ro de fabricant, num\xE9ro d'article et cl\xE9 de contr\xF4le, avec un calcul d\xE9taill\xE9.",
    h1: "EAN-13 de l'int\xE9rieur : les chiffres et la cl\xE9 de contr\xF4le",
    lede: "Les treize chiffres sous les barres ne sont pas un hasard. Ils portent le pays d'enregistrement, le fabricant, l'article et une cl\xE9 qui attrape les fautes de frappe.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Treize chiffres : le dernier est une cl\xE9 calcul\xE9e sur les douze premiers"
    },
    sections: [
      {
        heading: "De quoi se compose le num\xE9ro",
        paragraphs: [
          "EAN-13 est un GTIN de treize chiffres. Les deux ou trois premiers indiquent le pays ou la r\xE9gion d'enregistrement, puis vient le num\xE9ro d'entreprise d\xE9livr\xE9 par GS1, ensuite le num\xE9ro d'article dans l'entreprise, et le dernier chiffre est la cl\xE9 de contr\xF4le.",
          "Le pr\xE9fixe ne dit pas o\xF9 le produit a \xE9t\xE9 fabriqu\xE9 : il indique o\xF9 le num\xE9ro a \xE9t\xE9 enregistr\xE9. Un chocolat fabriqu\xE9 dans un pays peut porter le pr\xE9fixe d'un autre si la marque y a enregistr\xE9 son code.",
          "Le num\xE9ro d'article est unique dans l'entreprise. Un GTIN, c'est un produit avec un poids et un emballage : si le volume ou le go\xFBt change, il faut un nouveau code."
        ]
      },
      {
        heading: "Comment se calcule la cl\xE9",
        paragraphs: [
          "On prend les douze premiers chiffres et on les num\xE9rote de gauche \xE0 droite. Les positions impaires sont multipli\xE9es par 1, les positions paires par 3. On additionne, on \xE9carte les dizaines et on compl\xE8te le reste jusqu'\xE0 dix.",
          "Exemple : 4 6 0 1 2 3 4 5 6 7 8 9. Somme pond\xE9r\xE9e : 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. Le dernier chiffre est 7, donc la cl\xE9 est 3 \u2014 soit 4601234567893.",
          "La cl\xE9 attrape justement les fautes de frappe : une seule erreur change la somme et le code ne tombe plus juste. La caisse ou le lecteur refusera ce code-barres."
        ]
      },
      {
        heading: "Pourquoi la caisse r\xE2le",
        paragraphs: [
          "Trois causes fr\xE9quentes : cl\xE9 de contr\xF4le fausse, num\xE9ro absent de la base du magasin, code d\xE9j\xE0 utilis\xE9 par un autre produit. La premi\xE8re se voit tout de suite \u2014 le lecteur signale une erreur de format.",
          "La deuxi\xE8me est organisationnelle : le code est bon, mais le produit manque au catalogue. La troisi\xE8me arrive avec la g\xE9n\xE9ration manuelle, quand un fabricant invente des num\xE9ros et obtient des doublons.",
          "C'est pourquoi le commerce prend un GTIN aupr\xE8s de GS1 : le num\xE9ro est alors unique au monde et n'a pas \xE0 \xEAtre n\xE9goci\xE9 avec chaque magasin."
        ]
      },
      {
        heading: "Son propre code sans GS1",
        paragraphs: [
          "Le suivi interne n'exige aucune inscription. Les pr\xE9fixes 02 et 20\u201329 sont r\xE9serv\xE9s \xE0 l'usage interne : ces codes ne vont pas en magasin, mais fonctionnent parfaitement en entrep\xF4t et en inventaire.",
          "Si le produit reste dans l'entreprise, n'importe quels num\xE9ros conviennent \u2014 il faut seulement calculer la cl\xE9 et \xE9viter les r\xE9p\xE9titions. Qrix calcule la cl\xE9 automatiquement."
        ]
      }
    ],
    faq: [
      {
        q: "O\xF9 obtenir un GTIN pour un produit ?",
        a: "Aupr\xE8s de GS1 : l'organisation d\xE9livre le pr\xE9fixe et tient le registre. En Russie, GS1 Russia ; ailleurs, l'antenne locale de GS1."
      },
      {
        q: "Peut-on calculer la cl\xE9 \xE0 la main ?",
        a: "Oui, avec les poids 1 et 3 : la somme des chiffres aux positions impaires plus trois fois celle aux positions paires, puis compl\xE9ment \xE0 dix. Qrix le fait tout seul."
      },
      {
        q: "Que se passe-t-il si la cl\xE9 ne correspond pas ?",
        a: "Le lecteur signale une erreur de format et la caisse refuse le produit. Le code doit \xEAtre r\xE9imprim\xE9 : la v\xE9rification est int\xE9gr\xE9e au format."
      },
      {
        q: "L'EAN-13 est-il obligatoire en magasin ?",
        a: "Pour vendre en magasin et pour le marquage, oui \u2014 on utilise un GTIN. Pour des besoins internes, vous pouvez imprimer vos propres codes dans les plages r\xE9serv\xE9es."
      }
    ],
    cta: "Cr\xE9er un code-barres",
    ctaHref: "/barcode"
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix et marquage : la diff\xE9rence avec le QR",
    description: "Ce qu'est le DataMatrix, pourquoi la tra\xE7abilit\xE9 l'utilise, en quoi il diff\xE8re d'un QR et pourquoi deux codes cohabitent parfois sur un emballage.",
    h1: "DataMatrix et marquage : la diff\xE9rence avec le QR",
    lede: "Sur une bo\xEEte de m\xE9dicament ou un paquet de cigarettes, il y a souvent non pas un QR mais un petit carr\xE9 de points. C'est le DataMatrix, choisi pour le marquage.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "La m\xEAme cha\xEEne de marquage, mais en QR pour qu'un t\xE9l\xE9phone la lise"
    },
    sections: [
      {
        heading: "Ce qu'est le DataMatrix",
        paragraphs: [
          "Le DataMatrix est un code bidimensionnel comme le QR, mais de g\xE9om\xE9trie diff\xE9rente : il a des c\xF4t\xE9s pleins en \xE9querre qui servent au lecteur \xE0 trouver l'orientation, et les donn\xE9es sont dans une grille dense de points.",
          "\xC0 volume \xE9gal, le DataMatrix est plus compact que le QR, d'o\xF9 son choix pour les petits emballages : ampoules, paquets de cigarettes, \xE9tiquettes de bijoux. Un carr\xE9 d'un centim\xE8tre contient un num\xE9ro de s\xE9rie."
        ]
      },
      {
        heading: "Pourquoi le marquage l'utilise",
        paragraphs: [
          "Le marquage trace le produit de l'usine \xE0 la caisse. Le code porte non seulement le num\xE9ro d'article mais le num\xE9ro de s\xE9rie de ce paquet pr\xE9cis, donc deux paquets identiques diff\xE8rent.",
          "C'est ce qui sert contre la contrefa\xE7on et pour la comptabilit\xE9 : \xE0 la vente, le code est consomm\xE9 et le m\xEAme paquet ne peut plus \xEAtre vendu. D'o\xF9 le DataMatrix avec num\xE9ro de s\xE9rie unique."
        ]
      },
      {
        heading: "En quoi il diff\xE8re du QR",
        paragraphs: [
          "Tous les t\xE9l\xE9phones lisent le QR ; peu lisent le DataMatrix. L'appareil photo de l'iPhone ne le reconna\xEEt pas toujours, alors que les lecteurs de marquage lisent les deux.",
          "Le QR encode souvent un lien ou du texte, le DataMatrix de marquage porte une structure stricte : identifiant d'article, num\xE9ro de s\xE9rie, code de v\xE9rification. Ce n'est pas du texte libre mais des champs de longueur fixe.",
          "Autre diff\xE9rence : la taille et la densit\xE9. Le DataMatrix s'imprime tr\xE8s petit, l\xE0 o\xF9 un QR avec les m\xEAmes donn\xE9es demanderait plus de place."
        ]
      },
      {
        heading: "Pourquoi deux codes sur un emballage",
        paragraphs: [
          "Souvent, un DataMatrix de marquage et un QR vers le site de la marque cohabitent. Le premier sert \xE0 l'\xC9tat et \xE0 la caisse, le second au client qui veut en savoir plus.",
          "Ce sont deux m\xE9tiers et on ne peut pas les fusionner : le marquage exige un num\xE9ro de s\xE9rie immuable, alors qu'un lien peut changer. Les fabricants impriment donc les deux."
        ]
      }
    ],
    faq: [
      {
        q: "Le DataMatrix, est-ce la m\xEAme chose que le QR ?",
        a: "Non. C'est un autre format bidimensionnel, avec une autre g\xE9om\xE9trie et une autre structure de donn\xE9es. Les lecteurs lisent souvent les deux, les t\xE9l\xE9phones seulement le QR."
      },
      {
        q: "Peut-on utiliser le DataMatrix pour son propre suivi ?",
        a: "Oui, mais il faut un lecteur qui le lise : la cam\xE9ra d'un t\xE9l\xE9phone n'y arrive pas toujours. Pour un usage interne, QR ou Code 128 est plus simple."
      },
      {
        q: "Qu'est-ce qu'un code de marquage ?",
        a: "Une cha\xEEne avec l'identifiant d'article, un num\xE9ro de s\xE9rie et un code de v\xE9rification. Elle est appos\xE9e sur l'emballage et consomm\xE9e \xE0 la vente."
      },
      {
        q: "Pourquoi QR et DataMatrix sur le m\xEAme emballage ?",
        a: "Deux m\xE9tiers : le DataMatrix sert la tra\xE7abilit\xE9 et la caisse, le QR sert le client qui veut la page de la marque ou la notice."
      }
    ],
    cta: "Cr\xE9er un QR code",
    ctaHref: "/"
  },
  {
    slug: "chto-skaner-uznaet",
    title: "Ce qu'un scan r\xE9v\xE8le de la personne derri\xE8re le QR",
    description: "Ce qui est visible lors d'un scan statique ou dynamique : quelles donn\xE9es sont collect\xE9es, pourquoi un hachage d'IP, des cookies, et si l'on peut identifier une personne.",
    h1: "Ce qu'un scan r\xE9v\xE8le de la personne derri\xE8re le QR",
    lede: "Un scan est une requ\xEAte, pas une surveillance. Mais un code dynamique en sait plus qu'un statique, et il importe de savoir ce qui entre dans les statistiques.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Un code dynamique : le serveur voit une visite, pas une personne"
    },
    sections: [
      {
        heading: "Un code statique ne transmet rien",
        paragraphs: [
          "Tant que la personne n'ouvre pas le lien, rien ne se passe : un QR est une image, pas une balise. Le t\xE9l\xE9phone l'analyse localement, et avant l'ouverture de l'adresse personne n'apprend quoi que ce soit.",
          "M\xEAme apr\xE8s la visite, le serveur voit une requ\xEAte ordinaire : l'adresse de la page, le type de navigateur, une r\xE9gion approximative par IP. C'est identique \xE0 une saisie manuelle \u2014 le QR n'ajoute rien."
        ]
      },
      {
        heading: "Un code dynamique sait qu'une visite a eu lieu",
        paragraphs: [
          "Un code dynamique pointe vers le domaine du service, et la redirection passe par un serveur. Le service conna\xEEt donc l'heure, le pays d'apr\xE8s un en-t\xEAte et le type d'appareil. Tout cela s'agr\xE8ge en statistiques : combien de scans, d'o\xF9, sur t\xE9l\xE9phone ou ordinateur.",
          "Compter les scans uniques demande un identifiant. Deux voies : poser un cookie \u2014 ou hacher l'IP avec le jour. Qrix choisit la seconde : pas de cookies, et le hachage change chaque jour, donc la visite d'hier ne se relie pas \xE0 celle d'aujourd'hui."
        ]
      },
      {
        heading: "Ce qu'on ne peut pas savoir",
        paragraphs: [
          "Le code ne conna\xEEt ni nom, ni t\xE9l\xE9phone, ni position exacte. Il n'acc\xE8de pas aux contacts et ne lit pas le t\xE9l\xE9phone : cela demande des autorisations que personne n'accorde en scannant.",
          "Le pays vient de l'IP et peut \xEAtre faux : un VPN affiche un autre pays, un op\xE9rateur mobile la ville de son n\u0153ud. \xAB D'o\xF9 vient le scan \xBB est donc un indice, pas un fait.",
          "Et l'essentiel : le code n'est pas un traceur en soi. Le suivi n'appara\xEEt que si un service collecte d\xE9lib\xE9r\xE9ment plus que n\xE9cessaire."
        ]
      },
      {
        heading: "Comment choisir un service",
        paragraphs: [
          "Demandez ce qui est stock\xE9 : IP brutes ou hachage, cookies ou non, transfert \xE0 des partenaires, dur\xE9e de conservation. Un bon service r\xE9pond dans sa documentation, pas apr\xE8s un message au support.",
          "Si les statistiques ne servent \xE0 rien, un code statique est toujours plus priv\xE9 : il ne quitte pas l'image. S'il en faut, gardez le minimum \u2014 jour, pays, appareil."
        ]
      }
    ],
    faq: [
      {
        q: "Un QR peut-il tracer une personne ?",
        a: "Le code ne contient rien sur la personne. Un code dynamique r\xE9v\xE8le une visite anonyme, mais pas une identit\xE9, un t\xE9l\xE9phone ou un lieu exact."
      },
      {
        q: "Qrix stocke-t-il les adresses IP ?",
        a: "Non. Les scans uniques sont compt\xE9s avec un hachage de l'adresse, d'un sel et du jour \u2014 l'IP n'est ni conserv\xE9e ni reconstructible."
      },
      {
        q: "Pourquoi utiliser des cookies au scan ?",
        a: "Souvent pour relier plusieurs visites d'une m\xEAme personne. Qrix n'en pose pas : un hachage quotidien suffit \xE0 un compteur de scans."
      },
      {
        q: "Que voit le propri\xE9taire du code ?",
        a: "Le nombre de scans par jour, les pays et les types d'appareil. Aucune donn\xE9e personnelle : impossible d'isoler une personne pr\xE9cise."
      }
    ],
    cta: "Cr\xE9er un code",
    ctaHref: "/"
  }
];
var fr = { chrome: chrome3, pages: pages3 };

// src/landing/pages/de.ts
var chrome4 = {
  htmlLang: "de",
  langName: "Deutsch",
  tagline: "Kein Quadrat. Nur ein Code.",
  openApp: "Generator \xF6ffnen",
  demoTitle: "Was in diesem Code steckt",
  faqTitle: "Kurz das Wichtigste",
  guidesTitle: "Weitere Anleitungen",
  hubTitle: "Ratgeber zu QR-Codes und Barcodes",
  hubLede: "Praxisnahe Ratgeber: Gast-WLAN, Logo im Code, statisch oder dynamisch, Barcode-Typen und Produktkennzeichnung.",
  groupQr: "QR",
  groupBarcode: "Barcode",
  filterAll: "Alle",
  footerNote: "Die Codes entstehen vollst\xE4ndig im Browser \u2014 Adressen, Passw\xF6rter und Betr\xE4ge werden nirgendwohin gesendet.",
  breadcrumbHome: "QR-Code-Generator",
  langSwitchLabel: "Sprache der Seite",
  footerAuthor: "Qrix \u2014 QR-Code-Generator"
};
var pages4 = [
  {
    slug: "wlan-qr-code",
    title: "WLAN-QR-Code: G\xE4ste verbinden sich selbst",
    description: "WLAN-QR-Code f\xFCr G\xE4ste: Format WIFI:, Maskierung der Sonderzeichen, verborgenes Netz und die Fehler, bei denen die Kamera keine Verbindung anbietet.",
    h1: "WLAN-QR-Code: G\xE4ste verbinden sich ohne Passwort auf dem Zettel",
    lede: "Man h\xE4lt die Handykamera darauf, und das System schl\xE4gt die Verbindung zum Netz von selbst vor. Niemand diktiert das Passwort, klebt es auf einen Aufkleber oder fragt Buchstabe f\xFCr Buchstabe nach.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Verschl\xFCsselungstyp, Netzname und Passwort \u2014 alles im Code"
    },
    sections: [
      {
        heading: "So funktioniert es",
        paragraphs: [
          "Im QR-Code steht eine Zeichenkette im Format WIFI:. Sie hat vier Felder: Verschl\xFCsselungstyp (T), Netzname (S), Passwort (P) und das Kennzeichen f\xFCr ein verborgenes Netz (H). Das Telefon liest sie aus und tr\xE4gt die Werte in den Verbindungsdialog des Systems ein \u2014 eine App und eine Internetverbindung sind daf\xFCr nicht n\xF6tig, alle Angaben stecken bereits im Bild.",
          "Deshalb funktioniert so ein Code dauerhaft: Er verweist nicht auf eine Website, h\xE4ngt von keinem Hosting ab und \xF6ffnet sich auch nach einem Anbieterwechsel weiter. Kaputtgehen kann er nur physisch \u2014 durch Sonne, Wasser oder einen zu kleinen Druck."
        ]
      },
      {
        heading: "Zeichen, die den Code zerst\xF6ren",
        paragraphs: [
          "Im Format WIFI: gelten Semikolon, Doppelpunkt, Komma, Backslash und doppeltes Anf\xFChrungszeichen als Trennzeichen. Enth\xE4lt das Passwort eines davon, muss das Zeichen mit einem Backslash maskiert werden \u2014 sonst schneidet das Telefon das Passwort am Trennzeichen ab und die Verbindung scheitert.",
          "In Qrix l\xE4uft die Maskierung automatisch nach Standard: Ein Passwort wie `coffee;2026` zerlegt den Code nicht in zwei Teile. Dasselbe gilt f\xFCr Kyrillisch im Netznamen \u2014 es wird in UTF-8 kodiert und von Telefonen problemlos gelesen."
        ]
      },
      {
        heading: "Wo er hingeh\xF6rt",
        paragraphs: [
          "Empfangstheke, Tisch im Caf\xE9, Besprechungsraum, G\xE4ste-WLAN in der Wohnung f\xFCr Freunde, Wartebereich im Salon. Der Code h\xE4ngt am besten neben der Steckdose oder an einer gut sichtbaren Stelle am Eingang \u2014 dort, wo das Telefon schon in der Hand ist.",
          "F\xFCr Druck nehmen Sie SVG: Es wird beim Vergr\xF6\xDFern nicht unscharf und l\xE4sst sich in jeder Gr\xF6\xDFe drucken. F\xFCr Bildschirm oder Messenger reicht PNG. Die kleinste Seitenl\xE4nge liegt beim Druck bei etwa 2 Zentimetern, sonst erfasst die Kamera die Module nicht mehr."
        ]
      },
      {
        heading: "Was man wissen sollte",
        paragraphs: [
          "Ein QR-Code verschl\xFCsselt das Passwort nicht: Wer ihn sieht, kommt ins Netz. H\xE4ngen Sie deshalb keinen Code f\xFCr das Hauptnetz auf \u2014 legen Sie ein eigenes Gast-SSID an, dessen Passwort sich mit einem Handgriff \xE4ndern l\xE4sst, ohne die Arbeitsger\xE4te neu einzurichten.",
          "Und geben Sie dem Gastnetz keinen Zugriff auf lokale Ressourcen: Drucker, NAS, Kameras. Der QR-Code l\xF6st die Aufgabe \u201Eschnell verbinden\u201C, nicht die Aufgabe \u201Esicher verbinden\u201C."
        ]
      }
    ],
    faq: [
      {
        q: "Braucht man Internet, um sich \xFCber den Code zu verbinden?",
        a: "Nein. Die Netzdaten liegen im Code selbst, das Telefon muss nichts nachladen. Internet gibt es erst nach der Verbindung."
      },
      {
        q: "Was ist, wenn das Passwort ge\xE4ndert werden muss?",
        a: "Ein statischer Code muss neu gedruckt werden. Deshalb legt man das Gastnetz getrennt an: Ein neues Passwort daf\xFCr ist g\xFCnstiger, als alle Schilder im Haus neu zu machen."
      },
      {
        q: "Warum erkennt die Kamera den Code, schl\xE4gt aber keine Verbindung vor?",
        a: "Meist fehlt im Code der Verschl\xFCsselungstyp oder er ist falsch. Zweite M\xF6glichkeit: Der Code ist zu klein oder besch\xE4digt \u2014 das Telefon liest die Adresse, zerlegt aber die Zeile WIFI: nicht. Pr\xFCfen Sie den Code vor dem Druck mit einem Scanner."
      },
      {
        q: "Kann ein Code mehrere Netze enthalten?",
        a: "Nein, ein Code steht f\xFCr ein Netz. F\xFCr zwei Netze braucht es zwei Codes oder eine Anleitungsseite mit Link."
      }
    ],
    cta: "WLAN-Code erstellen",
    ctaHref: "/?type=wifi"
  },
  {
    slug: "qr-code-mit-logo",
    title: "QR-Code mit Logo: Marke im Code, nicht darauf",
    description: "Wie ein QR-Code mit Logo lesbar bleibt: Module ausschneiden statt Bild dar\xFCberlegen, Fehlerkorrektur, sinnvolle Logogr\xF6\xDFe und das Logo als Vektor im SVG.",
    h1: "QR-Code mit Logo: die Marke im Code, nicht dar\xFCber",
    lede: "Das Logo liegt nicht obenauf \u2014 die Module darunter sind ausgeschnitten, ringsum bleibt ein sauberer Rand, und der Code ist auf dem Scanner weiterhin lesbar.",
    demo: {
      value: "https://qr-ix.com/",
      label: "Link zum Generator \u2014 das Logo ist aus den Modulen ausgeschnitten, nicht aufgelegt"
    },
    sections: [
      {
        heading: "Warum ein Bild dar\xFCber nicht funktioniert",
        paragraphs: [
          "Ein QR-Code ist ein Raster aus Modulen, und jedes Quadrat tr\xE4gt Datenbits und Steuerinformationen. Legt man ein Bild \xFCber einen Teil der Module, gehen Daten verloren. Die Fehlerkorrektur rettet einiges: Auf Stufe H verkraftet der Code den Verlust von bis zu 30 % der Fl\xE4che, aber blind ist die Grenze schnell \xFCberschritten \u2014 besonders bei kurzen Links mit weniger Modulen.",
          "Ein Logo \u201Eeinfach mittig in den Editor zu setzen\u201C ist deshalb ein Gl\xFCcksspiel. Mal liest es sich, mal nicht, und gepr\xFCft wird das meist erst nach dem Druck der Auflage."
        ]
      },
      {
        heading: "Wie Qrix das macht",
        paragraphs: [
          "Die Module unter dem Logo werden nicht \xFCberdeckt, sondern aus dem Code ausgeschnitten, und das Muster ringsum wird mit sauberem Rand neu berechnet. \xC4ndern Sie Gr\xF6\xDFe, Abstand oder Rundung, wird die freigestellte Fl\xE4che ebenfalls neu berechnet.",
          "Wird das Logo f\xFCr die gew\xE4hlte Korrekturstufe zu gro\xDF, warnt die Oberfl\xE4che vor dem Export und nicht danach. Das ist keine Garantie f\xFCr jeden Scanner der Welt, beseitigt aber den h\xE4ufigsten Weg, einen Code zu ruinieren."
        ]
      },
      {
        heading: "Gr\xF6\xDFe und Fehlerkorrektur",
        paragraphs: [
          "Halten Sie das Logo bei etwa einem Viertel der Codefl\xE4che und verwenden Sie Korrektur H. Ein kontrastreiches Logo ohne feine Details ist besser: Auf einem kleinen Display oder einem billigen Scanner verschmelzen d\xFCnne Linien.",
          "Pr\xFCfen Sie den fertigen Code auf zwei bis drei Telefonen und bei schlechtem Licht. Ein sch\xF6ner Code, der drau\xDFen nicht gelesen wird, ist nur ein Bild."
        ]
      },
      {
        heading: "Das Logo bleibt Vektor",
        paragraphs: [
          "Ein SVG-Logo wird mit echten Pfaden in die Datei eingebettet, nicht als Rasterfl\xE4che. In Figma und Illustrator \xF6ffnet sich der Code als Vektor: Er l\xE4sst sich auf Schildergr\xF6\xDFe vergr\xF6\xDFern, ohne Qualit\xE4t zu verlieren.",
          "Das Logo kommt aus Ihrer Datei und wird im Browser verarbeitet \u2014 es geht nicht an einen Server. Das z\xE4hlt, wenn darin eine noch unver\xF6ffentlichte Marke steckt oder Rechte Dritter betroffen sind."
        ]
      }
    ],
    faq: [
      {
        q: "Wie gro\xDF darf das Logo sein?",
        a: "Praktische Grenze ist etwa ein Viertel der Codefl\xE4che bei Korrektur H. Dar\xFCber steigt das Risiko, dass ein billiger Scanner nicht mitkommt \u2014 besonders bei einem kurzen Link."
      },
      {
        q: "Ist Korrektur H Pflicht?",
        a: "Bei einem Code mit Logo ja, das ist das sinnvolle Minimum. H stellt bis zu 30 % besch\xE4digter Fl\xE4che wieder her, Q bis zu 25 %."
      },
      {
        q: "Kann ich ein eigenes Logo hochladen?",
        a: "Ja, PNG oder SVG bis 1 MB. Die Datei wird lokal im Browser verarbeitet und nirgendwohin gesendet."
      },
      {
        q: "Was tun, wenn der Code mit Logo nicht gelesen wird?",
        a: "Logo verkleinern, die Ruhezone um den Code vergr\xF6\xDFern und die Korrektur auf H erh\xF6hen. Hilft das nicht, nehmen Sie die dekorative Modulform heraus \u2014 auch sie kostet Fl\xE4che."
      }
    ],
    cta: "Logo in den Code setzen",
    ctaHref: "/"
  },
  {
    slug: "bitcoin-qr-code",
    title: "Bitcoin-QR-Code: Adresse, Betrag und Label",
    description: "QR-Code f\xFCr Bitcoin nach BIP-21: Adresse, Betrag, Label und message. Wie die Wallet den Betrag einsetzt und warum Genauigkeit wichtiger ist, als es scheint.",
    h1: "Bitcoin-QR-Code: Adresse, Betrag und Label nach BIP-21",
    lede: "Die Wallet tr\xE4gt Adresse und Betrag selbst ein \u2014 niemand tippt die Adresse ab und vertut sich bei den Nullen.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Adresse, Betrag von 0.015 BTC und Empf\xE4ngerlabel \u2014 nach Standard BIP-21"
    },
    sections: [
      {
        heading: "Was im Code steht",
        paragraphs: [
          "Eine Zahlungsanforderung in Bitcoin beschreibt der Standard BIP-21: Schema bitcoin:, Adresse und nach dem Fragezeichen die Parameter. amount setzt den Betrag, label den Namen des Empf\xE4ngers, message einen freien Text, den der Zahler sieht.",
          "Der Betrag steht in BTC als Dezimalbruch, nicht in satoshi. Das ist eine h\xE4ufige Fehlerquelle: Ein \u201Enach Augenma\xDF\u201C gebauter Code setzt den Betrag um den Faktor hundert Millionen zu hoch oder zu niedrig an."
        ]
      },
      {
        heading: "Genauigkeit des Betrags",
        paragraphs: [
          "0.015 BTC l\xE4sst sich in bin\xE4rer Gleitkomma-Arithmetik nicht exakt darstellen, ein naiver Umrechnungsschritt ergibt 0.01499999. In Qrix l\xE4uft die Umrechnung \xFCber BigInt, und im Code steht genau das, was Sie eingegeben haben.",
          "Bei Kryptow\xE4hrungen ist das kein Pedantismus: Eine Abweichung um ein satoshi hei\xDFt, dass die Wallet einen anderen Betrag zeigt als vereinbart, und die Zahlung muss von Hand abgeglichen werden."
        ]
      },
      {
        heading: "Verschiedene Netze, verschiedene Schemata",
        paragraphs: [
          "Bitcoin, Litecoin und Dogecoin nutzen BIP-21. Ethereum nutzt ERC-681, dort wird der Betrag in wei gerechnet. Solana nutzt Solana Pay, TON ein eigenes Schema in Nanotonen. Ein universelles \u201Eeinfach Adresse und Betrag\u201C gibt es nicht \u2014 deshalb setzen Codes aus Diensten, die eine Vorlage \xFCber alles st\xFClpen, oft keinen Betrag ein.",
          "Qrix baut das Schema f\xFCr jedes Netz einzeln und pr\xFCft das Adressformat: base58, bech32, hex. Bei Token wie USDT landet nur die Adresse im Code \u2014 Netz und Contract erkennt die Wallet selbst."
        ]
      },
      {
        heading: "Was der QR-Code nicht l\xF6st",
        paragraphs: [
          "Der Code enth\xE4lt Adresse und Betrag \u2014 mehr nicht. Private Schl\xFCssel kommen darin nicht vor, und eine Signatur l\xE4sst sich \xFCber einen QR-Code nicht f\xE4lschen. Schutz vor einer ausgetauschten Adresse ist er aber auch nicht: Wer Zugriff auf Ihre Druckvorlage hat, kann den ganzen Code ersetzen.",
          "Deshalb pr\xFCft man die ersten und letzten Zeichen der Adresse weiterhin mit den Augen und kontrolliert bei gr\xF6\xDFeren Betr\xE4gen die Adresse in der Wallet selbst. Der QR-Code nimmt Tippfehler weg, ersetzt aber keine Aufmerksamkeit."
        ]
      }
    ],
    faq: [
      {
        q: "Geht ein Code ohne Betrag?",
        a: "Ja. Dann setzt die Wallet nur die Adresse ein, und der Zahler gibt den Betrag selbst ein \u2014 praktisch f\xFCr Spenden und Trinkgeld."
      },
      {
        q: "Warum \xF6ffnet die Wallet die Adresse, setzt aber keinen Betrag ein?",
        a: "Wahrscheinlich passt das Schema nicht zum Netz: etwa BIP-21 f\xFCr ein Netz, das ihn nicht unterst\xFCtzt, oder ein Betrag in satoshi statt in BTC."
      },
      {
        q: "Ist es sicher, so einen Code zu ver\xF6ffentlichen?",
        a: "Ja. Im Code stehen nur eine \xF6ffentliche Adresse und ein Betrag. Private Schl\xFCssel, Seed-Phrase und Passw\xF6rter kommen darin nie vor."
      },
      {
        q: "Wird Lightning unterst\xFCtzt?",
        a: "Nein. Blitzzahlungen nutzen das eigene Format BOLT11, das ist ein anderes Schema, und ein normaler Bitcoin-Code ersetzt es nicht."
      }
    ],
    cta: "Bitcoin-Code erstellen",
    ctaHref: "/?type=crypto&coin=btc"
  },
  {
    slug: "qr-code-svg",
    title: "QR-Code als SVG: ein Vektor f\xFCr den Druck",
    description: "Warum f\xFCr Druck und Layout SVG statt PNG z\xE4hlt: ein Vektorpfad statt hundert Ebenen und echte L\xF6cher in den Markern. Dazu die Anforderungen an den Druck.",
    h1: "QR-Code als SVG: ein Vektor f\xFCr Druck und Layout",
    lede: "Der ganze Code ist ein einziger Vektorpfad. In Figma und Illustrator ist das ein Objekt, das sich auf Schildergr\xF6\xDFe skalieren l\xE4sst, ohne Qualit\xE4t zu verlieren.",
    demo: {
      value: "https://example.com/poster",
      label: "Link f\xFCr das Drucklayout \u2014 der Code bleibt in jeder Gr\xF6\xDFe Vektor"
    },
    sections: [
      {
        heading: "Warum nicht PNG",
        paragraphs: [
          "PNG ist ein Raster: ein Pixelgitter fester Gr\xF6\xDFe. Auf dem Bildschirm sieht es in Ordnung aus, beim Vergr\xF6\xDFern im Layout oder im Druck werden die Modulkanten unscharf und feine Elemente verschmelzen. Der Scanner braucht klare Kanten, keine Gl\xE4ttung.",
          "F\xFCr Visitenkarte und Flyer reicht oft ein PNG mit 1000 Pixeln. F\xFCr Banner, Schild oder Verpackung braucht es einen Vektor \u2014 sonst nimmt die Druckerei die Datei nicht an oder druckt Matsch."
        ]
      },
      {
        heading: "Ein Pfad statt hundert Ebenen",
        paragraphs: [
          "Im Export von Qrix sind Module, Markerkonturen und Suchmuster in einem einzigen path-Element mit der F\xFCllregel `nonzero` zusammengefasst. Die Innenkonturen der Marker laufen gegen den Uhrzeigersinn und ergeben echte L\xF6cher statt wei\xDFer Flicken.",
          "Der Unterschied in der Praxis: In Illustrator und Figma \xF6ffnet sich die Datei als ein Objekt. Es l\xE4sst sich einf\xE4rben, skalieren und \xFCber ein Layout legen, ohne hundert einzelne Quadrate auseinanderzunehmen."
        ]
      },
      {
        heading: "Anforderungen an den Druck",
        paragraphs: [
          "Lassen Sie eine Ruhezone um den Code \u2014 mindestens vier Module, besser mehr. Drucken Sie nicht auf Glanzpapier, Folie oder dunklem Grund: Reflexe und geringer Kontrast zerst\xF6ren die Lesbarkeit schneller als Fehler in den Daten.",
          "Die kleinste Gr\xF6\xDFe auf Papier liegt bei etwa 2 Zentimetern Seitenl\xE4nge, bei langen Links mehr. Pr\xFCfen Sie das Layout auf einem echten Drucker und scannen Sie aus der Entfernung, aus der Menschen den Code scannen werden."
        ]
      },
      {
        heading: "Auch die Beschriftung bleibt Vektor",
        paragraphs: [
          "Schalten Sie die Beschriftung unter dem Code ein, wird der Text in Konturen der mitgelieferten Schrift umgewandelt. Im Layout wird er nicht durch eine Systemschrift ersetzt und \u201Everrutscht\u201C nicht beim \xD6ffnen auf einem anderen Rechner \u2014 genau das passiert sonst mit Textebenen in fremden Dateien.",
          "Die Beschriftung liegt au\xDFerhalb der Ruhezone des Symbols und beeinflusst das Lesen nach Standard nicht."
        ]
      }
    ],
    faq: [
      {
        q: "Welche Aufl\xF6sung braucht dann das PNG?",
        a: "F\xFCr den Druck mindestens 1000 Pixel pro Seite, und pr\xFCfen Sie die physische Gr\xF6\xDFe: 300 dpi f\xFCr 5 Zentimeter sind etwa 590 Pixel."
      },
      {
        q: "Geht auch CMYK?",
        a: "SVG speichert Farbe in RGB. F\xFCr die Druckerei konvertieren Sie im Layout oder beim PDF-Export \u2014 besser einmal konvertieren und auf einem Probedruck pr\xFCfen."
      },
      {
        q: "Braucht es einen Beschnitt?",
        a: "Steht der Code nah an der Kante, ja \u2014 dann im Layout einen Beschnitt anlegen. Den Code selbst halten Sie aber besser weiter von der Schnittlinie entfernt, damit er nicht angeschnitten wird."
      },
      {
        q: "Eignet sich SVG f\xFCr Stickerei oder Gravur?",
        a: "F\xFCr Gravur meist ja, solange die Konturen klar sind. F\xFCr Stickerei braucht es eine eigene Vorbereitung: feine Module gehen im Stich unter, der Code sollte also gr\xF6\xDFer und die Form einfacher werden."
      }
    ],
    cta: "SVG-Code herunterladen",
    ctaHref: "/"
  },
  {
    slug: "istoriya-qr-kodov",
    title: "Geschichte des QR-Codes: vom Lagerregal zum Caf\xE9-Men\xFC",
    description: "Wie Denso Wave 1994 den QR-Code erfand: warum Autowerke ihn brauchten, was das Go-Spiel damit zu tun hat und warum sich der Standard so schnell durchsetzte.",
    h1: "Geschichte des QR-Codes: vom Lagerregal zum Caf\xE9-Men\xFC",
    lede: "Der QR-Code wurde nicht f\xFCr Werbung erfunden. Er entstand im Werk, um Teile am Band schneller zu erfassen \u2014 drei\xDFig Jahre sp\xE4ter steht er auf Caf\xE9tischen.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "Die erste Zeile, die einen Code verdient h\xE4tte"
    },
    sections: [
      {
        heading: "Das Problem, mit dem alles begann",
        paragraphs: [
          "Anfang der Neunziger trugen Teile bei Denso, einem Hersteller von Automobilkomponenten, einfache lineare Barcodes. Ein Code enthielt wenig: eine Teilenummer, manchmal eine Charge. Wer im Lager arbeitete, las mehrere Etiketten hintereinander ab, und am Band multipliziert sich jede zus\xE4tzliche Sekunde mit Tausenden Vorg\xE4ngen pro Tag.",
          "Gesucht war ein Code, der mehr Daten fasst und schneller gelesen wird, und zwar aus jedem Winkel: Der Mitarbeiter f\xE4hrt mit dem Leser \xFCber das Teil, statt auf einen geraden Streifen zu zielen. Ein linearer Barcode kann das nicht \u2014 er kodiert Daten nur in der Breite, in einer Zeile."
        ]
      },
      {
        heading: "Vom Go-Brett zum Raster aus Modulen",
        paragraphs: [
          "Geleitet wurde das Team von Masahiro Hara. Nach seiner Erz\xE4hlung kam die Idee vom Go-Brett: Die Position der Steine in einem Raster l\xE4sst sich so dicht kodieren wie schwarze und wei\xDFe Felder. So ersetzte eine zweidimensionale Matrix aus Modulen die Reihe von Streifen.",
          "Damit der Code in jeder Lage lesbar ist, kamen drei quadratische Suchmuster in die Ecken \u2014 dieselben drei Quadrate, mit denen eine Kamera den Code findet und seine Drehung erkennt. Der Leser orientiert sich daran, deshalb darf der Code quer, kopf\xFCber oder schief liegen: Die drei Marken m\xFCssen sichtbar sein.",
          "Der Name Quick Response \u2014 \u201Eschnelle Antwort\u201C \u2014 beschrieb die Kernanforderung: Der Code sollte deutlich schneller erkannt werden als ein Barcode. Der erste funktionierende Prototyp entstand 1994."
        ]
      },
      {
        heading: "Ein Standard, den niemand einsperrte",
        paragraphs: [
          "1999 kam der Code in die japanische Norm JIS X 0510, 2000 in die internationale ISO/IEC 18004. Die Spezifikation legt Versionen von 21\xD721 bis 177\xD7177 Modulen fest, vier Fehlerkorrekturstufen und die Regeln f\xFCr Text, Ziffern und Bytes.",
          "Die Fehlerkorrektur ist ein eigener Grund f\xFCr den Erfolg. Redundanz ist eingeplant: Auf Stufe H d\xFCrfen bis zu 30 % der Fl\xE4che fehlen, und die Nachricht bleibt lesbar. Deshalb zerst\xF6ren ein Logo in der Mitte, ein abgeriebenes Etikett oder ein Reflex in der Regel den Code nicht.",
          "Denso Wave hielt ein Patent, verlangte aber keine Lizenzgeb\xFChren und ver\xF6ffentlichte die Spezifikation. Diese Offenheit machte QR zum Allgemeingut: Jeder konnte Leser und Generatoren bauen, ohne zu fragen."
        ]
      },
      {
        heading: "Wie der Code das Werk verlie\xDF",
        paragraphs: [
          "Zuerst setzte sich QR in Japan durch: auf Visitenkarten, Tickets und Verpackungen, und Telefone mit Kamera lernten das Lesen fr\xFCher als anderswo. Im Rest der Welt blieb der Code lange exotisch \u2014 man brauchte einen Scanner, sp\xE4ter eine eigene App.",
          "Der Wendepunkt kam, als Smartphone-Kameras den Code von selbst lasen: 2017 erschien der Scanner direkt in der Kamera von iOS 11, Android bot dasselbe \xFCber Googles Dienste. Dann machte die Pandemie 2020 QR allt\xE4glich: Men\xFCs, Einlass, Bezahlen, Bordkarten.",
          "Der Code selbst hat sich kaum ver\xE4ndert \u2014 ver\xE4ndert hat sich alles drumherum. Dynamische Codes mit einem Link, der sich nach dem Druck \xE4ndern l\xE4sst, kamen dazu, samt Scan-Statistik. Die Matrix ist noch dasselbe Raster, das f\xFCr ein Lager erfunden wurde."
        ]
      }
    ],
    faq: [
      {
        q: "Wer hat den QR-Code erfunden, und wann?",
        a: "Das Team von Denso Wave unter Masahiro Hara, 1994. Die Aufgabe war industriell: Teiledaten im Werk schneller und zuverl\xE4ssiger lesen."
      },
      {
        q: "Warum hei\xDFt er Quick Response?",
        a: "W\xF6rtlich \u201Eschnelle Antwort\u201C: Der Code sollte den Barcode ersetzen, der langsamer liest und weniger Daten fasst."
      },
      {
        q: "Ist der QR-Code ein offener Standard?",
        a: "Ja. Die Spezifikation ist ver\xF6ffentlicht und in ISO/IEC 18004 festgehalten; Denso Wave erhebt keine Lizenzgeb\xFChren."
      },
      {
        q: "Stimmt es, dass ein teilweise verdeckter Code noch lesbar ist?",
        a: "Ja, dank Fehlerkorrektur. Auf Stufe H d\xFCrfen bis zu 30 % der Fl\xE4che fehlen, und der Code liest sich noch \u2014 daher die Logos in der Mitte."
      }
    ],
    cta: "Eigenen QR-Code erstellen",
    ctaHref: "/"
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "Statischer und dynamischer QR-Code: Unterschied und Wahl",
    description: "Worin sich statische und dynamische QR-Codes unterscheiden: was drinsteckt, ob sich der Link nach dem Druck \xE4ndern l\xE4sst, woher die Statistik kommt und was Flexibilit\xE4t kostet.",
    h1: "Statischer und dynamischer QR-Code: Unterschied und Wahl",
    lede: "Im einen liegen die Daten selbst, im anderen eine kurze Adresse. Daraus folgt alles: ob sich der Inhalt nach dem Druck \xE4ndern l\xE4sst, ob ein Server n\xF6tig ist und was passiert, wenn der Dienst schlie\xDFt.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Eine kurze Adresse: dahinter steckt ein \xE4nderbarer Link"
    },
    sections: [
      {
        heading: "Was im Code steckt",
        paragraphs: [
          "Ein statischer Code tr\xE4gt die Daten selbst: Website-Adresse, Text, Wi-Fi-Zeichenkette, Telefonnummer. Das Telefon liest die Matrix und hat den Wert sofort \u2014 ohne Zwischenstation. Man kann ihn auf einen Karton drucken, in ein PDF legen und vergessen: Er funktioniert, solange das Bild lesbar ist.",
          "Ein dynamischer Code tr\xE4gt eine kurze Adresse wie qr-ix.com/d/abc123. Das Telefon \xF6ffnet diese Adresse, der Server sieht nach, was aktuell im Code steht, und schickt die Person weiter \u2014 zum neuen Link. Die Matrix \xE4ndert sich nicht, die Antwort des Servers schon.",
          "Daraus folgt das Wichtigste: Ein statischer Code l\xE4sst sich nicht umprogrammieren. Ist der Link veraltet, wird neu gedruckt. Ein dynamischer l\xE4sst sich beliebig oft \xE4ndern, solange der Eintrag auf dem Server lebt."
        ]
      },
      {
        heading: "Was geht und was nicht",
        paragraphs: [
          "Ein dynamischer Code gibt zwei Dinge, die ein statischer nicht hat: Inhalt nach dem Druck \xE4ndern und Scan-Statistik. Man sieht, wie oft gescannt wurde, an welchen Tagen, aus welchen L\xE4ndern und auf welchen Ger\xE4ten. Damit lassen sich zwei Standorte oder zwei Auflagen vergleichen, ohne das Layout anzufassen.",
          "Die Flexibilit\xE4t betrifft aber nur den Link. Muss der Code Daten enthalten statt einer Adresse \u2014 Wi-Fi, eine Bitcoin-Zahlungszeichenkette, eine vCard \u2014, ist dynamisch sinnlos: Das Telefon erwartet die Daten im Code, nicht eine Seite damit. Solche Codes bleiben bei jedem Dienst statisch.",
          "Die ehrliche Regel ist also einfach: Dynamisch macht man, was ein Mensch als Link \xF6ffnet. Alles andere ist statisch, und das ist keine Einschr\xE4nkung, sondern eine Eigenschaft des Formats."
        ]
      },
      {
        heading: "Was Flexibilit\xE4t kostet",
        paragraphs: [
          "Ein dynamischer Code h\xE4ngt an einem Server. Solange der Dienst lebt, \xE4ndert sich der Link und die Statistik w\xE4chst. Schlie\xDFt der Dienst, f\xFChren alle gedruckten Codes der Auflage nirgendwohin \u2014 die Matrix bleibt auf dem Karton, die Antwort fehlt. Das ist das Hauptrisiko, gerade bei Verpackungen, die Jahre halten sollen.",
          "Dazu kommt ein Datenschutzpreis: Ein statischer Code geht nie ins Netz, ein dynamischer wei\xDF, dass er gescannt wurde. Ein guter Dienst sammelt wenig \u2014 Z\xE4hlung \xFCber Hash aus IP und Tag, keine rohen Adressen, keine Cookies. Der Scan selbst l\xE4uft aber \xFCber einen Server.",
          "Und der dritte Preis ist offline. Ein statischer Code liest im Flugzeug, im Bergwerk oder im Keller: Die Daten stecken im Bild. Ein dynamischer \xF6ffnet ohne Netz zwar die Browserseite, die Weiterleitung passiert aber nicht."
        ]
      },
      {
        heading: "Wie man w\xE4hlt",
        paragraphs: [
          "Statisch, wenn der Inhalt sich nicht \xE4ndert: Website-Adresse, Gast-WLAN, Kontakt auf der Visitenkarte, Nummer auf der Verpackung, Anleitung. Das ist billiger, robuster und h\xE4ngt an keinem fremden Server.",
          "Dynamisch, wenn der Inhalt sich \xE4ndern kann, Statistik gebraucht wird oder mehrere Codes ein Ziel teilen: Caf\xE9-Men\xFC, Kampagne im Flyer, Promo auf der Verpackung, Link in einem Beitrag, der sp\xE4ter umgeleitet werden soll.",
          "Es gibt auch den Mittelweg: einen statischen Code drucken, der auf die eigene Weiterleitungsseite zeigt. Dann bestimmen Sie die Lebensdauer des Links selbst \u2014 solange Ihre Domain lebt."
        ]
      }
    ],
    faq: [
      {
        q: "L\xE4sst sich ein statischer Code in einen dynamischen umwandeln?",
        a: "Nein. Die Daten stecken schon in der Matrix, der alte Code f\xFChrt weiterhin ans selbe Ziel. Nur ein neu gedruckter Code kann dynamisch werden."
      },
      {
        q: "Was passiert mit einem dynamischen Code, wenn der Dienst schlie\xDFt?",
        a: "Der Code funktioniert nicht mehr: Die Matrix zeigt auf die Domain des Dienstes, ohne Antwort gibt es keine Weiterleitung. F\xFCr langlebige Verpackungen einen vertrauensw\xFCrdigen Dienst w\xE4hlen oder die Weiterleitung auf der eigenen Domain halten."
      },
      {
        q: "Z\xE4hlen dynamische Codes Scans ohne Cookies?",
        a: "Ja. Der Besuch selbst gen\xFCgt: Tag, Land und Ger\xE4tetyp. Qrix speichert keine rohen IPs und setzt keine Cookies \u2014 ein Z\xE4hler braucht sie nicht."
      },
      {
        q: "Warum lassen sich WLAN und Krypto nicht dynamisch machen?",
        a: "Das Telefon erwartet die Daten im Code: eine WIFI:-Zeichenkette mit Passwort oder eine Zahlungs-URI. Ein Link auf eine Seite verbindet kein Netzwerk und f\xFCllt keine Wallet-Adresse."
      }
    ],
    cta: "QR-Code erstellen",
    ctaHref: "/"
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "Wof\xFCr QR-Codes noch gut sind: 20 Anwendungen",
    description: "Ein QR-Code ist mehr als ein Link zur Website. Gast-WLAN, Visitenkarte, Men\xFC, Inventar, Museumschilder und ein Dutzend weitere Aufgaben, bei denen er Zeit spart.",
    h1: "Wof\xFCr QR-Codes noch gut sind: 20 Anwendungen",
    lede: "Meist f\xFChrt ein QR-Code zu einer Website. Das Format kann mehr: ins Netzwerk bringen, einen Kontakt speichern, eine Anleitung \xF6ffnen, Ger\xE4te beschriften oder die Geschichte eines Exponats erz\xE4hlen.",
    demo: {
      value: "20 Anwendungen: Men\xFC, WLAN, Karte, Ticket, Lager",
      label: "Reiner Text: Ein Code kann auch eine Nachricht tragen"
    },
    sections: [
      {
        heading: "Zuhause und Alltag",
        paragraphs: [
          "Gast-WLAN am K\xFChlschrank ist der klarste Fall: Niemand buchstabiert das Passwort, der Gast zielt und ist verbunden. Daneben eine vCard-Visitenkarte: Der Kontakt landet mit einem Tipp im Telefon, ohne Zahlen zu tippen.",
          "Hausger\xE4te: Ein Code an Waschmaschine oder Kaffeemaschine \xF6ffnet die Anleitung oder die Seite mit Verbrauchsmaterial. Ein Regal mit Werkzeug, ein Karton mit Lichterketten, eine Schublade mit Unterlagen \u2014 ein Aufkleber sagt, was drin ist, ohne dass man \xF6ffnet.",
          "Zimmerpflanzen: ein Code pro Topf mit Name, Gie\xDFrhythmus und Umtopfdatum. Ein Koffer mit Code am Griff: Geht er verloren, hat der Finder eine Adresse, und die Telefonnummer steht nicht offen da."
        ]
      },
      {
        heading: "Handel und Unternehmen",
        paragraphs: [
          "Men\xFC, Bezahlung, Bewertungen und Kundenbindung sind die Grundausstattung f\xFCr Caf\xE9s und Salons. Der Code auf dem Tisch ersetzt den Stapel laminierter Karten, der Code an der Kasse \xF6ffnet die Bewertungsseite, der Code im Schaufenster f\xFChrt zur Produktseite mit Gr\xF6\xDFen und Bestand.",
          "Promo auf der Verpackung: Jemand fotografiert den Code auf der Schachtel und landet beim Angebot. Genau hier z\xE4hlt der Unterschied zwischen statisch und dynamisch \u2014 ein statischer Code erf\xE4hrt nie, dass die Aktion vorbei ist.",
          "Veranstaltungen: Teilnehmerbadge, Programm der Konferenz, Link zum Veranstalter, ein QR auf der Folie statt einer langen Adresse, die niemand abtippt."
        ]
      },
      {
        heading: "Produktion und Lager",
        paragraphs: [
          "Inventar: Ein Code an Maschine, Regal oder Kiste \xF6ffnet die Karte des Objekts \u2014 Seriennummer, Verantwortlicher, Reparaturhistorie. Scannen in der Halle, wo ein Laptop keinen Sinn ergibt.",
          "Checklisten und Runden: Ein Code am Schrank oder an der Servicestelle \xF6ffnet das Pr\xFCfformular, und die Person hakt direkt vor Ort ab. Einfacher als ein Zettel, der verloren geht.",
          "Logistik: Lieferscheinpositionen, Adressen, Containernummern. Im Lager dominieren Barcodes und DataMatrix, aber QR hilft, wo mehr Daten oder lesbarer Text gebraucht werden."
        ]
      },
      {
        heading: "Stadt, Kultur und Bildung",
        paragraphs: [
          "Museumschilder: Ein Code neben dem Exponat \xF6ffnet den Audioguide oder eine Seite zur Geschichte des Objekts, in mehreren Sprachen. Stadtwegweiser, Haltestellen, Denkm\xE4ler \u2014 dasselbe Prinzip.",
          "Bildung: Links zu Materialien im Lehrbuch oder auf dem Arbeitsblatt, ein QR an der Tafel statt einer langen Adresse, Codes in der Bibliothek statt eines Formulars.",
          "Wo ein Code nichts bringt: in Bewegung, im Dunkeln, auf einem kleinen Aufkleber aus gro\xDFer Entfernung. Wenn das Eintippen der Adresse einfacher ist als das Zielen mit der Kamera, hilft der Code nicht."
        ]
      }
    ],
    faq: [
      {
        q: "Kann ein Code mehrere Aufgaben abdecken?",
        a: "Ein Code tr\xE4gt einen Wert. Gibt es mehrere Aufgaben, f\xFChrt der Code auf eine Hub-Seite mit Links \u2014 das braucht einen Server und meist einen dynamischen Code."
      },
      {
        q: "Braucht es einen QR-Code im Men\xFC, wenn es eine Bedienung gibt?",
        a: "Das ist eine Frage des Komforts, nicht der Ideologie. Der Code hilft, wenn viel los ist, die Karte sich oft \xE4ndert oder man Fotos und Zutaten zeigen will. Ist die Bedienung schneller, bleibt die Bedienung."
      },
      {
        q: "Funktioniert so ein Code ohne Internet?",
        a: "Ein statischer ja: Die Daten stecken im Bild, zum Lesen braucht es kein Netz. Ein dynamischer \xF6ffnet seine Seite nur mit Verbindung."
      },
      {
        q: "Kann man Betrag oder Passwort im Code speichern?",
        a: "Technisch ja, sinnvoll kaum: Wer den Code sieht, hat den Wert. Passw\xF6rter und Betr\xE4ge geh\xF6ren nicht in den Code \u2014 er verschl\xFCsselt nicht."
      }
    ],
    cta: "Eigenen Code erstellen",
    ctaHref: "/"
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Barcode-Typen: EAN, Code 128, ITF und wo sie passen",
    description: "Die wichtigen linearen Barcodes und ihre Unterschiede: EAN-13 und UPC f\xFCr den Handel, Code 128 und Code 39 f\xFCrs Lager, ITF-14 f\xFCr Kartons und einige Spezialformate.",
    h1: "Barcode-Typen: EAN, Code 128, ITF und wo sie passen",
    lede: "Der Barcode ist kein Standard, sondern ein Dutzend. Das Format entscheidet, welche Zeichen m\xF6glich sind, wie viel hineinpasst und ob eine gew\xF6hnliche Kasse ihn liest.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: zw\xF6lf Ziffern plus Pr\xFCfziffer, die der Encoder berechnet"
    },
    sections: [
      {
        heading: "Warum es so viele Formate gibt",
        paragraphs: [
          "Ein linearer Code speichert Daten in der Breite seiner Striche: je mehr Zeichen, desto l\xE4nger der Code. Jedes Format hat also sein Alphabet und seine Aufgabe: eine dreizehnstellige Artikelnummer ist etwas anderes als eine Seriennummer mit Buchstaben und Bindestrichen.",
          "Formate unterscheiden sich in drei Punkten: Zeichensatz (nur Ziffern oder ganzes ASCII), Fehlererkennung (Pflichtpr\xFCfziffer oder nicht) und Dichte. Je dichter der Code, desto feiner die Striche und desto h\xF6her die Anforderungen an den Druck."
        ]
      },
      {
        heading: "Handelscodes: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 ist der Handelsstandard fast \xFCberall au\xDFer in den USA und Kanada, wo UPC-A gilt. Die dreizehn Ziffern teilen sich in eine L\xE4nder- oder Registrierungskennung, eine Herstellernummer und eine Artikelnummer; die letzte Ziffer ist eine Pr\xFCfziffer aus den ersten zw\xF6lf.",
          "EAN-8 gibt es, wo die Verpackung keinen Platz l\xE4sst: kleine Schachteln, Sticks, Kosmetik. UPC-A ist dieselbe Idee mit zw\xF6lf Ziffern f\xFCr den US-Markt; moderne Scanner lesen beides, eine US-Kasse erwartet aber UPC.",
          "Wichtig: Der Barcode enth\xE4lt keinen Preis. Er kodiert nur eine Kennung, den Preis holt die Kasse aus ihrer Datenbank. Einen Preis im Barcode zu \xE4ndern geht nicht \u2014 und ist auch nicht n\xF6tig."
        ]
      },
      {
        heading: "Lager und Logistik: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 ist der kompakteste der g\xE4ngigen Formate: Er kodiert das ganze ASCII inklusive Kleinbuchstaben und Steuerzeichen und ist damit die Wahl f\xFCr Seriennummern, Adressen und interne Artikelnummern. Pflichtpr\xFCfsumme, variable L\xE4nge.",
          "Code 39 ist alt und sehr tolerant gegen\xFCber der Druckqualit\xE4t: nur Gro\xDFbuchstaben, Ziffern und wenige Zeichen, daf\xFCr lesbar auch von einem billigen Drucker und leicht mit dem Auge pr\xFCfbar. Man sieht ihn oft auf Inventaretiketten.",
          "ITF-14 ist der Kartoncode: vierzehn Ziffern, breite Striche, gebaut f\xFCr das Lesen aus der Distanz und in schmutziger Umgebung. An der Kasse taucht er nie auf \u2014 er lebt auf Verpackungs- und Lagerebene."
        ]
      },
      {
        heading: "Spezialformate",
        paragraphs: [
          "Codabar findet sich in Bibliotheken, Blutbanken und \xE4lteren Erfassungssystemen: Ziffern und wenige Zeichen, sehr einfache Struktur. Code 93 ist ein dichterer Verwandter von Code 39, anzutreffen in der Industrie.",
          "MSI dient in manchen Branchen der Inventur, nur Ziffern. Pharmacode ist f\xFCr Apothekenverpackungen gedacht: ein kleiner numerischer Code, gelesen nicht von Kassen, sondern von pharmazeutischen Linien.",
          "Die kurze Regel: Handelsware bekommt EAN-13 oder UPC je nach Land. Interne Verfolgung bekommt Code 128 oder Code 39. Kartons auf der Palette bekommen ITF-14. Alles andere existiert, weil ein bestimmtes System es verlangt."
        ]
      }
    ],
    faq: [
      {
        q: "Worin unterscheiden sich EAN-13 und UPC-A?",
        a: "EAN-13 hat dreizehn Ziffern und ist der internationale Handelsstandard. UPC-A hat zw\xF6lf und gilt in USA und Kanada. Scanner lesen beides, ein Kassensystem kann aber ein bestimmtes Format erwarten."
      },
      {
        q: "Braucht man GS1, um Barcodes zu drucken?",
        a: "F\xFCr den Verkauf im Handel braucht es eine GTIN, die GS1 vergibt. F\xFCr interne Verfolgung, Lager oder Inventur k\xF6nnen Sie eigene Codes frei drucken \u2014 sie sind nur nicht weltweit eindeutig."
      },
      {
        q: "Warum liest der Scanner meinen Barcode nicht?",
        a: "Meist sind Kontrast, Gr\xF6\xDFe und Ruhezone schuld: Die R\xE4nder m\xFCssen wei\xDF bleiben. Au\xDFerdem d\xFCrfen die Striche nicht ungleichm\xE4\xDFig gestreckt werden \u2014 die Proportionen des Formats z\xE4hlen."
      },
      {
        q: "Kann man Barcodes zu Hause drucken?",
        a: "Ja, ein Laserdrucker mit 300 dpi reicht f\xFCr Code 128 und Code 39. EAN-13 braucht mehr Gr\xF6\xDFe und eine Pr\xFCfung mit dem Scanner: Handelscodes reagieren empfindlich auf Geometrie."
      }
    ],
    cta: "Barcode erstellen",
    ctaHref: "/barcode"
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "Barcode erstellen: Schritt f\xFCr Schritt",
    description: "Von der Formatwahl bis zum Test mit dem Scanner: wie man einen Barcode erstellt, welche Gr\xF6\xDFe passt, woher die Daten kommen und warum ein Code nicht auf Anhieb liest.",
    h1: "Barcode erstellen: Schritt f\xFCr Schritt",
    lede: "Ein Barcode ist in f\xFCnf Minuten fertig, wenn drei Dinge gekl\xE4rt sind: welches Format n\xF6tig ist, welche Daten hinein sollen und worauf gedruckt wird.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: Buchstaben, Ziffern und Bindestriche f\xFCr interne Artikelnummern"
    },
    sections: [
      {
        heading: "Schritt 1. Kl\xE4ren, wer den Code liest",
        paragraphs: [
          "Das entscheidet das Format. Geht die Ware in den Handel, braucht es EAN-13 oder UPC-A: Die Kasse liest sie, und ohne GTIN von GS1 wird der Code nicht angenommen. F\xFCr interne Verfolgung \u2014 Lager, Werkzeug, Ordner \u2014 reicht Code 128 oder Code 39.",
          "Lebt der Code auf einem Karton in der Logistik, kommt ITF-14 infrage. Ein Fehler an dieser Stelle ist am teuersten: Etiketten lassen sich nachdrucken, eine Verpackung im falschen Format nicht."
        ]
      },
      {
        heading: "Schritt 2. Daten sammeln",
        paragraphs: [
          "F\xFCr EAN-13 sind das dreizehn Ziffern: Kennung, Herstellernummer, Artikelnummer und Pr\xFCfziffer. F\xFCr einen internen Code gehen beliebige Ziffern \u2014 die Pr\xFCfziffer muss aber berechnet werden, sonst lehnt die Kasse den Code ab.",
          "Code 128 nimmt fast alles: Artikelnummer, Seriennummer, Fachadresse. Die einzige Grenze ist die L\xE4nge: mehr Zeichen, breiterer Code. Auf einem kleinen Etikett lesen sich zehn Zeichen besser als drei\xDFig."
        ]
      },
      {
        heading: "Schritt 3. Erzeugen und speichern",
        paragraphs: [
          "In Qrix Format w\xE4hlen, Wert eingeben, Vorschau pr\xFCfen: Unter den Strichen m\xFCssen dieselben Zeichen stehen, und die Pr\xFCfziffer soll automatisch erg\xE4nzt werden. F\xFCr den Druck SVG speichern, f\xFCr den Bildschirm PNG.",
          "SVG ist f\xFCr die Druckerei besser: Es skaliert ohne Unsch\xE4rfe, und niemand verlangt nachtr\xE4glich Vektordaten. Beim PNG genug Pixel nehmen, damit der Code in einem Layout nicht weich wird."
        ]
      },
      {
        heading: "Schritt 4. Drucken und pr\xFCfen",
        paragraphs: [
          "Auf Wei\xDF drucken und die Proportionen nicht verziehen: Ein Barcode darf nicht in der Breite unabh\xE4ngig von der H\xF6he skaliert werden \u2014 Formate m\xF6gen das nicht. R\xE4nder freilassen: Die Ruhezone muss wei\xDF bleiben, sonst findet der Scanner den Anfang nicht.",
          "Mit dem Scanner testen, der wirklich genutzt wird: Telefon, Handscanner, Kasse. Liest der Code nicht auf Anhieb, H\xF6he der Striche und Kontrast erh\xF6hen, nicht die Druckeraufl\xF6sung.",
          "Und zuletzt den lesbaren Wert unter den Code drucken. F\xE4llt der Scanner aus, l\xE4sst sich die Nummer eintippen \u2014 bei einer Inventur rettet das den Tag."
        ]
      }
    ],
    faq: [
      {
        q: "Welches Format f\xFCr interne Verfolgung?",
        a: "Code 128, wenn Buchstaben und Ziffern n\xF6tig sind, Code 39, wenn Drucktoleranz z\xE4hlt. F\xFCr ein Lager mit langen Nummern ist Code 128 kompakter und liest zuverl\xE4ssiger."
      },
      {
        q: "Muss ein Barcode registriert werden?",
        a: "F\xFCr den Verkauf im Handel ja: Die GTIN kommt von GS1. F\xFCr interne Zwecke braucht es keine Registrierung \u2014 der Code muss nur im eigenen System eindeutig sein."
      },
      {
        q: "Warum liest mein Telefon den Code nicht?",
        a: "Meist sind Reflexionen, zu kleine Gr\xF6\xDFe und fehlende R\xE4nder. H\xF6he der Striche erh\xF6hen, Glanz vermeiden und einen wei\xDFen Rand von mindestens zehnmal dem schmalsten Strich lassen."
      },
      {
        q: "Kann man auf einem normalen Drucker drucken?",
        a: "Ja, ein Laserdrucker mit 300 dpi schafft Code 128 und Code 39. Tintenstrahl geht auch, wenn das Papier nicht ausblutet: feine Striche gehen zuerst verloren, wenn Tinte einzieht."
      }
    ],
    cta: "Barcode erstellen",
    ctaHref: "/barcode"
  },
  {
    slug: "qr-kod-vizitka",
    title: "QR-Visitenkarte: vCard ohne typische Fehler",
    description: "Wie eine Visitenkarte in den QR-Code kommt: welche Felder n\xF6tig sind, warum Kyrillisch kaputtgeht, vCard 2.1 gegen 3.0 und wie man vor der Auflage testet.",
    h1: "QR-Visitenkarte: vCard ohne typische Fehler",
    lede: "In diesem Code steckt kein Link, sondern die Karte selbst: Name, Firma, Telefon. Das Telefon liest sie und bietet an, den Kontakt zu speichern \u2014 ohne Tippen und ohne Internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: ein paar Textzeilen, die das Telefon in einen Kontakt verwandelt"
    },
    sections: [
      {
        heading: "Was vCard ist und warum sie im Code steckt",
        paragraphs: [
          "vCard ist ein Textformat f\xFCr Visitenkarten, \xFCber zwanzig Jahre alt. Es kennt Felder f\xFCr Name, Firma, Position, Telefone, E-Mail, Adresse und Notiz. Telefone und Mailprogramme verstehen es ohne App.",
          "Der Code speichert diese Zeilen vollst\xE4ndig, deshalb funktioniert die Karte offline und h\xE4ngt an keiner Website. Man zielt mit der Kamera, sieht die Kontaktkarte und speichert sie mit einem Tipp.",
          "Die Kehrseite: Es sind mehr Daten als in einem Link, also ist der Code dichter. Auf einem kleinen Aufkleber liest er vielleicht nicht \u2014 eine vCard sollte gr\xF6\xDFer gedruckt werden als ein gew\xF6hnlicher Code."
        ]
      },
      {
        heading: "Das minimale Feldset",
        paragraphs: [
          "Ein brauchbares Minimum: Name (FN), Firma (ORG) und ein Kontaktweg \u2014 Telefon (TEL) oder E-Mail (EMAIL). Das reicht, damit der Kontakt gespeichert und erkannt wird.",
          "Alles andere ist optional: Position (TITLE), Website (URL), Adresse (ADR), Notiz (NOTE). Mehr Felder, l\xE4ngerer Code \u2014 zehn Zeilen \xFCber Erfolge geh\xF6ren aufs Papier.",
          "Das Format verlangt BEGIN:VCARD als erste und END:VCARD als letzte Zeile. Fehlen sie, erkennt das Telefon keine Visitenkarte und zeigt nur Text."
        ]
      },
      {
        heading: "Warum Kyrillisch kaputtgeht",
        paragraphs: [
          "vCard 2.1 setzt UTF-8 nicht voraus, und manche alten Telefone lesen russische Buchstaben als M\xFCll. vCard 3.0 erwartet UTF-8, moderne Ger\xE4te lesen sie korrekt.",
          "Felder enthalten Dienstzeichen: Semikolon trennt Namensteile, Komma trennt Listeneintr\xE4ge, Backslash maskiert. Ohne Maskierung schneidet das Telefon den Wert ab \u2014 aus \u201EIvanov; Partner\u201C werden zwei.",
          "Lange Werte also am echten Telefon testen: iPhone und Android. Das ist schneller, als in der Auflage zu erfahren, warum der Scanner nur den halben Firmennamen zeigt."
        ]
      },
      {
        heading: "Drucken und pr\xFCfen",
        paragraphs: [
          "Gr\xF6\xDFe wie bei einem Code mit langem Link: ab drei Zentimetern, bei vielen Feldern gr\xF6\xDFer. Eine Visitenkarte wird selten aus der Ferne gelesen, Kontrast und Drucksch\xE4rfe z\xE4hlen mehr.",
          "Auf zwei Telefonen mit verschiedenen Systemen pr\xFCfen: eines zeigt eine Kontaktvorschau, das andere \xF6ffnet vielleicht Text. Das ist normal \u2014 pr\xFCfen Sie nur, dass alle Felder da sind.",
          "Und lassen Sie lesbaren Text auf dem Papier: Name, Telefon, E-Mail. Der Code beschleunigt das Speichern, aber wenn die Kamera versagt, muss klar sein, wen man anruft."
        ]
      }
    ],
    faq: [
      {
        q: "Worin unterscheidet sich vCard von einem Website-Link?",
        a: "Ein Link \xF6ffnet eine Seite und braucht Internet. Eine vCard beh\xE4lt den Kontakt im Code und funktioniert offline \u2014 daf\xFCr ist der Code dichter."
      },
      {
        q: "Kann man ein Foto in die vCard legen?",
        a: "Technisch ja, aber der Code w\xE4chst stark und liest sich vom Papier nicht mehr. F\xFCr ein Foto besser auf Profil oder Kontaktseite verlinken."
      },
      {
        q: "Wie viele Felder passen hinein?",
        a: "Je mehr Felder, desto dichter der Code und desto gr\xF6\xDFer muss er gedruckt werden. Praktische Grenze: Name, Firma, Position, zwei Telefone, E-Mail und Website."
      },
      {
        q: "Warum bietet mein Telefon das Speichern nicht an?",
        a: "Wahrscheinlich ist die Struktur kaputt: BEGIN:VCARD oder END:VCARD fehlt, Semikolons sind nicht maskiert, oder ein altes Format mit unbekannter Kodierung wurde verwendet."
      }
    ],
    cta: "vCard-QR erstellen",
    ctaHref: "/?type=contact"
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "QR-Code-Gr\xF6\xDFe zum Drucken: wie viele Zentimeter",
    description: "Wie man die Gr\xF6\xDFe eines QR-Codes w\xE4hlt: Distanzregel, warum das Modul mehr z\xE4hlt als Zentimeter, welche R\xE4nder n\xF6tig sind und warum ein langer Link schlechter liest.",
    h1: "QR-Code-Gr\xF6\xDFe zum Drucken: wie viele Zentimeter",
    lede: "Ein Code versagt, wenn seine Module zu klein sind \u2014 und Zentimeter allein sagen nichts. Dichte, Distanz und R\xE4nder entscheiden.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "Kurzer Link: weniger Module, also gr\xF6\xDFerer Punkt bei gleicher Gr\xF6\xDFe"
    },
    sections: [
      {
        heading: "Die Distanzregel",
        paragraphs: [
          "Arbeitsregel: ein Zentimeter Codeseite auf zehn Zentimeter Leseabstand. Ein 3-cm-Code l\xE4sst sich aus 30 cm lesen, ein 10-cm-Code aus einem Meter, ein 30-cm-Plakat aus drei Metern.",
          "F\xFCr Visitenkarte oder Produktaufkleber liegt die Untergrenze bei 2 cm, komfortabel sind 3 cm. Unter zwei Zentimetern liest ein Telefon vielleicht noch, aber nur bei gutem Licht und ohne Reflex \u2014 auf mattem Papier ist das Lotterie."
        ]
      },
      {
        heading: "Das Modul z\xE4hlt mehr als Zentimeter",
        paragraphs: [
          "Ein QR besteht aus Modulen, den kleinen Quadraten. Ein kurzer Link hat weniger, ein langer mehr. Passt eine lange Adresse in dieselben 2 cm, schrumpft jedes Modul, und der Code liest nicht mehr, obwohl die Druckgr\xF6\xDFe gleich blieb.",
          "Praktischer Anhaltspunkt: Die Modulseite sollte im Druck mindestens 0,3\u20130,4 mm betragen. Die Rechnung ist einfach: Codegr\xF6\xDFe durch Modulanzahl einer Seite teilen \u2014 Version 3 hat 29, Version 10 hat 57.",
          "Die Folgerung: Wer einen kleinen Code will, k\xFCrzt den Link. Eine kurze Adresse senkt die Dichte und l\xE4sst Spielraum f\xFCr ungenauen Druck."
        ]
      },
      {
        heading: "R\xE4nder, Kontrast und Material",
        paragraphs: [
          "Der Code braucht eine helle Ruhezone von mindestens vier Modulen: Daran findet der Scanner die Kanten. Ein Code direkt an einer dunklen Kante oder knapp beschnitten liest schlechter, auch wenn alles andere perfekt ist.",
          "Der Kontrast muss hoch sein: dunkle Module auf hellem Grund. Ein invertierter Code \u2014 hell auf dunkel \u2014 wird nicht von jedem Scanner gelesen, und gl\xE4nzende Laminierung erzeugt Reflexe, die das Lesen zerst\xF6ren.",
          "Auf Klarsichtfolie und Metall den Code auf einen wei\xDFen Tr\xE4ger drucken: Der Scanner braucht einen Hintergrund, sonst sieht er den Kontrast des Gegenstands dahinter."
        ]
      },
      {
        heading: "Pr\xFCfen vor der Auflage",
        paragraphs: [
          "Nicht am Bildschirm testen: einen Probedruck auf demselben Papier und mit demselben Verfahren machen. Ein Bildschirm ist heller und sch\xE4rfer als jeder Druck, was dort gelesen wird, kann auf Papier schon scheitern.",
          "Aus der echten Distanz und auf mehreren Telefonen pr\xFCfen: Ein Leser schafft es besser, ein anderer schlechter. Liest der Code nicht auf Anhieb, die Gr\xF6\xDFe erh\xF6hen, nicht die Dateiaufl\xF6sung."
        ]
      }
    ],
    faq: [
      {
        q: "Welche Mindestgr\xF6\xDFe hat ein QR-Code?",
        a: "Etwa 2 cm Kantenl\xE4nge f\xFCr einen kurzen Link aus 20\u201330 cm. Bei einer langen Adresse steigt das Minimum: Module d\xFCrfen nicht unter 0,3 mm fallen."
      },
      {
        q: "Warum liest ein Code mit langem Link schlechter?",
        a: "Ein langer Link braucht mehr Module. Bei gleicher physischer Gr\xF6\xDFe wird jedes Modul kleiner, und die Kamera unterscheidet benachbarte Quadrate schlechter."
      },
      {
        q: "Kann man einen QR-Code auf farbigem Grund drucken?",
        a: "Ja, wenn der Kontrast zu den Modulen hoch ist: dunkler Code auf hellem Grund. Viele Scanner lehnen Inversion und schwachen Kontrast ab."
      },
      {
        q: "Braucht der Code R\xE4nder?",
        a: "Ja, mindestens vier Module helle Ruhezone. Ohne sie findet der Scanner die Kante nicht, besonders neben Text oder am Rand eines Aufklebers."
      }
    ],
    cta: "Code in der richtigen Gr\xF6\xDFe erstellen",
    ctaHref: "/"
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 von innen: was die Ziffern bedeuten und die Pr\xFCfziffer",
    description: "Ein Handels-Barcode zerlegt: L\xE4nderpr\xE4fix, Herstellernummer, Artikelnummer und Pr\xFCfziffer, mit einer durchgerechneten Berechnung.",
    h1: "EAN-13 von innen: was die Ziffern bedeuten und die Pr\xFCfziffer",
    lede: "Die dreizehn Ziffern unter den Strichen sind kein Zufall. Sie tragen Registrierungsland, Hersteller, Artikel und eine Pr\xFCfung, die Tippfehler f\xE4ngt.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Dreizehn Ziffern: die letzte ist eine Pr\xFCfziffer aus den ersten zw\xF6lf"
    },
    sections: [
      {
        heading: "Woraus die Nummer besteht",
        paragraphs: [
          "EAN-13 ist eine GTIN aus dreizehn Ziffern. Die ersten zwei oder drei kennzeichnen Land oder Region der Registrierung, dann folgt die von GS1 vergebene Unternehmensnummer, danach die Artikelnummer im Unternehmen, und die letzte Ziffer ist die Pr\xFCfziffer.",
          "Das Pr\xE4fix sagt nicht, wo das Produkt hergestellt wurde: Es zeigt, wo die Nummer registriert ist. Schokolade aus einem Land kann das Pr\xE4fix eines anderen tragen, wenn die Marke den Code dort registriert hat.",
          "Die Artikelnummer ist im Unternehmen eindeutig. Eine GTIN steht f\xFCr ein Produkt mit einem Gewicht und einer Packung: \xC4ndert sich Volumen oder Sorte, braucht es einen neuen Code."
        ]
      },
      {
        heading: "Wie die Pr\xFCfziffer berechnet wird",
        paragraphs: [
          "Man nimmt die ersten zw\xF6lf Ziffern und nummeriert sie von links. Ziffern auf ungeraden Positionen mal 1, auf geraden mal 3. Alles addieren, die Zehner streichen und den Rest auf zehn auff\xFCllen.",
          "Beispiel: 4 6 0 1 2 3 4 5 6 7 8 9. Gewichtete Summe: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. Die letzte Ziffer ist 7, also ist die Pr\xFCfziffer 3 \u2014 Ergebnis 4601234567893.",
          "Die Pr\xFCfung f\xE4ngt genau Tippfehler: Eine vertauschte Ziffer \xE4ndert die Summe, und der Code passt nicht mehr. Kasse oder Scanner lehnen einen solchen Barcode ab."
        ]
      },
      {
        heading: "Warum die Kasse meckert",
        paragraphs: [
          "Drei h\xE4ufige Gr\xFCnde: falsche Pr\xFCfziffer, fehlende Nummer in der Datenbank des Ladens oder ein Code, der schon von einem anderen Produkt belegt ist. Das erste sieht man sofort \u2014 der Scanner meldet einen Formatfehler.",
          "Das zweite ist organisatorisch: Der Code stimmt, aber das Produkt fehlt im Katalog. Das dritte passiert bei manueller Erzeugung, wenn ein Hersteller Nummern erfindet und Doppel bekommt.",
          "Deshalb nimmt der Handel eine GTIN von GS1: Dann ist die Nummer weltweit eindeutig und muss nicht mit jedem Laden einzeln abgestimmt werden."
        ]
      },
      {
        heading: "Eigener Code ohne GS1",
        paragraphs: [
          "Interne Verfolgung braucht keine Registrierung. Die Pr\xE4fixe 02 und 20\u201329 sind f\xFCr interne Zwecke reserviert: Solche Codes gehen nicht in den Handel, funktionieren aber im Lager und bei der Inventur einwandfrei.",
          "Bleibt das Produkt im Unternehmen, sind beliebige Nummern m\xF6glich \u2014 nur die Pr\xFCfziffer muss stimmen und die Codes d\xFCrfen sich nicht wiederholen. Qrix berechnet die Pr\xFCfziffer automatisch."
        ]
      }
    ],
    faq: [
      {
        q: "Woher bekommt man eine GTIN?",
        a: "Von GS1: Die Organisation vergibt das Pr\xE4fix und f\xFChrt das Register. In Russland GS1 Russia, anderswo die lokale GS1-Vertretung."
      },
      {
        q: "Kann man die Pr\xFCfziffer von Hand rechnen?",
        a: "Ja, mit den Gewichten 1 und 3: Summe der Ziffern auf ungeraden Positionen plus dreimal die auf geraden, dann auf zehn auff\xFCllen. Qrix macht das automatisch."
      },
      {
        q: "Was, wenn die Pr\xFCfziffer nicht passt?",
        a: "Der Scanner meldet einen Formatfehler, die Kasse nimmt das Produkt nicht an. Der Code muss neu gedruckt werden: Die Pr\xFCfung steckt im Format."
      },
      {
        q: "Ist EAN-13 im Handel Pflicht?",
        a: "F\xFCr den Verkauf im Handel und f\xFCr die Kennzeichnung ja \u2014 es wird eine GTIN verwendet. F\xFCr interne Zwecke k\xF6nnen Sie eigene Codes in den reservierten Bereichen drucken."
      }
    ],
    cta: "Barcode erstellen",
    ctaHref: "/barcode"
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix und Kennzeichnung: der Unterschied zum QR",
    description: "Was DataMatrix ist, warum die R\xFCckverfolgbarkeit ihn nutzt, worin er sich vom QR-Code unterscheidet und warum manchmal zwei Codes auf einer Packung stehen.",
    h1: "DataMatrix und Kennzeichnung: der Unterschied zum QR",
    lede: "Auf einer Medikamentenschachtel oder Zigarettenpackung steht oft kein QR, sondern ein kleines Quadrat aus Punkten. Das ist DataMatrix, das Format f\xFCr die Kennzeichnung.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "Dieselbe Kennzeichnungszeichenkette, aber als QR, damit ein Telefon sie liest"
    },
    sections: [
      {
        heading: "Was DataMatrix ist",
        paragraphs: [
          "DataMatrix ist ein zweidimensionaler Code wie QR, aber mit anderer Geometrie: Er hat durchgehende Winkelkanten, an denen der Scanner die Orientierung findet, und die Daten liegen in einem dichten Punktraster.",
          "Bei gleicher Datenmenge ist DataMatrix kompakter als QR, deshalb wird er f\xFCr kleine Verpackungen gew\xE4hlt: Ampullen, Zigarettenpackungen, Schmucketiketten. Auf einem Zentimeter Quadrat passt eine Seriennummer."
        ]
      },
      {
        heading: "Warum die Kennzeichnung ihn nutzt",
        paragraphs: [
          "Die Kennzeichnung verfolgt ein Produkt vom Werk bis zur Kasse. Der Code tr\xE4gt nicht nur die Artikelnummer, sondern die Seriennummer der konkreten Packung, deshalb unterscheiden sich zwei gleiche Packungen.",
          "Das dient gegen F\xE4lschungen und f\xFCr die Buchhaltung: An der Kasse wird der Code entwertet, und dieselbe Packung l\xE4sst sich nicht zweimal verkaufen. Darum DataMatrix mit eindeutiger Seriennummer."
        ]
      },
      {
        heading: "Worin er sich vom QR unterscheidet",
        paragraphs: [
          "QR lesen alle Telefone, DataMatrix nicht. Die iPhone-Kamera erkennt ihn nicht immer, Kennzeichnungsscanner lesen dagegen beide Formate.",
          "QR kodiert meist einen Link oder Text, DataMatrix in der Kennzeichnung eine strenge Struktur: Artikelkennung, Seriennummer, Pr\xFCfcode. Das ist kein freier Text, sondern Felder fester L\xE4nge.",
          "Ein weiterer Unterschied sind Gr\xF6\xDFe und Dichte: DataMatrix l\xE4sst sich sehr klein drucken, QR mit denselben Daten br\xE4uchte mehr Platz."
        ]
      },
      {
        heading: "Warum zwei Codes auf einer Packung",
        paragraphs: [
          "Oft stehen ein DataMatrix der Kennzeichnung und ein QR zur Markenseite nebeneinander. Der erste ist f\xFCr Staat und Kasse, der zweite f\xFCr den Kunden, der mehr wissen will.",
          "Das sind verschiedene Aufgaben und lassen sich nicht in einem Code vereinen: Die Kennzeichnung verlangt eine unver\xE4nderliche Seriennummer, ein Website-Link darf sich \xE4ndern. Also drucken Hersteller beides."
        ]
      }
    ],
    faq: [
      {
        q: "Ist DataMatrix dasselbe wie QR?",
        a: "Nein. Es ist ein anderes zweidimensionales Format mit anderer Geometrie und Datenstruktur. Scanner lesen meist beide, Telefone nur QR."
      },
      {
        q: "Kann ich DataMatrix f\xFCr die eigene Verfolgung nutzen?",
        a: "Ja, aber es braucht einen Scanner, der ihn liest: Eine gew\xF6hnliche Telefonkamera schafft es nicht immer. F\xFCr interne Aufgaben ist QR oder Code 128 einfacher."
      },
      {
        q: "Was ist ein Kennzeichnungscode?",
        a: "Eine Zeichenkette mit Artikelkennung, Seriennummer und Pr\xFCfcode. Sie wird auf die Packung gedruckt und beim Verkauf entwertet, damit das Produkt nicht zweimal verkauft wird."
      },
      {
        q: "Warum QR und DataMatrix auf einer Packung?",
        a: "Zwei Aufgaben: DataMatrix dient der R\xFCckverfolgbarkeit und der Kasse, QR dem Kunden, der Markenseite oder Beipackzettel lesen will."
      }
    ],
    cta: "QR-Code erstellen",
    ctaHref: "/"
  },
  {
    slug: "chto-skaner-uznaet",
    title: "Was ein Scan \xFCber die Person hinter dem QR verr\xE4t",
    description: "Was beim Scannen eines statischen oder dynamischen Codes sichtbar ist: welche Daten anfallen, wozu ein IP-Hash dient, ob Cookies gesetzt werden und ob man Menschen erkennt.",
    h1: "Was ein Scan \xFCber die Person hinter dem QR verr\xE4t",
    lede: "Ein Scan ist eine Anfrage, keine \xDCberwachung. Ein dynamischer Code wei\xDF aber mehr als ein statischer, und es z\xE4hlt, was genau in der Statistik landet.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Ein dynamischer Code: Der Server sieht einen Besuch, keine Person"
    },
    sections: [
      {
        heading: "Ein statischer Code \xFCbertr\xE4gt nichts",
        paragraphs: [
          "Bis die Person den Link \xF6ffnet, passiert nichts: Ein QR ist ein Bild, kein Leuchtfeuer. Das Telefon wertet es lokal aus, und vor dem \xD6ffnen der Adresse erf\xE4hrt niemand etwas.",
          "Auch nach dem Besuch sieht der Server eine gew\xF6hnliche Anfrage: Seitenadresse, Browsertyp, ungef\xE4hre Region per IP. Das ist wie eine manuell getippte Adresse \u2014 der QR f\xFCgt nichts hinzu."
        ]
      },
      {
        heading: "Ein dynamischer Code wei\xDF vom Besuch",
        paragraphs: [
          "Ein dynamischer Code zeigt auf die Domain des Dienstes, und die Weiterleitung l\xE4uft \xFCber einen Server. Der Dienst kennt also Zeit, Land aus einem Header und Ger\xE4tetyp. Alles flie\xDFt in Statistik: wie viele Scans, woher, per Telefon oder Rechner.",
          "F\xFCr eindeutige Scans braucht es eine Kennung. Zwei Wege: ein Cookie setzen \u2014 oder IP und Tag hashen. Qrix nimmt den zweiten: keine Cookies, und der Hash \xE4ndert sich t\xE4glich, sodass der gestrige Besuch nicht mit dem heutigen verkn\xFCpft werden kann."
        ]
      },
      {
        heading: "Was sich nicht erfahren l\xE4sst",
        paragraphs: [
          "Der Code kennt keinen Namen, keine Telefonnummer, keinen genauen Ort. Er bekommt keinen Zugriff auf Kontakte und liest das Telefon nicht \u2014 daf\xFCr braucht es Berechtigungen, die beim Scannen niemand erteilt.",
          "Das Land kommt aus der IP und kann falsch sein: Ein VPN zeigt ein anderes Land, ein Mobilfunknetz die Stadt seines Knotens. \u201EWoher gescannt\u201C ist ein Hinweis, kein Fakt.",
          "Und das Wichtigste: Der Code selbst ist kein Tracker. Verfolgung entsteht erst, wenn ein Dienst bewusst mehr sammelt als n\xF6tig."
        ]
      },
      {
        heading: "Wie man einen Dienst w\xE4hlt",
        paragraphs: [
          "Fragen Sie, was gespeichert wird: rohe IPs oder Hash, Cookies ja oder nein, Weitergabe an Partner, Speicherdauer. Ein guter Dienst beantwortet das in der Dokumentation, nicht nach einer Mail an den Support.",
          "Ist die Statistik unn\xF6tig, ist ein statischer Code immer privater: Er verl\xE4sst das Bild nicht. Wird sie gebraucht, bleibt das Minimum \u2014 Tag, Land, Ger\xE4t."
        ]
      }
    ],
    faq: [
      {
        q: "Kann ein QR-Code eine Person verfolgen?",
        a: "Der Code enth\xE4lt nichts \xFCber die Person. Ein dynamischer Code zeigt einen anonymen Besuch, aber keine Identit\xE4t, keine Nummer und keinen genauen Ort."
      },
      {
        q: "Speichert Qrix IP-Adressen?",
        a: "Nein. Eindeutige Scans werden mit einem Hash aus Adresse, Salt und Tag gez\xE4hlt \u2014 die IP selbst wird nicht gespeichert und ist nicht rekonstruierbar."
      },
      {
        q: "Wozu Cookies beim Scannen?",
        a: "Meist um mehrere Besuche einer Person zu verbinden. Qrix setzt keine: F\xFCr einen Scan-Z\xE4hler gen\xFCgt ein Tages-Hash."
      },
      {
        q: "Was sieht der Besitzer des Codes?",
        a: "Scan-Zahlen pro Tag, L\xE4nder und Ger\xE4tetypen. Keine personenbezogenen Daten: Eine bestimmte Person l\xE4sst sich daraus nicht herausfiltern."
      }
    ],
    cta: "Code erstellen",
    ctaHref: "/"
  }
];
var de = { chrome: chrome4, pages: pages4 };

// src/landing/pages/es.ts
var chrome5 = {
  htmlLang: "es",
  langName: "Espa\xF1ol",
  tagline: "No es un cuadrado. Es un c\xF3digo.",
  openApp: "Abrir el generador",
  demoTitle: "Qu\xE9 lleva dentro este c\xF3digo",
  faqTitle: "Lo esencial, en breve",
  guidesTitle: "Otras gu\xEDas",
  hubTitle: "Gu\xEDas de c\xF3digos QR y de barras",
  hubLede: "Gu\xEDas pr\xE1cticas: Wi-Fi para invitados, logo en el c\xF3digo, est\xE1tico o din\xE1mico, tipos de c\xF3digos de barras y marcado.",
  groupQr: "QR",
  groupBarcode: "C\xF3digo de barras",
  filterAll: "Todos",
  footerNote: "Los c\xF3digos se generan enteramente en el navegador: las direcciones, las contrase\xF1as y los importes no se env\xEDan a ninguna parte.",
  breadcrumbHome: "Generador de c\xF3digos QR",
  langSwitchLabel: "Idioma de la p\xE1gina",
  footerAuthor: "Qrix \u2014 generador de c\xF3digos QR"
};
var pages5 = [
  {
    slug: "codigo-qr-wifi",
    title: "C\xF3digo QR para Wi-Fi: los invitados se conectan solos",
    description: "C\xF3mo hacer un QR de Wi-Fi para que los invitados se conecten sin contrase\xF1a: el formato WIFI:, el escapado, la red oculta y los errores que rompen el c\xF3digo.",
    h1: "C\xF3digo QR para Wi-Fi: los invitados se conectan sin la contrase\xF1a en un papelito",
    lede: "Basta con apuntar la c\xE1mara del m\xF3vil para que el sistema ofrezca conectarse a la red. Nadie dicta la contrase\xF1a, nadie la imprime en una pegatina y nadie la repite letra por letra.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Tipo de cifrado, nombre de la red y contrase\xF1a: todo va dentro del c\xF3digo"
    },
    sections: [
      {
        heading: "C\xF3mo funciona",
        paragraphs: [
          "Dentro del QR hay una cadena con formato WIFI: y cuatro campos: el tipo de cifrado (T), el nombre de la red (S), la contrase\xF1a (P) y el indicador de red oculta (H). El tel\xE9fono la interpreta y traslada los datos al di\xE1logo de conexi\xF3n del sistema. No hace falta ninguna aplicaci\xF3n ni conexi\xF3n a internet: la informaci\xF3n ya est\xE1 dentro de la imagen.",
          "Por eso el c\xF3digo funciona para siempre: no remite a un sitio web, no depende de un alojamiento y no dejar\xE1 de abrirse cuando cambies de proveedor. Solo puede estropearse f\xEDsicamente: por el sol, el agua o una impresi\xF3n demasiado peque\xF1a."
        ]
      },
      {
        heading: "Los caracteres que rompen el c\xF3digo",
        paragraphs: [
          "En el formato WIFI: los separadores son el punto y coma, los dos puntos, la coma, la barra invertida y las comillas dobles. Si la contrase\xF1a contiene alguno de ellos, hay que escaparlo con una barra invertida; de lo contrario el tel\xE9fono corta la contrase\xF1a en el separador y la conexi\xF3n no se completa.",
          "En Qrix el escapado se aplica autom\xE1ticamente seg\xFAn el est\xE1ndar: una contrase\xF1a como `coffee;2026` no parte el c\xF3digo en dos. Lo mismo vale para los acentos y la e\xF1e en el nombre de la red: se codifican en UTF-8 y los tel\xE9fonos los leen sin problema."
        ]
      },
      {
        heading: "D\xF3nde colocarlo",
        paragraphs: [
          "El mostrador de recepci\xF3n, una mesa de la cafeter\xEDa, la sala de reuniones, la red de invitados de casa para los amigos, la zona de espera de un sal\xF3n. Conviene colgarlo junto a un enchufe o en un lugar visible cerca de la entrada, donde la persona ya tiene el m\xF3vil en la mano.",
          "Para artes gr\xE1ficas, usa SVG: no se pixela al ampliarlo y se imprime en cualquier tama\xF1o. Para una pantalla o un mensajero basta con PNG. El lado m\xEDnimo del c\xF3digo ronda los 2 cent\xEDmetros impresos; por debajo, la c\xE1mara no distingue los m\xF3dulos."
        ]
      },
      {
        heading: "Lo que conviene tener en cuenta",
        paragraphs: [
          "El c\xF3digo QR no cifra la contrase\xF1a: cualquiera que lo vea obtiene acceso a la red. As\xED que no cuelgues el de la red principal: crea un SSID de invitados aparte, que puedas cambiar con un clic sin reconfigurar los equipos de trabajo.",
          "Y no des a la red de invitados acceso a los recursos locales: impresoras, NAS, c\xE1maras. El QR resuelve lo de \xABconectarse r\xE1pido\xBB, no lo de \xABconectarse de forma segura\xBB."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFHace falta internet para conectarse con este c\xF3digo?",
        a: "No. Los datos de la red van dentro del propio c\xF3digo y el tel\xE9fono no necesita descargar nada. La conexi\xF3n a internet llega despu\xE9s de unirse a la red."
      },
      {
        q: "\xBFY si hay que cambiar la contrase\xF1a?",
        a: "Un c\xF3digo est\xE1tico hay que volver a imprimirlo. Por eso la red de invitados se monta aparte: cambiar su contrase\xF1a sale m\xE1s barato que rehacer los carteles de todo el local."
      },
      {
        q: "\xBFPor qu\xE9 la c\xE1mara ve el c\xF3digo pero no ofrece conectarse?",
        a: "Lo m\xE1s frecuente es que falte el tipo de cifrado o que sea incorrecto. La segunda causa es un c\xF3digo demasiado peque\xF1o o da\xF1ado: el tel\xE9fono lee la direcci\xF3n, pero no interpreta la cadena WIFI:. Comprueba el c\xF3digo con un esc\xE1ner antes de imprimir."
      },
      {
        q: "\xBFPuedo hacer un solo c\xF3digo para varias redes?",
        a: "No: un c\xF3digo, una red. Para dos redes hacen falta dos c\xF3digos o una p\xE1gina de instrucciones con un enlace."
      }
    ],
    cta: "Crear un c\xF3digo para Wi-Fi",
    ctaHref: "/?type=wifi"
  },
  {
    slug: "codigo-qr-con-logo",
    title: "C\xF3digo QR con logo: la marca dentro del c\xF3digo",
    description: "C\xF3mo hacer un QR con logo sin perder legibilidad: recortar m\xF3dulos, la correcci\xF3n de errores, el tama\xF1o m\xE1ximo del logo y el vector en SVG.",
    h1: "C\xF3digo QR con logo: la marca dentro del c\xF3digo, no encima",
    lede: "El logo no va pegado encima: los m\xF3dulos que quedan debajo se recortan, alrededor se deja un margen limpio y el c\xF3digo sigue ley\xE9ndose en el esc\xE1ner.",
    demo: {
      value: "https://qr-ix.com/",
      label: "Enlace al generador: el logo se recorta de los m\xF3dulos, no se superpone"
    },
    sections: [
      {
        heading: "Por qu\xE9 no basta con superponer una imagen",
        paragraphs: [
          "Un c\xF3digo QR es una cuadr\xEDcula de m\xF3dulos en la que cada cuadrado lleva bits de datos e informaci\xF3n de servicio. Si tapas parte de los m\xF3dulos con una imagen, pierdes datos. La correcci\xF3n de errores ayuda: con el nivel H el c\xF3digo sobrevive a la p\xE9rdida de hasta el 30 % de la superficie, pero a ciegas es f\xE1cil cruzar el l\xEDmite, sobre todo en enlaces cortos, donde hay menos m\xF3dulos.",
          "Por eso lo de \xABponer el logo en el centro desde el editor\xBB es una loter\xEDa. Unas veces se lee y otras no, y normalmente se descubre con la tirada ya impresa."
        ]
      },
      {
        heading: "C\xF3mo lo resuelve Qrix",
        paragraphs: [
          "Los m\xF3dulos que quedan bajo el logo no se tapan: se recortan del c\xF3digo y el dibujo de alrededor se recalcula con un margen limpio. Si cambias el tama\xF1o, el margen o el redondeo, la zona recortada se recalcula con ellos.",
          "Si el logo se hace demasiado grande para el nivel de correcci\xF3n elegido, la interfaz avisa antes de exportar, no despu\xE9s. No es una garant\xEDa para todos los esc\xE1neres del mundo, pero elimina la forma m\xE1s habitual de estropear un c\xF3digo."
        ]
      },
      {
        heading: "Tama\xF1o y correcci\xF3n de errores",
        paragraphs: [
          "Mant\xE9n el logo en torno a un cuarto de la superficie del c\xF3digo y usa la correcci\xF3n H. Mejor un logo con contraste y sin detalles finos: en una pantalla peque\xF1a o en un esc\xE1ner barato las l\xEDneas delgadas se funden.",
          "Comprueba siempre el c\xF3digo final en dos o tres m\xF3viles y con poca luz. Un c\xF3digo bonito que no se lee en la calle es solo una imagen."
        ]
      },
      {
        heading: "El logo sigue siendo vector",
        paragraphs: [
          "Un logo en SVG se incrusta en el archivo con trazos reales, no como una capa de mapa de bits. En Figma e Illustrator ese c\xF3digo se abre como vector: se puede ampliar hasta el tama\xF1o de un r\xF3tulo sin perder calidad.",
          "El logo se carga desde tu archivo y se procesa en el navegador: no viaja a ning\xFAn servidor. Esto importa si el logo contiene una marca a\xFAn sin publicar o derechos de terceros."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFQu\xE9 tama\xF1o puede tener el logo?",
        a: "El l\xEDmite pr\xE1ctico ronda un cuarto de la superficie del c\xF3digo con correcci\xF3n H. A partir de ah\xED crece el riesgo de que un esc\xE1ner barato no d\xE9 con \xE9l, sobre todo si el enlace es corto."
      },
      {
        q: "\xBFHay que usar la correcci\xF3n H obligatoriamente?",
        a: "En un c\xF3digo con logo, s\xED: es el m\xEDnimo razonable. H recupera hasta el 30 % de la superficie da\xF1ada; Q, hasta el 25 %."
      },
      {
        q: "\xBFPuedo subir mi propio logo?",
        a: "S\xED, en PNG o SVG de hasta 1 MB. El archivo se procesa localmente en el navegador y no se env\xEDa a ninguna parte."
      },
      {
        q: "\xBFQu\xE9 hago si el c\xF3digo con logo no se lee?",
        a: "Reduce el logo, ampl\xEDa los m\xE1rgenes alrededor del c\xF3digo y sube la correcci\xF3n a H. Si aun as\xED falla, quita la forma decorativa de los m\xF3dulos: tambi\xE9n consume superficie."
      }
    ],
    cta: "A\xF1adir un logo al c\xF3digo",
    ctaHref: "/"
  },
  {
    slug: "codigo-qr-bitcoin",
    title: "C\xF3digo QR para bitcoin: direcci\xF3n, importe y etiqueta",
    description: "QR para cobrar en bitcoin seg\xFAn BIP-21: direcci\xF3n, importe, etiqueta y mensaje. C\xF3mo rellena el monedero el importe y por qu\xE9 la precisi\xF3n importa.",
    h1: "C\xF3digo QR para bitcoin: direcci\xF3n, importe y etiqueta con BIP-21",
    lede: "El monedero rellena la direcci\xF3n y el importe por s\xED solo: quien paga no teclea la direcci\xF3n a mano ni se equivoca en la cantidad de ceros.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Direcci\xF3n, importe de 0.015 BTC y etiqueta del destinatario, seg\xFAn el est\xE1ndar BIP-21"
    },
    sections: [
      {
        heading: "Qu\xE9 lleva dentro el c\xF3digo",
        paragraphs: [
          "Una solicitud de pago en bitcoin se describe con el est\xE1ndar BIP-21: el esquema bitcoin:, la direcci\xF3n y, tras el signo de interrogaci\xF3n, los par\xE1metros. `amount` fija el importe, `label` el nombre del destinatario y `message` un texto libre que ver\xE1 quien paga.",
          "El importe se indica en BTC como fracci\xF3n decimal, no en satoshi. Es una fuente frecuente de confusi\xF3n: un c\xF3digo montado \xABa ojo\xBB pide un importe cien millones de veces mayor o menor."
        ]
      },
      {
        heading: "La precisi\xF3n del importe",
        paragraphs: [
          "0.015 BTC no se representa de forma exacta en coma flotante binaria, as\xED que un c\xE1lculo ingenuo devuelve 0.01499999. En Qrix el importe se convierte mediante BigInt y al c\xF3digo llega exactamente lo que has introducido.",
          "En cripto esto no es pedanter\xEDa: una diferencia de un satoshi significa que el monedero mostrar\xE1 un importe distinto del acordado y el pago habr\xE1 que cuadrarlo a mano."
        ]
      },
      {
        heading: "Cada red tiene su esquema",
        paragraphs: [
          "Bitcoin, Litecoin y Dogecoin usan BIP-21. Ethereum usa ERC-681, donde el importe se calcula en wei. Solana usa Solana Pay y TON su propio esquema en nanotonos. No hay una f\xF3rmula universal de \xABdirecci\xF3n e importe\xBB: por eso los c\xF3digos de servicios que aplican una misma plantilla a todo a menudo no rellenan el importe.",
          "Qrix construye el esquema de cada red por separado y valida el formato de la direcci\xF3n: base58, bech32, hex. En tokens como USDT al c\xF3digo solo va la direcci\xF3n: la red y el contrato los deduce el monedero."
        ]
      },
      {
        heading: "Qu\xE9 no resuelve el QR",
        paragraphs: [
          "El c\xF3digo contiene una direcci\xF3n y un importe, y nada m\xE1s. Las claves privadas no entran en \xE9l y la firma no se puede falsificar a trav\xE9s de un QR. Tampoco protege frente a la sustituci\xF3n de la direcci\xF3n: quien tenga acceso a tu maquetaci\xF3n puede cambiar el c\xF3digo entero.",
          "Por eso los primeros y los \xFAltimos caracteres de la direcci\xF3n se siguen comparando a ojo, y en importes grandes se verifica la direcci\xF3n dentro del propio monedero. El QR quita las erratas, pero no sustituye la atenci\xF3n."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFSe puede hacer un c\xF3digo sin importe?",
        a: "S\xED. As\xED el monedero solo rellena la direcci\xF3n y el importe lo escribe quien paga: viene bien para donaciones y propinas."
      },
      {
        q: "\xBFPor qu\xE9 el monedero abre la direcci\xF3n pero no rellena el importe?",
        a: "Lo m\xE1s probable es que el esquema no coincida con la red: por ejemplo, BIP-21 en una red que no lo admite, o un importe en satoshi en lugar de BTC."
      },
      {
        q: "\xBFEs seguro publicar este c\xF3digo?",
        a: "S\xED. En el c\xF3digo solo hay una direcci\xF3n p\xFAblica y un importe. Las claves privadas, la frase semilla y las contrase\xF1as no entran nunca."
      },
      {
        q: "\xBFSe admite Lightning?",
        a: "No. Los pagos rel\xE1mpago usan un formato aparte, BOLT11; es otro esquema y un c\xF3digo de bitcoin normal no lo sustituye."
      }
    ],
    cta: "Crear un c\xF3digo para bitcoin",
    ctaHref: "/?type=crypto&coin=btc"
  },
  {
    slug: "codigo-qr-svg",
    title: "C\xF3digo QR en SVG: un vector para imprimir",
    description: "Por qu\xE9 para imprimir conviene SVG y no PNG: un trazado vectorial en lugar de cientos de capas, agujeros reales en los marcadores y texto en contornos.",
    h1: "C\xF3digo QR en SVG: un solo vector para imprimir y maquetar",
    lede: "Todo el c\xF3digo es un \xFAnico trazado vectorial. En Figma e Illustrator es un solo objeto que se ampl\xEDa hasta el tama\xF1o de un r\xF3tulo sin perder calidad.",
    demo: {
      value: "https://example.com/poster",
      label: "Enlace para una maqueta impresa: el c\xF3digo sigue siendo vector a cualquier tama\xF1o"
    },
    sections: [
      {
        heading: "Por qu\xE9 no PNG",
        paragraphs: [
          "El PNG es un mapa de bits: una cuadr\xEDcula de p\xEDxeles de tama\xF1o fijo. En pantalla se ve bien, pero al ampliarlo en una maqueta o al imprimirlo los bordes de los m\xF3dulos se emborronan y los elementos peque\xF1os se funden. El esc\xE1ner necesita l\xEDmites n\xEDtidos, no suavizado.",
          "Para una tarjeta de visita o un folleto suele bastar un PNG de 1000 p\xEDxeles. Para una lona, un r\xF3tulo o un envase hace falta un vector: si no, la imprenta rechazar\xE1 el archivo o imprimir\xE1 un borr\xF3n."
        ]
      },
      {
        heading: "Un solo trazado en lugar de cientos de capas",
        paragraphs: [
          "En la exportaci\xF3n de Qrix los m\xF3dulos, los contornos de los marcadores y los n\xFAcleos se agrupan en un \xFAnico elemento `path` con la regla de relleno `nonzero`. Los contornos interiores de los marcadores van en sentido antihorario y producen agujeros reales, no parches blancos.",
          "La diferencia pr\xE1ctica: en Illustrator y Figma ese archivo se abre como un solo objeto. Se puede pintar, escalar y colocar sobre la maqueta sin desmontar cientos de cuadrados sueltos."
        ]
      },
      {
        heading: "Requisitos de impresi\xF3n",
        paragraphs: [
          "Deja una zona de silencio alrededor del c\xF3digo: cuatro m\xF3dulos como m\xEDnimo y mejor m\xE1s. No imprimas sobre brillo, foil ni fondo oscuro: los reflejos y el poco contraste matan la lectura antes que los errores en los datos.",
          "El tama\xF1o m\xEDnimo en papel ronda los 2 cent\xEDmetros de lado, y para enlaces largos, m\xE1s. Comprueba la maqueta en una impresora real y escanea desde la distancia a la que la gente lo va a escanear."
        ]
      },
      {
        heading: "El pie de texto sigue siendo vector",
        paragraphs: [
          "Si activas el pie de texto bajo el c\xF3digo, el texto se convierte en contornos de su propia tipograf\xEDa. En la maqueta no lo sustituir\xE1 una fuente del sistema ni se desplazar\xE1 al abrirlo en otra m\xE1quina, que es justo lo que suele pasar con las capas de texto en archivos ajenos.",
          "El pie queda fuera de la zona de silencio del s\xEDmbolo, as\xED que seg\xFAn el est\xE1ndar no afecta a la lectura."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFQu\xE9 resoluci\xF3n debe tener entonces el PNG?",
        a: "Para imprimir, no bajes de 1000 p\xEDxeles de lado y comprueba el tama\xF1o f\xEDsico: 300 dpi para 5 cent\xEDmetros son unos 590 p\xEDxeles."
      },
      {
        q: "\xBFSe puede obtener CMYK?",
        a: "El SVG guarda el color en RGB. Para la imprenta, convierte en la maqueta o al exportar a PDF: mejor hacer la conversi\xF3n una sola vez y comprobarla en una prueba de impresi\xF3n."
      },
      {
        q: "\xBFHace falta sangrado?",
        a: "Si el c\xF3digo queda cerca del borde, s\xED: a\xF1ade sangrado en la maqueta. Pero conviene mantener el c\xF3digo lejos de la l\xEDnea de corte para que no lo recorten."
      },
      {
        q: "\xBFSirve el SVG para bordado o grabado?",
        a: "Para grabado suele servir si los contornos son n\xEDtidos. Para bordado hace falta otra preparaci\xF3n: los m\xF3dulos finos se pierden en la puntada, as\xED que conviene ampliar el c\xF3digo y simplificar la forma."
      }
    ],
    cta: "Descargar el c\xF3digo en SVG",
    ctaHref: "/"
  },
  {
    slug: "istoriya-qr-kodov",
    title: "Historia del c\xF3digo QR: del almac\xE9n de piezas al men\xFA del caf\xE9",
    description: "C\xF3mo Denso Wave invent\xF3 el c\xF3digo QR en 1994: por qu\xE9 lo necesitaban las f\xE1bricas, qu\xE9 tiene que ver el juego de go y por qu\xE9 se extendi\xF3 tan r\xE1pido.",
    h1: "Historia del c\xF3digo QR: del almac\xE9n de piezas al men\xFA del caf\xE9",
    lede: "El c\xF3digo QR no se invent\xF3 para la publicidad. Naci\xF3 en una f\xE1brica para leer piezas en la cadena m\xE1s r\xE1pido \u2014 y treinta a\xF1os despu\xE9s acab\xF3 en las mesas de los caf\xE9s.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "La primera l\xEDnea que merec\xEDa ir dentro de un c\xF3digo"
    },
    sections: [
      {
        heading: "El problema que lo puso en marcha",
        paragraphs: [
          "A principios de los noventa, las piezas de Denso \u2014fabricante de componentes para autom\xF3viles\u2014 llevaban c\xF3digos de barras lineales corrientes. Un c\xF3digo conten\xEDa poco: una referencia, a veces un lote. El personal de almac\xE9n escaneaba varias etiquetas seguidas, y en una cadena cada segundo extra se multiplica por miles de operaciones al d\xEDa.",
          "Hac\xEDa falta un c\xF3digo con m\xE1s datos y lectura m\xE1s r\xE1pida, y desde cualquier \xE1ngulo: el operario pasa el lector sobre la pieza en vez de apuntar a una franja recta. Un c\xF3digo de barras lineal no puede hacerlo: codifica solo a lo ancho, en una l\xEDnea."
        ]
      },
      {
        heading: "Del tablero de go a una rejilla de m\xF3dulos",
        paragraphs: [
          "El equipo lo dirig\xEDa Masahiro Hara. Seg\xFAn su relato, la idea vino del tablero de go: la posici\xF3n de las piedras en una rejilla se puede codificar con tanta densidad como las casillas blancas y negras. As\xED, una matriz bidimensional de m\xF3dulos sustituy\xF3 a una fila de barras.",
          "Para que el c\xF3digo se lea en cualquier posici\xF3n, se colocaron tres cuadrados de localizaci\xF3n en las esquinas: los mismos tres cuadrados con los que una c\xE1mara encuentra el c\xF3digo y entiende su giro. El lector se orienta por ellos, as\xED que el c\xF3digo puede estar de lado, al rev\xE9s o torcido: basta con que se vean las tres marcas.",
          "El nombre Quick Response \u2014\xABrespuesta r\xE1pida\xBB\u2014 reflejaba el requisito principal: el c\xF3digo deb\xEDa reconocerse bastante m\xE1s r\xE1pido que un c\xF3digo de barras. El primer prototipo funcional apareci\xF3 en 1994."
        ]
      },
      {
        heading: "Un est\xE1ndar que nadie encerr\xF3",
        paragraphs: [
          "En 1999 el c\xF3digo entr\xF3 en la norma japonesa JIS X 0510 y en 2000 en la ISO/IEC 18004. La especificaci\xF3n fija versiones de 21\xD721 a 177\xD7177 m\xF3dulos, cuatro niveles de correcci\xF3n de errores y las reglas para codificar texto, d\xEDgitos y bytes.",
          "La correcci\xF3n de errores es una raz\xF3n aparte de su \xE9xito. La redundancia va de f\xE1brica: en el nivel H se puede perder hasta el 30 % del \xE1rea y el mensaje sigue ley\xE9ndose. Por eso un logo en el centro, una etiqueta gastada o un reflejo normalmente no matan el c\xF3digo.",
          "Denso Wave ten\xEDa una patente, pero nunca cobr\xF3 regal\xEDas y public\xF3 la especificaci\xF3n. Esa apertura hizo que el QR fuera com\xFAn: cualquiera pod\xEDa fabricar lectores y generadores sin pedir permiso."
        ]
      },
      {
        heading: "C\xF3mo el c\xF3digo sali\xF3 de la f\xE1brica",
        paragraphs: [
          "El QR se impuso primero en Jap\xF3n: tarjetas de visita, billetes, envases, y tel\xE9fonos con c\xE1mara que aprendieron a leerlo antes que en otros sitios. En el resto del mundo sigui\xF3 siendo ex\xF3tico mucho tiempo: hac\xEDa falta un lector y luego una aplicaci\xF3n aparte.",
          "El punto de inflexi\xF3n lleg\xF3 cuando las c\xE1maras de los m\xF3viles empezaron a leerlo solas: en 2017 el esc\xE1ner apareci\xF3 dentro de la c\xE1mara de iOS 11, y Android ofreci\xF3 lo mismo con los servicios de Google. Despu\xE9s, la pandemia de 2020 volvi\xF3 cotidiano el QR: men\xFAs, accesos, pagos, tarjetas de embarque.",
          "El c\xF3digo en s\xED apenas ha cambiado: lo que cambi\xF3 es lo de alrededor. Llegaron los c\xF3digos din\xE1micos con un enlace editable tras la impresi\xF3n y las estad\xEDsticas de escaneos. La matriz sigue siendo la misma rejilla que se invent\xF3 para un almac\xE9n."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFQui\xE9n invent\xF3 el c\xF3digo QR y cu\xE1ndo?",
        a: "El equipo de Denso Wave dirigido por Masahiro Hara, en 1994. El encargo era industrial: leer los datos de las piezas en f\xE1brica m\xE1s r\xE1pido y con m\xE1s fiabilidad."
      },
      {
        q: "\xBFPor qu\xE9 se llama Quick Response?",
        a: "Literalmente \xABrespuesta r\xE1pida\xBB: el c\xF3digo deb\xEDa sustituir al c\xF3digo de barras, m\xE1s lento de leer y con menos capacidad."
      },
      {
        q: "\xBFEl c\xF3digo QR es un est\xE1ndar abierto?",
        a: "S\xED. La especificaci\xF3n est\xE1 publicada y fijada en ISO/IEC 18004, y Denso Wave no cobra regal\xEDas por la tecnolog\xEDa."
      },
      {
        q: "\xBFEs cierto que un c\xF3digo parcialmente tapado se sigue leyendo?",
        a: "S\xED, gracias a la correcci\xF3n de errores. En el nivel H puede faltar hasta el 30 % del \xE1rea y el c\xF3digo se lee igual \u2014 de ah\xED los logos en el centro."
      }
    ],
    cta: "Crear mi c\xF3digo QR",
    ctaHref: "/"
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "QR est\xE1tico o din\xE1mico: diferencias y c\xF3mo elegir",
    description: "En qu\xE9 se diferencian un QR est\xE1tico y uno din\xE1mico: qu\xE9 llevan dentro, si se puede cambiar el enlace tras imprimir, de d\xF3nde salen las estad\xEDsticas y qu\xE9 cuesta la flexibilidad.",
    h1: "QR est\xE1tico o din\xE1mico: diferencias y c\xF3mo elegir",
    lede: "Uno lleva los datos dentro y el otro una direcci\xF3n corta. De ah\xED sale todo: si se puede cambiar el contenido tras imprimir, si hace falta un servidor y qu\xE9 pasa si el servicio cierra.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Una direcci\xF3n corta: detr\xE1s se esconde un enlace editable"
    },
    sections: [
      {
        heading: "Qu\xE9 lleva dentro el c\xF3digo",
        paragraphs: [
          "Un c\xF3digo est\xE1tico lleva los datos: la direcci\xF3n de un sitio, un texto, una cadena Wi-Fi, un tel\xE9fono. El m\xF3vil lee la matriz y obtiene el valor al instante, sin intermediarios. Se puede imprimir en una caja, meter en un PDF y olvidarse: funciona mientras la imagen se lea.",
          "Un c\xF3digo din\xE1mico lleva una direcci\xF3n corta del tipo qr-ix.com/d/abc123. El m\xF3vil abre esa direcci\xF3n, el servidor mira qu\xE9 hay guardado ahora en el c\xF3digo y manda a la persona m\xE1s all\xE1, al nuevo enlace. La matriz no cambia; la respuesta del servidor s\xED.",
          "De ah\xED la consecuencia principal: un c\xF3digo est\xE1tico no se puede reprogramar. Si el enlace caduca, hay que imprimir otra tirada. Uno din\xE1mico se edita tantas veces como haga falta, mientras viva el registro en el servidor."
        ]
      },
      {
        heading: "Qu\xE9 se puede y qu\xE9 no",
        paragraphs: [
          "Un c\xF3digo din\xE1mico aporta dos cosas que el est\xE1tico no tiene: cambiar el contenido tras imprimir y estad\xEDsticas de escaneos. Se ve cu\xE1ntas veces se escane\xF3, qu\xE9 d\xEDas, desde qu\xE9 pa\xEDses y en qu\xE9 dispositivos. Eso permite comparar dos locales o dos tiradas sin tocar el dise\xF1o.",
          "Pero la flexibilidad solo afecta al enlace. Si el c\xF3digo debe llevar datos y no una direcci\xF3n \u2014Wi-Fi, una cadena de pago Bitcoin, una vCard\u2014, lo din\xE1mico no tiene sentido: el m\xF3vil espera esos datos dentro del c\xF3digo, no una p\xE1gina que los muestre. Ese c\xF3digo sigue siendo est\xE1tico con cualquier servicio.",
          "La regla honesta es sencilla: se hace din\xE1mico lo que una persona abre como enlace. Todo lo dem\xE1s es est\xE1tico, y no es una limitaci\xF3n sino una propiedad del formato."
        ]
      },
      {
        heading: "Cu\xE1nto cuesta la flexibilidad",
        paragraphs: [
          "Un c\xF3digo din\xE1mico depende de un servidor. Mientras el servicio viva, el enlace cambia y las estad\xEDsticas se acumulan. Si el servicio cierra, todos los c\xF3digos impresos de la tirada dejan de llevar a ning\xFAn sitio: la matriz sigue en la caja, pero no hay respuesta detr\xE1s. Es el riesgo principal, y conviene tenerlo presente al elegir servicio para un envase que debe durar a\xF1os.",
          "Tambi\xE9n hay un coste de privacidad: un c\xF3digo est\xE1tico no toca la red, uno din\xE1mico sabe que lo escanearon. Un buen servicio recoge poco: cuenta con un hash de IP y d\xEDa, no guarda direcciones crudas ni pone cookies. Pero el hecho del escaneo pasa por un servidor.",
          "Y el tercer coste es el modo sin conexi\xF3n. Un c\xF3digo est\xE1tico se lee en un avi\xF3n, en una mina o en un s\xF3tano: los datos ya est\xE1n en la imagen. Uno din\xE1mico sin red abrir\xE1 la p\xE1gina del navegador, pero la redirecci\xF3n no ocurrir\xE1."
        ]
      },
      {
        heading: "C\xF3mo elegir",
        paragraphs: [
          "Elige est\xE1tico si el contenido no va a cambiar: direcci\xF3n del sitio, Wi-Fi para invitados, contacto en una tarjeta, n\xFAmero en un envase, instrucciones. Es m\xE1s barato, m\xE1s fiable e independiente de servidores ajenos.",
          "Elige din\xE1mico si el contenido puede cambiar, necesitas estad\xEDsticas o varios c\xF3digos comparten un destino: men\xFA de caf\xE9, campa\xF1a en un folleto, promo en un envase, un enlace en una publicaci\xF3n que quieras redirigir despu\xE9s.",
          "Tambi\xE9n hay un t\xE9rmino medio: imprimir un c\xF3digo est\xE1tico que apunte a tu propia p\xE1gina de redirecci\xF3n. As\xED controlas t\xFA la vida del enlace, mientras viva tu dominio."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFSe puede convertir un c\xF3digo est\xE1tico en din\xE1mico?",
        a: "No. Los datos ya est\xE1n fijados en la matriz, el c\xF3digo antiguo seguir\xE1 llevando al mismo sitio. Solo un c\xF3digo reci\xE9n impreso puede ser din\xE1mico."
      },
      {
        q: "\xBFQu\xE9 pasa con un c\xF3digo din\xE1mico si el servicio cierra?",
        a: "El c\xF3digo deja de funcionar: la matriz apunta al dominio del servicio y sin respuesta no hay redirecci\xF3n. Para envases duraderos conviene elegir un servicio de confianza o mantener la redirecci\xF3n en tu dominio."
      },
      {
        q: "\xBFLos c\xF3digos din\xE1micos cuentan escaneos sin cookies?",
        a: "S\xED. Basta con contar el hecho de la visita: d\xEDa, pa\xEDs y tipo de dispositivo. Qrix no guarda IPs crudas ni pone cookies: un contador no las necesita."
      },
      {
        q: "\xBFPor qu\xE9 el Wi-Fi y las cripto no pueden ser din\xE1micos?",
        a: "El m\xF3vil espera los datos dentro del c\xF3digo: una cadena WIFI: con la contrase\xF1a o una URI de pago. Un enlace a una p\xE1gina no conecta a una red ni rellena una direcci\xF3n de cartera."
      }
    ],
    cta: "Crear un c\xF3digo QR",
    ctaHref: "/"
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "Para qu\xE9 m\xE1s sirven los c\xF3digos QR: 20 usos",
    description: "Un c\xF3digo QR no es solo un enlace a una web. Wi-Fi para invitados, tarjeta de visita, men\xFA, inventario, carteles de museo y una docena de tareas donde ahorra tiempo.",
    h1: "Para qu\xE9 m\xE1s sirven los c\xF3digos QR: 20 usos",
    lede: "Casi siempre un QR lleva a una web. El formato sabe hacer m\xE1s: conectar a una red, guardar un contacto, abrir un manual, etiquetar equipo o contar la historia de una pieza de museo.",
    demo: {
      value: "20 usos: men\xFA, Wi-Fi, tarjeta, entrada, stock",
      label: "Texto plano: un c\xF3digo tambi\xE9n puede llevar un mensaje"
    },
    sections: [
      {
        heading: "Casa y d\xEDa a d\xEDa",
        paragraphs: [
          "El Wi-Fi de invitados en la nevera es el caso m\xE1s claro: nadie deletrea la contrase\xF1a, el invitado apunta y se conecta. Al lado, una tarjeta vCard: el contacto entra en el tel\xE9fono con un toque, sin teclear n\xFAmeros.",
          "Electrodom\xE9sticos: un c\xF3digo en la lavadora o la cafetera abre el manual o la p\xE1gina de consumibles. Una estanter\xEDa de herramientas, una caja de luces de Navidad, un caj\xF3n de documentos: una etiqueta dice qu\xE9 hay dentro sin abrirlo.",
          "Plantas de interior: un c\xF3digo por maceta con el nombre, el riego y la fecha del trasplante. Una maleta con c\xF3digo en el asa: si se pierde, quien la encuentre tiene d\xF3nde escribir, y tu tel\xE9fono no queda a la vista."
        ]
      },
      {
        heading: "Comercio y empresa",
        paragraphs: [
          "Men\xFA, pago, rese\xF1as y fidelidad son el equipo b\xE1sico de caf\xE9s y salones. Un c\xF3digo en la mesa sustituye la pila de cartas plastificadas, uno en caja abre la p\xE1gina de rese\xF1as, uno en el escaparate lleva a la ficha del producto con tallas y stock.",
          "Promo en el envase: alguien fotograf\xEDa el c\xF3digo de la caja y llega a la oferta. Aqu\xED es donde importa la diferencia entre est\xE1tico y din\xE1mico: un c\xF3digo est\xE1tico nunca sabr\xE1 que la campa\xF1a termin\xF3.",
          "Eventos: acreditaci\xF3n del participante, programa del congreso, enlace para contactar con la organizaci\xF3n, un QR en la diapositiva en lugar de una direcci\xF3n larga que nadie va a teclear."
        ]
      },
      {
        heading: "Producci\xF3n y almac\xE9n",
        paragraphs: [
          "Inventario: un c\xF3digo en la m\xE1quina, la estanter\xEDa o la caja abre la ficha del objeto: n\xFAmero de serie, responsable, historial de reparaciones. Se escanea en la nave, donde abrir un port\xE1til no tiene sentido.",
          "Listas y rondas: un c\xF3digo en el armario o el punto de servicio abre el formulario de inspecci\xF3n y la persona marca en el sitio. M\xE1s simple que una hoja de papel que se pierde.",
          "Log\xEDstica: l\xEDneas del albar\xE1n, direcciones, n\xFAmeros de contenedor. En el almac\xE9n mandan los c\xF3digos de barras y DataMatrix, pero el QR ayuda cuando hace falta m\xE1s dato o texto legible."
        ]
      },
      {
        heading: "Ciudad, cultura y estudios",
        paragraphs: [
          "Carteles de museo: un c\xF3digo junto a la pieza abre la audiogu\xEDa o una p\xE1gina con su historia, en varios idiomas. Se\xF1ales de ciudad, paradas, monumentos: el mismo truco.",
          "Educaci\xF3n: enlaces a materiales en el libro o en la hoja, un QR en la pizarra en lugar de una direcci\xF3n larga, c\xF3digos en la biblioteca en lugar de un formulario.",
          "Donde el c\xF3digo no sirve: en marcha, a oscuras, en una pegatina peque\xF1a vista de lejos. Si teclear la direcci\xF3n es m\xE1s f\xE1cil que apuntar con la c\xE1mara, el c\xF3digo no ayuda."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFPuede un solo c\xF3digo cubrir varias tareas?",
        a: "Un c\xF3digo lleva un valor. Si hay varias tareas, el c\xF3digo lleva a una p\xE1gina central con enlaces, lo que exige servidor y, casi siempre, un c\xF3digo din\xE1mico."
      },
      {
        q: "\xBFHace falta QR en el men\xFA si hay camarero?",
        a: "Es una cuesti\xF3n de comodidad, no de ideolog\xEDa. El c\xF3digo ayuda cuando hay mucha gente, la carta cambia a menudo o quieres mostrar fotos e ingredientes. Si el camarero es m\xE1s r\xE1pido, que siga el camarero."
      },
      {
        q: "\xBFFunciona sin internet?",
        a: "El est\xE1tico s\xED: los datos est\xE1n en la imagen y leerlo no necesita red. El din\xE1mico abrir\xE1 su p\xE1gina solo con conexi\xF3n."
      },
      {
        q: "\xBFSe puede guardar un importe o una contrase\xF1a?",
        a: "T\xE9cnicamente s\xED, pero sirve de poco: quien ve el c\xF3digo obtiene el valor. No metas contrase\xF1as ni importes: el c\xF3digo no cifra."
      }
    ],
    cta: "Crear mi c\xF3digo",
    ctaHref: "/"
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Tipos de c\xF3digos de barras: EAN, Code 128, ITF y su uso",
    description: "Los c\xF3digos de barras lineales que conviene conocer: EAN-13 y UPC para comercio, Code 128 y Code 39 para almac\xE9n, ITF-14 para cajas y algunos formatos especiales.",
    h1: "Tipos de c\xF3digos de barras: EAN, Code 128, ITF y su uso",
    lede: "El c\xF3digo de barras no es un est\xE1ndar sino una docena. El formato decide qu\xE9 caracteres caben, cu\xE1ntos datos entran y si una caja cualquiera lo va a leer.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: doce d\xEDgitos m\xE1s el d\xEDgito de control que calcula el codificador"
    },
    sections: [
      {
        heading: "Por qu\xE9 hay tantos formatos",
        paragraphs: [
          "Un c\xF3digo lineal guarda los datos en el ancho de las barras: cuantos m\xE1s caracteres, m\xE1s largo el c\xF3digo. Por eso cada formato tiene su alfabeto y su oficio: un n\xFAmero de art\xEDculo de trece d\xEDgitos no es lo mismo que un n\xFAmero de serie con letras y guiones.",
          "Los formatos se diferencian en tres cosas: el juego de caracteres (solo d\xEDgitos o todo ASCII), la detecci\xF3n de errores (d\xEDgito de control obligatorio o no) y la densidad. Cuanto m\xE1s denso el c\xF3digo, m\xE1s finas las barras y m\xE1s exigente la impresi\xF3n."
        ]
      },
      {
        heading: "C\xF3digos de comercio: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 es el est\xE1ndar del comercio en casi todo el mundo salvo EE. UU. y Canad\xE1, donde manda UPC-A. Sus trece d\xEDgitos se reparten en prefijo de pa\xEDs o registro, n\xFAmero de fabricante y n\xFAmero de art\xEDculo; el \xFAltimo es un d\xEDgito de control calculado con los doce primeros.",
          "EAN-8 existe donde el envase no deja sitio: cajas peque\xF1as, sticks, cosm\xE9tica. UPC-A es la misma idea con doce d\xEDgitos para el mercado estadounidense; los lectores modernos leen ambos, pero una caja de EE. UU. espera UPC.",
          "Importante: el c\xF3digo de barras no contiene el precio. Codifica solo un identificador y la caja busca el precio en su base. No se \xABcambia el precio en el c\xF3digo\xBB \u2014 ni hace falta."
        ]
      },
      {
        heading: "Almac\xE9n y log\xEDstica: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 es el m\xE1s compacto de los habituales: codifica todo ASCII, incluidas min\xFAsculas y caracteres de control, lo que lo hace la opci\xF3n para n\xFAmeros de serie, direcciones y referencias internas. Suma de control obligatoria y longitud variable.",
          "Code 39 es antiguo y muy tolerante con la calidad de impresi\xF3n: may\xFAsculas, d\xEDgitos y pocos s\xEDmbolos, pero se lee incluso en una impresora barata y se comprueba a ojo. Se ve a menudo en etiquetas de inventario.",
          "ITF-14 es el c\xF3digo de la caja: catorce d\xEDgitos, barras anchas, pensado para leer a distancia y en condiciones sucias. Nunca se usa en caja \u2014 vive en el nivel del embalaje y el almac\xE9n."
        ]
      },
      {
        heading: "Formatos especiales",
        paragraphs: [
          "Codabar aparece en bibliotecas, bancos de sangre y sistemas antiguos: d\xEDgitos y pocos s\xEDmbolos, estructura muy simple. Code 93 es un pariente m\xE1s denso de Code 39, presente en la industria.",
          "MSI sirve al inventario en algunos sectores, solo d\xEDgitos. Pharmacode es para envases farmac\xE9uticos: un c\xF3digo num\xE9rico peque\xF1o que no leen las cajas sino las l\xEDneas de producci\xF3n.",
          "La regla corta: un producto de venta lleva EAN-13 o UPC seg\xFAn el pa\xEDs. El seguimiento interno lleva Code 128 o Code 39. Las cajas en un pal\xE9 llevan ITF-14. Lo dem\xE1s existe porque un sistema concreto lo exige."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFEn qu\xE9 se diferencian EAN-13 y UPC-A?",
        a: "EAN-13 tiene trece d\xEDgitos y es el est\xE1ndar internacional del comercio. UPC-A tiene doce y sirve en EE. UU. y Canad\xE1. Los lectores leen ambos, pero el sistema de caja puede esperar un formato concreto."
      },
      {
        q: "\xBFHace falta GS1 para imprimir c\xF3digos de barras?",
        a: "Vender en comercio exige un GTIN, que emite GS1. Para seguimiento interno, almac\xE9n o inventario puedes imprimir tus propios c\xF3digos con libertad, aunque no ser\xE1n \xFAnicos a escala mundial."
      },
      {
        q: "\xBFPor qu\xE9 no se lee mi c\xF3digo de barras?",
        a: "Casi siempre por contraste, tama\xF1o y zona de silencio: los m\xE1rgenes deben quedar blancos. Tampoco se pueden estirar las barras de forma desigual: las proporciones del formato importan."
      },
      {
        q: "\xBFSe pueden imprimir c\xF3digos de barras en casa?",
        a: "S\xED, una impresora l\xE1ser de 300 dpi basta para Code 128 y Code 39. Para EAN-13 hace falta m\xE1s tama\xF1o y comprobar con lector: los c\xF3digos de comercio son sensibles a la geometr\xEDa."
      }
    ],
    cta: "Crear un c\xF3digo de barras",
    ctaHref: "/barcode"
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "C\xF3mo hacer un c\xF3digo de barras: paso a paso",
    description: "Del formato a la prueba con lector: c\xF3mo hacer un c\xF3digo de barras, qu\xE9 tama\xF1o elegir, de d\xF3nde salen los datos y por qu\xE9 a veces no se lee a la primera.",
    h1: "C\xF3mo hacer un c\xF3digo de barras: paso a paso",
    lede: "Un c\xF3digo de barras se hace en cinco minutos si antes decides tres cosas: qu\xE9 formato necesitas, qu\xE9 datos codificas y sobre qu\xE9 se va a imprimir.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: letras, d\xEDgitos y guiones para referencias internas"
    },
    sections: [
      {
        heading: "Paso 1. Saber qui\xE9n lee el c\xF3digo",
        paragraphs: [
          "Eso decide el formato. Si el producto va a comercio, hace falta EAN-13 o UPC-A: lo lee la caja, y sin un GTIN de GS1 no se acepta. Para seguimiento interno \u2014stock, herramientas, carpetas\u2014 basta Code 128 o Code 39.",
          "Si el c\xF3digo vive en una caja de log\xEDstica, mira ITF-14. El error en este paso es el m\xE1s caro: las etiquetas se reimprimen, el embalaje impreso con el formato equivocado no."
        ]
      },
      {
        heading: "Paso 2. Reunir los datos",
        paragraphs: [
          "Para EAN-13 son trece d\xEDgitos: prefijo, n\xFAmero de fabricante, n\xFAmero de art\xEDculo y d\xEDgito de control. Para un c\xF3digo interno sirve cualquier cifra, pero el d\xEDgito de control hay que calcularlo o la caja rechazar\xE1 el c\xF3digo.",
          "Code 128 acepta casi todo: referencia, n\xFAmero de serie, direcci\xF3n de estanter\xEDa. El \xFAnico l\xEDmite es la longitud: m\xE1s caracteres, c\xF3digo m\xE1s ancho. En una etiqueta peque\xF1a diez caracteres se leen mejor que treinta."
        ]
      },
      {
        heading: "Paso 3. Generar y guardar",
        paragraphs: [
          "En Qrix elige el formato, escribe el valor y revisa la vista previa: las barras deben llevar los mismos caracteres y el d\xEDgito de control debe a\xF1adirse solo. Guarda SVG para imprenta o PNG para pantalla.",
          "El SVG es mejor para imprimir: escala sin perder nitidez y la imprenta no pedir\xE1 el vector. En PNG toma p\xEDxeles de sobra para que el c\xF3digo no se vea borroso dentro de una maqueta."
        ]
      },
      {
        heading: "Paso 4. Imprimir y probar",
        paragraphs: [
          "Imprime sobre blanco y no deformes: un c\xF3digo de barras no se escala en ancho separado de la altura, a los formatos no les gusta. Deja m\xE1rgenes: la zona de silencio debe quedar blanca, si no el lector no encuentra el inicio del c\xF3digo.",
          "Prueba con el lector que se va a usar de verdad: m\xF3vil, lector de mano, caja. Si no lee a la primera, sube la altura de las barras y el contraste, no la resoluci\xF3n de la impresora.",
          "Y por \xFAltimo, imprime el valor legible bajo el c\xF3digo. Si el lector falla, el n\xFAmero se puede teclear \u2014 eso salva un inventario."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFQu\xE9 formato para seguimiento interno?",
        a: "Code 128 si necesitas letras y d\xEDgitos, Code 39 si importa la tolerancia de impresi\xF3n. Para un almac\xE9n con n\xFAmeros largos, Code 128 es m\xE1s compacto y m\xE1s fiable."
      },
      {
        q: "\xBFHay que registrar el c\xF3digo de barras?",
        a: "Para vender en tiendas s\xED: el GTIN se obtiene en GS1. Para uso interno no hace falta registro: basta con que el c\xF3digo sea \xFAnico dentro de tu sistema."
      },
      {
        q: "\xBFPor qu\xE9 mi m\xF3vil no lee el c\xF3digo?",
        a: "Casi siempre por reflejos, tama\xF1o peque\xF1o y falta de m\xE1rgenes. Prueba a aumentar la altura de las barras, quitar el brillo y dejar un margen blanco de al menos diez veces la barra m\xE1s fina."
      },
      {
        q: "\xBFSe puede imprimir en una impresora normal?",
        a: "S\xED, una l\xE1ser de 300 ppp sirve para Code 128 y Code 39. La de inyecci\xF3n tambi\xE9n, si el papel no se corre: las barras finas son lo primero que se pierde cuando la tinta empapa."
      }
    ],
    cta: "Crear un c\xF3digo de barras",
    ctaHref: "/barcode"
  },
  {
    slug: "qr-kod-vizitka",
    title: "Tarjeta de visita en QR: vCard sin errores",
    description: "C\xF3mo meter una tarjeta de visita en un QR: qu\xE9 campos hacen falta, por qu\xE9 se rompe el cir\xEDlico, vCard 2.1 frente a 3.0 y c\xF3mo probar antes de imprimir.",
    h1: "Tarjeta de visita en QR: vCard sin errores",
    lede: "Este c\xF3digo no lleva un enlace sino la tarjeta: nombre, empresa, tel\xE9fono. El m\xF3vil la lee y ofrece guardar el contacto, sin teclear nada y sin internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: unas l\xEDneas de texto que el m\xF3vil convierte en un contacto"
    },
    sections: [
      {
        heading: "Qu\xE9 es vCard y por qu\xE9 va dentro del c\xF3digo",
        paragraphs: [
          "vCard es un formato de texto para tarjetas de visita con m\xE1s de veinte a\xF1os. Tiene campos para nombre, empresa, puesto, tel\xE9fonos, correo, direcci\xF3n y nota. Los m\xF3viles y clientes de correo lo entienden sin instalar nada.",
          "El c\xF3digo guarda esas l\xEDneas enteras, as\xED que la tarjeta funciona sin conexi\xF3n y no depende de ninguna web. La persona apunta con la c\xE1mara, ve la ficha del contacto y la guarda con un toque.",
          "La otra cara: hay m\xE1s datos que en un enlace, as\xED que el c\xF3digo es m\xE1s denso. En una pegatina peque\xF1a puede no leerse: una vCard conviene imprimirla m\xE1s grande que un c\xF3digo normal."
        ]
      },
      {
        heading: "El conjunto m\xEDnimo de campos",
        paragraphs: [
          "M\xEDnimo \xFAtil: nombre (FN), empresa (ORG) y una v\xEDa de contacto: tel\xE9fono (TEL) o correo (EMAIL). Con eso el contacto se guarda y se reconoce.",
          "Lo dem\xE1s es opcional: puesto (TITLE), sitio (URL), direcci\xF3n (ADR), nota (NOTE). M\xE1s campos, c\xF3digo m\xE1s largo: diez l\xEDneas sobre logros est\xE1n mejor en papel.",
          "El formato exige BEGIN:VCARD en la primera l\xEDnea y END:VCARD en la \xFAltima. Sin ellas el m\xF3vil no sabe que es una tarjeta y muestra texto plano."
        ]
      },
      {
        heading: "Por qu\xE9 se rompe el cir\xEDlico",
        paragraphs: [
          "vCard 2.1 no supone UTF-8 por defecto y algunos m\xF3viles antiguos leen las letras rusas como basura. vCard 3.0 ya espera UTF-8, as\xED que los dispositivos modernos la leen bien.",
          "Los campos tienen caracteres de servicio: el punto y coma separa partes del nombre, la coma separa elementos de una lista, la barra invertida escapa. Sin escapar, el m\xF3vil corta el valor: una empresa \xABIvanov; socios\xBB se convierte en dos.",
          "Por eso conviene probar los valores largos en un m\xF3vil real: iPhone y Android. Es m\xE1s r\xE1pido que descubrir en la tirada por qu\xE9 el lector muestra medio nombre."
        ]
      },
      {
        heading: "Imprimir y comprobar",
        paragraphs: [
          "Tama\xF1o como el de un c\xF3digo con enlace largo: desde tres cent\xEDmetros, y m\xE1s si hay muchos campos. Una tarjeta rara vez se lee de lejos: importan m\xE1s el contraste y la nitidez.",
          "Comprueba en dos m\xF3viles de sistemas distintos: uno muestra vista previa del contacto, otro puede abrir texto. Es normal, pero aseg\xFArate de que est\xE1n todos los campos.",
          "Y deja texto legible en el papel: nombre, tel\xE9fono, correo. El c\xF3digo acelera el guardado, pero si la c\xE1mara falla hay que saber a qui\xE9n llamar."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFEn qu\xE9 se diferencia una vCard de un enlace a una web?",
        a: "Un enlace abre una p\xE1gina y necesita internet. Una vCard guarda el contacto dentro del c\xF3digo y funciona sin conexi\xF3n, a cambio de un c\xF3digo m\xE1s denso."
      },
      {
        q: "\xBFSe puede poner una foto en la vCard?",
        a: "T\xE9cnicamente s\xED, pero el c\xF3digo crece mucho y deja de leerse en papel. Para una foto, mejor un enlace al perfil o a una p\xE1gina de contacto."
      },
      {
        q: "\xBFCu\xE1ntos campos caben?",
        a: "Cuantos m\xE1s campos, m\xE1s denso el c\xF3digo y m\xE1s grande hay que imprimirlo. L\xEDmite pr\xE1ctico: nombre, empresa, puesto, dos tel\xE9fonos, correo y sitio."
      },
      {
        q: "\xBFPor qu\xE9 mi m\xF3vil no ofrece guardar el contacto?",
        a: "Lo m\xE1s probable es que la estructura est\xE9 rota: falta BEGIN:VCARD o END:VCARD, no se escaparon los puntos y comas, o se us\xF3 un formato antiguo con codificaci\xF3n que el aparato no entiende."
      }
    ],
    cta: "Crear una vCard QR",
    ctaHref: "/?type=contact"
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "Tama\xF1o de un QR para imprimir: cu\xE1ntos cent\xEDmetros",
    description: "C\xF3mo elegir el tama\xF1o de un QR: la regla de distancia, por qu\xE9 el m\xF3dulo importa m\xE1s que los cent\xEDmetros, qu\xE9 m\xE1rgenes hacen falta y por qu\xE9 un enlace largo se lee peor.",
    h1: "Tama\xF1o de un QR para imprimir: cu\xE1ntos cent\xEDmetros",
    lede: "Un c\xF3digo falla cuando sus m\xF3dulos son demasiado peque\xF1os, y el tama\xF1o en cent\xEDmetros no dice nada por s\xED solo. Deciden la densidad, la distancia y los m\xE1rgenes.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "Enlace corto: menos m\xF3dulos, o sea un punto mayor al mismo tama\xF1o"
    },
    sections: [
      {
        heading: "La regla de la distancia",
        paragraphs: [
          "Regla de trabajo: un cent\xEDmetro de lado por cada diez cent\xEDmetros de distancia. Un c\xF3digo de 3 cm se lee a 30 cm, uno de 10 cm a un metro, un cartel de 30 cm a tres metros.",
          "Para una tarjeta o una pegatina, el l\xEDmite bajo son 2 cm y lo c\xF3modo 3 cm. Por debajo de dos cent\xEDmetros el m\xF3vil a\xFAn puede leer, pero solo con buena luz y sin reflejos: en papel mate es una loter\xEDa."
        ]
      },
      {
        heading: "El m\xF3dulo importa m\xE1s que los cent\xEDmetros",
        paragraphs: [
          "Un QR se compone de m\xF3dulos, los cuadraditos. Un enlace corto tiene menos, uno largo m\xE1s. Mete una direcci\xF3n larga en los mismos 2 cm y cada m\xF3dulo encoge, as\xED que el c\xF3digo deja de leerse aunque el tama\xF1o impreso no cambi\xF3.",
          "Referencia pr\xE1ctica: el lado del m\xF3dulo no debe bajar de 0,3\u20130,4 mm en impresi\xF3n. El c\xE1lculo es simple: divide el tama\xF1o del c\xF3digo entre el n\xFAmero de m\xF3dulos por lado \u2014 29 en la versi\xF3n 3, 57 en la 10.",
          "Conclusi\xF3n: si quieres un c\xF3digo peque\xF1o, acorta el enlace. Una direcci\xF3n corta baja la densidad y deja margen para una impresi\xF3n imprecisa."
        ]
      },
      {
        heading: "M\xE1rgenes, contraste y material",
        paragraphs: [
          "El c\xF3digo necesita una zona clara de al menos cuatro m\xF3dulos: as\xED el lector encuentra los bordes. Un c\xF3digo pegado a un borde oscuro o recortado al ras se lee peor, aunque todo lo dem\xE1s sea perfecto.",
          "El contraste debe ser alto: m\xF3dulos oscuros sobre fondo claro. Un c\xF3digo invertido \u2014claro sobre oscuro\u2014 no lo leen todos los lectores, y el laminado brillante produce reflejos que matan la lectura.",
          "En film transparente y metal, imprime el c\xF3digo sobre fondo blanco: el lector necesita un fondo, si no ve el contraste de lo que hay detr\xE1s."
        ]
      },
      {
        heading: "Comprobar antes de la tirada",
        paragraphs: [
          "No lo pruebes en pantalla: imprime una prueba en el mismo papel y con el mismo m\xE9todo. La pantalla es m\xE1s brillante y n\xEDtida que cualquier impresi\xF3n, as\xED que lo que all\xED se lee puede fallar en papel.",
          "Prueba desde la distancia real y en varios m\xF3viles: un lector se apa\xF1a mejor y otro peor. Si no se lee a la primera, aumenta el tama\xF1o, no la resoluci\xF3n del archivo."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFCu\xE1l es el tama\xF1o m\xEDnimo de un QR?",
        a: "Unos 2 cm de lado para un enlace corto le\xEDdo a 20\u201330 cm. Con una direcci\xF3n larga el m\xEDnimo sube: los m\xF3dulos no deben bajar de 0,3 mm."
      },
      {
        q: "\xBFPor qu\xE9 se lee peor un c\xF3digo con enlace largo?",
        a: "Un enlace largo necesita m\xE1s m\xF3dulos. A igual tama\xF1o f\xEDsico cada m\xF3dulo es menor y a la c\xE1mara le cuesta distinguir cuadrados vecinos."
      },
      {
        q: "\xBFSe puede imprimir un QR sobre fondo de color?",
        a: "S\xED, si el contraste con los m\xF3dulos es alto: c\xF3digo oscuro sobre fondo claro. Muchos lectores rechazan la inversi\xF3n y el contraste bajo."
      },
      {
        q: "\xBFHacen falta m\xE1rgenes?",
        a: "S\xED, al menos cuatro m\xF3dulos de margen claro. Sin ellos el lector no encuentra el borde del c\xF3digo, sobre todo junto a texto o al borde de la pegatina."
      }
    ],
    cta: "Crear un c\xF3digo del tama\xF1o justo",
    ctaHref: "/"
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 por dentro: qu\xE9 significan los d\xEDgitos y el control",
    description: "Desmontamos un c\xF3digo de barras de comercio: prefijo de pa\xEDs, n\xFAmero de fabricante, n\xFAmero de art\xEDculo y d\xEDgito de control, con un c\xE1lculo paso a paso.",
    h1: "EAN-13 por dentro: qu\xE9 significan los d\xEDgitos y el control",
    lede: "Los trece d\xEDgitos bajo las barras no son casualidad. Llevan el pa\xEDs de registro, el fabricante, el art\xEDculo y un control que detecta erratas.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Trece d\xEDgitos: el \xFAltimo es de control y se calcula con los doce primeros"
    },
    sections: [
      {
        heading: "De qu\xE9 se compone el n\xFAmero",
        paragraphs: [
          "EAN-13 es un GTIN de trece d\xEDgitos. Los dos o tres primeros indican el pa\xEDs o regi\xF3n de registro, luego va el n\xFAmero de empresa que emite GS1, despu\xE9s el n\xFAmero de art\xEDculo dentro de la empresa y el \xFAltimo d\xEDgito es el de control.",
          "El prefijo no dice d\xF3nde se fabric\xF3 el producto: muestra d\xF3nde se registr\xF3 el n\xFAmero. Un chocolate hecho en un pa\xEDs puede llevar el prefijo de otro si la marca registr\xF3 all\xED el c\xF3digo.",
          "El n\xFAmero de art\xEDculo es \xFAnico dentro de la empresa. Un GTIN es un producto con un peso y un envase: si cambia el volumen o el sabor, hace falta un c\xF3digo nuevo."
        ]
      },
      {
        heading: "C\xF3mo se calcula el d\xEDgito de control",
        paragraphs: [
          "Se toman los doce primeros d\xEDgitos y se numeran de izquierda a derecha. Los de posici\xF3n impar se multiplican por 1 y los de posici\xF3n par por 3. Se suma todo, se descartan las decenas y se completa el resto hasta diez.",
          "Ejemplo: 4 6 0 1 2 3 4 5 6 7 8 9. Suma ponderada: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. La \xFAltima cifra es 7, as\xED que el control es 3: 4601234567893.",
          "El control detecta justo las erratas: si se cambia un d\xEDgito, la suma cambia y el c\xF3digo no cuadra. La caja o el lector rechazar\xE1 ese c\xF3digo de barras."
        ]
      },
      {
        heading: "Por qu\xE9 protesta la caja",
        paragraphs: [
          "Tres causas frecuentes: d\xEDgito de control err\xF3neo, n\xFAmero que no est\xE1 en la base de la tienda, c\xF3digo ya usado por otro producto. La primera se ve al instante: el lector informa de un error de formato.",
          "La segunda es organizativa: el c\xF3digo es correcto, pero el producto falta en el cat\xE1logo. La tercera pasa con generaci\xF3n manual, cuando un fabricante inventa n\xFAmeros y acaba con duplicados.",
          "Por eso el comercio toma un GTIN de GS1: as\xED el n\xFAmero es \xFAnico en el mundo y no hay que acordarlo con cada tienda."
        ]
      },
      {
        heading: "C\xF3digo propio sin GS1",
        paragraphs: [
          "El seguimiento interno no exige registro. Los prefijos 02 y 20\u201329 est\xE1n reservados para uso interno: esos c\xF3digos no llegan al comercio, pero funcionan perfectamente en almac\xE9n e inventario.",
          "Si el producto se queda en la empresa, sirve cualquier n\xFAmero: solo hay que calcular el control y evitar repeticiones. Qrix calcula el d\xEDgito de control por ti."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFD\xF3nde consigo un GTIN para un producto?",
        a: "En GS1: la organizaci\xF3n emite el prefijo y lleva el registro. En Rusia es GS1 Russia; en otros pa\xEDses, la delegaci\xF3n local de GS1."
      },
      {
        q: "\xBFSe puede calcular el control a mano?",
        a: "S\xED, con pesos 1 y 3: la suma de los d\xEDgitos en posici\xF3n impar m\xE1s tres veces la de posici\xF3n par, y luego completar hasta diez. Qrix lo hace autom\xE1ticamente."
      },
      {
        q: "\xBFQu\xE9 pasa si el control no cuadra?",
        a: "El lector informa de un error de formato y la caja no acepta el producto. Hay que reimprimir el c\xF3digo: la comprobaci\xF3n va dentro del formato."
      },
      {
        q: "\xBFEs obligatorio EAN-13 en comercio?",
        a: "Para vender en tiendas y para el marcado, s\xED: se usa un GTIN. Para necesidades internas puedes imprimir tus c\xF3digos en los rangos reservados."
      }
    ],
    cta: "Crear un c\xF3digo de barras",
    ctaHref: "/barcode"
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix y marcado: en qu\xE9 se diferencia del QR",
    description: "Qu\xE9 es DataMatrix, por qu\xE9 lo usa la trazabilidad, en qu\xE9 se diferencia de un c\xF3digo QR y por qu\xE9 a veces hay dos c\xF3digos en un mismo envase.",
    h1: "DataMatrix y marcado: en qu\xE9 se diferencia del QR",
    lede: "En una caja de medicamento o un paquete de tabaco suele haber no un QR sino un peque\xF1o cuadrado de puntos. Es DataMatrix, el formato elegido para el marcado.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "La misma cadena de marcado, pero en QR para que la lea un m\xF3vil normal"
    },
    sections: [
      {
        heading: "Qu\xE9 es DataMatrix",
        paragraphs: [
          "DataMatrix es un c\xF3digo bidimensional como el QR, pero con otra geometr\xEDa: tiene lados s\xF3lidos en escuadra que el lector usa para orientarse, y los datos van en una rejilla densa de puntos.",
          "Con los mismos datos, DataMatrix es m\xE1s compacto que el QR, por eso se elige para envases peque\xF1os: ampollas, paquetes de tabaco, etiquetas de joyer\xEDa. En un cuadrado de un cent\xEDmetro cabe un n\xFAmero de serie."
        ]
      },
      {
        heading: "Por qu\xE9 lo usa el marcado",
        paragraphs: [
          "El marcado traza el producto de la f\xE1brica a la caja. El c\xF3digo lleva no solo el n\xFAmero de art\xEDculo sino el n\xFAmero de serie de ese envase concreto, as\xED que dos envases iguales se diferencian.",
          "Eso sirve contra las falsificaciones y para la contabilidad: al vender, el c\xF3digo se anula y el mismo envase no se puede vender dos veces. De ah\xED DataMatrix con n\xFAmero de serie \xFAnico."
        ]
      },
      {
        heading: "En qu\xE9 se diferencia del QR",
        paragraphs: [
          "Cualquier m\xF3vil lee QR; no todos leen DataMatrix. La c\xE1mara del iPhone no siempre lo reconoce, mientras que los lectores de marcado leen ambos formatos.",
          "El QR suele codificar un enlace o texto; el DataMatrix del marcado lleva una estructura estricta: identificador de art\xEDculo, n\xFAmero de serie y c\xF3digo de verificaci\xF3n. No es texto libre sino campos con longitudes fijas.",
          "Otra diferencia es el tama\xF1o y la densidad: DataMatrix se imprime muy peque\xF1o, mientras que un QR con los mismos datos necesitar\xEDa m\xE1s espacio."
        ]
      },
      {
        heading: "Por qu\xE9 dos c\xF3digos en un envase",
        paragraphs: [
          "A menudo conviven un DataMatrix de marcado y un QR al sitio de la marca. El primero es para el Estado y la caja; el segundo, para el cliente que quiere saber m\xE1s.",
          "Son trabajos distintos y no se pueden fusionar: el marcado exige un n\xFAmero de serie inmutable, y un enlace puede cambiar. Por eso los fabricantes imprimen los dos."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFDataMatrix es lo mismo que QR?",
        a: "No. Es otro formato bidimensional, con otra geometr\xEDa y otra estructura de datos. Los lectores suelen leer ambos; los m\xF3viles, solo QR."
      },
      {
        q: "\xBFPuedo usar DataMatrix para mi propio seguimiento?",
        a: "S\xED, pero necesitas un lector que lo lea: la c\xE1mara de un m\xF3vil no siempre puede. Para tareas internas es m\xE1s simple QR o Code 128."
      },
      {
        q: "\xBFQu\xE9 es un c\xF3digo de marcado?",
        a: "Una cadena con identificador de art\xEDculo, n\xFAmero de serie y c\xF3digo de verificaci\xF3n. Se pone en el envase y se anula al vender, as\xED no se vende dos veces."
      },
      {
        q: "\xBFPor qu\xE9 QR y DataMatrix en el mismo envase?",
        a: "Son tareas distintas: DataMatrix sirve a la trazabilidad y a la caja; el QR, al cliente que quiere la p\xE1gina de la marca o el prospecto."
      }
    ],
    cta: "Crear un c\xF3digo QR",
    ctaHref: "/"
  },
  {
    slug: "chto-skaner-uznaet",
    title: "Qu\xE9 revela un escaneo sobre la persona tras el QR",
    description: "Qu\xE9 se ve al escanear un c\xF3digo est\xE1tico o din\xE1mico: qu\xE9 datos se recogen, para qu\xE9 sirve un hash de IP, si se ponen cookies y si se puede identificar a alguien.",
    h1: "Qu\xE9 revela un escaneo sobre la persona tras el QR",
    lede: "Un escaneo es una petici\xF3n, no una vigilancia. Pero un c\xF3digo din\xE1mico sabe m\xE1s que uno est\xE1tico, y conviene saber qu\xE9 acaba en las estad\xEDsticas.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Un c\xF3digo din\xE1mico: el servidor ve una visita, no una persona"
    },
    sections: [
      {
        heading: "Un c\xF3digo est\xE1tico no transmite nada",
        paragraphs: [
          "Hasta que la persona abre el enlace no pasa nada: un QR es una imagen, no una baliza. El m\xF3vil lo analiza en local y, antes de abrir la direcci\xF3n, nadie sabe nada.",
          "Incluso tras la visita el servidor ve una petici\xF3n normal: la direcci\xF3n de la p\xE1gina, el tipo de navegador, una regi\xF3n aproximada por IP. Es igual que escribir la direcci\xF3n a mano: el QR no a\xF1ade nada."
        ]
      },
      {
        heading: "Un c\xF3digo din\xE1mico sabe que hubo visita",
        paragraphs: [
          "Un c\xF3digo din\xE1mico apunta al dominio del servicio y la redirecci\xF3n pasa por un servidor. As\xED el servicio conoce la hora, el pa\xEDs por una cabecera y el tipo de dispositivo. Todo se agrega en estad\xEDsticas: cu\xE1ntos escaneos, desde d\xF3nde, en m\xF3vil u ordenador.",
          "Contar escaneos \xFAnicos requiere un identificador. Hay dos v\xEDas: poner una cookie o aplicar un hash a la IP con el d\xEDa. Qrix elige la segunda: sin cookies y con el hash cambiando a diario, as\xED la visita de ayer no se une a la de hoy."
        ]
      },
      {
        heading: "Qu\xE9 no se puede saber",
        paragraphs: [
          "El c\xF3digo no conoce nombre, tel\xE9fono ni ubicaci\xF3n exacta. No accede a los contactos ni lee el m\xF3vil: eso exige permisos que nadie concede al escanear.",
          "El pa\xEDs sale de la IP y puede fallar: una VPN muestra otro pa\xEDs y un operador m\xF3vil la ciudad de su nodo. \xABDesde d\xF3nde se escane\xF3\xBB es una pista, no un hecho.",
          "Y lo principal: el c\xF3digo no es un rastreador por s\xED mismo. El seguimiento aparece solo si un servicio recoge a prop\xF3sito m\xE1s de lo necesario."
        ]
      },
      {
        heading: "C\xF3mo elegir un servicio",
        paragraphs: [
          "Pregunta qu\xE9 se guarda: IPs crudas o un hash, si se ponen cookies, si hay cesi\xF3n a terceros y cu\xE1nto viven los registros. Un buen servicio lo responde en su documentaci\xF3n, no tras escribir a soporte.",
          "Si no necesitas estad\xEDsticas, un c\xF3digo est\xE1tico siempre es m\xE1s privado: no sale de la imagen. Si las necesitas, qu\xE9date con lo m\xEDnimo: d\xEDa, pa\xEDs, dispositivo."
        ]
      }
    ],
    faq: [
      {
        q: "\xBFPuede un QR rastrear a una persona?",
        a: "El c\xF3digo no contiene nada sobre la persona. Un c\xF3digo din\xE1mico revela una visita an\xF3nima, pero no identidad, tel\xE9fono ni lugar exacto."
      },
      {
        q: "\xBFQrix guarda direcciones IP?",
        a: "No. Los escaneos \xFAnicos se cuentan con un hash de direcci\xF3n, sal y d\xEDa: la IP no se almacena ni se puede reconstruir."
      },
      {
        q: "\xBFPara qu\xE9 se usan cookies al escanear?",
        a: "Normalmente para unir varias visitas de una misma persona. Qrix no pone ninguna: un hash diario basta para un contador."
      },
      {
        q: "\xBFQu\xE9 ve el due\xF1o del c\xF3digo?",
        a: "Escaneos por d\xEDa, pa\xEDses y tipos de dispositivo. Sin datos personales: no se puede aislar a una persona concreta."
      }
    ],
    cta: "Crear un c\xF3digo",
    ctaHref: "/"
  }
];
var es = { chrome: chrome5, pages: pages5 };

// src/landing/index.ts
var SITE = "https://qr-ix.com";
var LANGS = ["en", "ru", "fr", "de", "es"];
var BUNDLES = { en, ru, fr, de, es };
var PAGE_COUNT = en.pages.length;

// src/server/search.ts
var LANG_ORDER = ["en", "ru", "fr", "de", "es"];
var STOP_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "do",
  "does",
  "for",
  "from",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "that",
  "the",
  "this",
  "to",
  "was",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "will",
  "with",
  "you",
  "your",
  "\u0430",
  "\u0431\u0435\u0437",
  "\u0432",
  "\u0432\u043E",
  "\u0432\u044B",
  "\u0434\u043B\u044F",
  "\u0434\u043E",
  "\u0436\u0435",
  "\u0437\u0430",
  "\u0438",
  "\u0438\u0437",
  "\u0438\u043B\u0438",
  "\u043A",
  "\u043A\u0430\u043A",
  "\u043A\u043E",
  "\u043B\u0438",
  "\u043C\u043D\u0435",
  "\u043C\u044B",
  "\u043D\u0430",
  "\u043D\u0435",
  "\u043D\u0438",
  "\u043D\u043E",
  "\u043E",
  "\u043E\u0431",
  "\u043E\u0442",
  "\u043F\u043E",
  "\u0441",
  "\u0441\u043E",
  "\u0442\u0430\u043A",
  "\u0442\u043E",
  "\u0443",
  "\u0447\u0442\u043E",
  "\u044D\u0442\u043E",
  "\u044F"
]);
function normalizeSearchText(value) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ё/g, "\u0435").replace(/([a-zа-я0-9])[-‐‑–](?=[a-zа-я0-9])/gi, "$1").replace(/[^a-zа-я0-9]+/gi, " ").trim();
}
function tokens(value) {
  return normalizeSearchText(value).split(/\s+/).filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}
var cached = null;
function index() {
  if (cached) return cached;
  const docs = [];
  const add = (doc, parts) => {
    docs.push({
      ...doc,
      titleN: normalizeSearchText(doc.title),
      h1N: normalizeSearchText(parts.h1 ?? ""),
      descriptionN: normalizeSearchText(doc.description),
      ledeN: normalizeSearchText(parts.lede ?? ""),
      headingsN: normalizeSearchText(parts.headings ?? ""),
      bodyN: normalizeSearchText(parts.body ?? ""),
      urlN: normalizeSearchText(doc.url)
    });
  };
  add(
    {
      title: "Qrix \u2014 \u043A\u0440\u0430\u0441\u0438\u0432\u044B\u0435 QR-\u043A\u043E\u0434\u044B",
      url: `${SITE}/`,
      description: "Qrix \u2014 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u043A\u0440\u0430\u0441\u0438\u0432\u044B\u0445 QR-\u043A\u043E\u0434\u043E\u0432 \u0434\u043B\u044F \u043A\u0440\u0438\u043F\u0442\u043E\u0432\u0430\u043B\u044E\u0442\u044B, \u0441\u0441\u044B\u043B\u043E\u043A, \u0442\u0435\u043A\u0441\u0442\u0430 \u0438 Wi-Fi. \u0421\u0442\u0438\u043B\u0438, \u0433\u0440\u0430\u0434\u0438\u0435\u043D\u0442\u044B, \u043B\u043E\u0433\u043E\u0442\u0438\u043F, \u044D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 PNG \u0438 SVG.",
      language: "ru",
      kind: "home"
    },
    {
      h1: "Qrix \u2014 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 QR-\u043A\u043E\u0434\u043E\u0432",
      lede: "QR-\u043A\u043E\u0434\u044B \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435: \u0441\u0441\u044B\u043B\u043A\u0438, \u0442\u0435\u043A\u0441\u0442, Wi-Fi, e-mail, \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B, \u043A\u0440\u0438\u043F\u0442\u043E\u043F\u043B\u0430\u0442\u0435\u0436\u0438, \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u044B \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043A\u043E\u0434\u044B.",
      body: "QR code generator, Wi-Fi QR, crypto QR, PNG, SVG, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0435 QR-\u043A\u043E\u0434\u044B, \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0448\u0442\u0440\u0438\u0445\u043A\u043E\u0434\u043E\u0432."
    }
  );
  for (const lang of LANGS) {
    const bundle = BUNDLES[lang];
    const chrome6 = bundle.chrome;
    add(
      {
        title: `${chrome6.hubTitle} \u2014 Qrix`,
        url: `${SITE}/${lang}/`,
        description: chrome6.hubLede,
        language: lang,
        kind: "hub"
      },
      {
        h1: chrome6.hubTitle,
        lede: chrome6.hubLede,
        body: bundle.pages.map((page) => page.title).join(" ")
      }
    );
    bundle.pages.forEach((page) => {
      const body = [
        ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
        ...page.faq.flatMap((item) => [item.q, item.a])
      ].join(" ");
      add(
        {
          title: page.title,
          url: `${SITE}/${lang}/${page.slug}/`,
          description: page.description,
          language: lang,
          kind: "guide"
        },
        {
          h1: page.h1,
          lede: page.lede,
          headings: page.sections.map((section) => section.heading).join(" "),
          body: `${body} ${page.slug}`
        }
      );
    });
  }
  cached = docs;
  return docs;
}
function searchSite(query, limit = 8) {
  const phrase = normalizeSearchText(query);
  const words = tokens(query);
  if (!phrase || words.length === 0) return [];
  const max = Math.max(1, Math.min(20, Math.floor(limit) || 8));
  const scored = [];
  for (const doc of index()) {
    let score = 0;
    if (phrase.length >= 3) {
      if (doc.titleN.includes(phrase)) score += 14;
      if (doc.h1N.includes(phrase)) score += 10;
      if (doc.descriptionN.includes(phrase) || doc.ledeN.includes(phrase)) score += 6;
    }
    for (const token of words) {
      if (doc.titleN.includes(token)) score += 8;
      if (doc.h1N.includes(token)) score += 6;
      if (doc.descriptionN.includes(token)) score += 5;
      if (doc.ledeN.includes(token)) score += 4;
      if (doc.headingsN.includes(token)) score += 4;
      if (doc.urlN.includes(token)) score += 2;
      if (doc.bodyN.includes(token)) score += 1;
    }
    if (score > 0) scored.push({ doc, score });
  }
  scored.sort(
    (a, b) => b.score - a.score || LANG_ORDER.indexOf(a.doc.language) - LANG_ORDER.indexOf(b.doc.language) || a.doc.title.localeCompare(b.doc.title)
  );
  return scored.slice(0, max).map(({ doc }) => ({
    title: doc.title,
    url: doc.url,
    description: doc.description,
    language: doc.language,
    kind: doc.kind
  }));
}
function inline(value) {
  return value.replace(/[\r\n]+/g, " ").replace(/`/g, "\\`");
}
function renderSearchResults(query, hits) {
  const lines = [
    "# Search results",
    "",
    `Query: \`${inline(query)}\``,
    `Results: ${hits.length}`,
    ""
  ];
  if (hits.length === 0) {
    lines.push(
      "No pages matched this query. Try shorter or different keywords, or browse the guide hubs linked from the homepage.",
      ""
    );
  }
  for (const hit of hits) {
    lines.push(`## [${inline(hit.title)}](${hit.url})`, "", hit.description, "", `URL: ${hit.url}`, "");
  }
  lines.push(
    "---",
    "",
    "Search endpoint: https://qr-ix.com/.well-known/search?q={query}",
    ""
  );
  return lines.join("\n");
}
function renderEmptyQuery() {
  return [
    "# Search results",
    "",
    "No query was provided. Pass the search text in the `q` parameter:",
    "",
    "`GET https://qr-ix.com/.well-known/search?q=wifi+qr+code`",
    ""
  ].join("\n");
}
function asLang(value) {
  return LANGS.includes(value) ? value : null;
}

// src/landing/markdown.ts
var AGENT_INSTRUCTIONS = "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.";
var AGENT_DOCUMENTATION = "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";
function agentEndpoint(site) {
  return `${site}/.well-known/search?q={query}`;
}
function yamlString(value) {
  return JSON.stringify(value);
}
function frontMatter(args) {
  return [
    "---",
    `title: ${yamlString(args.title)}`,
    `description: ${yamlString(args.description)}`,
    `canonical: ${yamlString(args.canonical)}`,
    `language: ${yamlString(args.language)}`,
    "agent:",
    `  instructions: ${yamlString(AGENT_INSTRUCTIONS)}`,
    `  endpoint: ${yamlString(agentEndpoint(args.site))}`,
    '  method: "GET"',
    `  documentation: ${yamlString(AGENT_DOCUMENTATION)}`,
    "---",
    ""
  ].join("\n");
}
function guideLinks(site, lang, bundles, skip) {
  return bundles[lang].pages.map((page, index2) => ({ page, index: index2 })).filter(({ index: index2 }) => index2 !== skip).map(({ page }) => {
    return `- [${page.title}](${site}/${lang}/${page.slug}/) \u2014 ${page.lede}`;
  }).join("\n");
}
function renderPageMarkdown(args) {
  const { index: index2, lang, bundles, site } = args;
  const bundle = bundles[lang];
  const page = bundle.pages[index2];
  const chrome6 = bundle.chrome;
  const canonical = `${site}/${lang}/${page.slug}/`;
  const sections = page.sections.map((section) => {
    return `## ${section.heading}

${section.paragraphs.join("\n\n")}`;
  }).join("\n\n");
  const faq = page.faq.map((item) => `### ${item.q}

${item.a}`).join("\n\n");
  return [
    frontMatter({
      site,
      title: page.title,
      description: page.description,
      canonical,
      language: lang
    }),
    `# ${page.h1}`,
    "",
    page.lede,
    "",
    `> ${chrome6.demoTitle}: ${page.demo.label} \u2014 \`${page.demo.value}\``,
    "",
    sections,
    "",
    `## ${chrome6.faqTitle}`,
    "",
    faq,
    "",
    `[${page.cta}](${site}${page.ctaHref})`,
    "",
    `## ${chrome6.guidesTitle}`,
    "",
    guideLinks(site, lang, bundles, index2),
    ""
  ].join("\n");
}

// src/server/mcp.ts
var PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
var LATEST = "2025-11-25";
function textResult(text, isError = false) {
  return {
    content: [{ type: "text", text }],
    ...isError ? { isError: true } : {}
  };
}
var TOOLS = [
  {
    name: "search_qrix",
    title: "Search Qrix",
    description: "Search Qrix QR code guides across English, Russian, French, German and Spanish. Returns Markdown results with titles and URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Keywords or a natural-language question."
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 20,
          default: 8,
          description: "Maximum number of results."
        }
      },
      required: ["query"]
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
  },
  {
    name: "list_qrix_guides",
    title: "List Qrix guides",
    description: "List Qrix guides and their URLs. Optionally filter by language.",
    inputSchema: {
      type: "object",
      properties: {
        lang: {
          type: "string",
          enum: LANGS,
          description: "Guide language: en, ru, fr, de or es."
        }
      }
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
  },
  {
    name: "get_qrix_guide",
    title: "Read a Qrix guide",
    description: "Return the full Markdown text of a Qrix guide by language and URL slug.",
    inputSchema: {
      type: "object",
      properties: {
        lang: {
          type: "string",
          enum: LANGS,
          description: "Guide language: en, ru, fr, de or es."
        },
        slug: {
          type: "string",
          description: "Guide slug, for example wifi-qr or qr-kod-bitcoin."
        }
      },
      required: ["lang", "slug"]
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
  }
];
function str(value) {
  return typeof value === "string" ? value : "";
}
function listGuides(lang) {
  const lines = ["# Qrix guides", ""];
  for (const code of lang ? [lang] : LANGS) {
    const bundle = BUNDLES[code];
    lines.push(`## ${bundle.chrome.hubTitle} (${code})`, "");
    for (const page of bundle.pages) {
      lines.push(`- [${page.title}](${SITE}/${code}/${page.slug}/) \u2014 ${page.lede}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}
function callTool(name, args) {
  if (name === "search_qrix") {
    const query = str(args.query).trim();
    if (!query) return textResult("The `query` argument is required.", true);
    const limit = typeof args.limit === "number" ? args.limit : 8;
    const hits = searchSite(query, limit);
    return textResult(renderSearchResults(query, hits));
  }
  if (name === "list_qrix_guides") {
    const raw = str(args.lang).trim();
    const language = raw ? asLang(raw) : null;
    if (raw && !language) return textResult("Unsupported language. Use en, ru, fr, de or es.", true);
    return textResult(listGuides(language));
  }
  if (name === "get_qrix_guide") {
    const language = asLang(str(args.lang).trim());
    const slug = str(args.slug).trim();
    if (!language) return textResult("Unsupported language. Use en, ru, fr, de or es.", true);
    if (!slug) return textResult("The `slug` argument is required.", true);
    const index2 = BUNDLES[language].pages.findIndex((page) => page.slug === slug);
    if (index2 < 0) {
      return textResult(`Guide "${slug}" was not found in language "${language}". Use list_qrix_guides to see available guides.`, true);
    }
    return textResult(renderPageMarkdown({ index: index2, lang: language, bundles: BUNDLES, site: SITE }));
  }
  return null;
}
function rpcError(id, code, message, data) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: {
      code,
      message,
      ...data === void 0 ? {} : { data }
    }
  };
}
function rpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}
var MCP_SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "com.qr-ix/guides",
  version: "1.0.0",
  title: "Qrix QR Guides",
  description: "Search and read Qrix QR code guides in five languages.",
  remotes: [
    {
      type: "streamable-http",
      url: "https://qr-ix.com/mcp"
    }
  ]
};
var HTTP_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS"
};
function mcpHeaders() {
  return HTTP_HEADERS;
}
function handleMcp(payload) {
  if (Array.isArray(payload)) {
    return { status: 200, body: rpcError(null, -32600, "Batch requests are not supported") };
  }
  if (!payload || typeof payload !== "object") {
    return { status: 400, body: rpcError(null, -32600, "Invalid Request") };
  }
  const request = payload;
  if (request.jsonrpc !== "2.0" || typeof request.method !== "string") {
    return { status: 400, body: rpcError(null, -32600, "Invalid Request") };
  }
  const hasId = Object.prototype.hasOwnProperty.call(request, "id");
  const id = request.id;
  const method = request.method;
  const params = request.params && typeof request.params === "object" ? request.params : {};
  if (!hasId) {
    if (method === "notifications/initialized") return { status: 202, body: null };
    return { status: 202, body: null };
  }
  if (method === "initialize") {
    const requested = str(params.protocolVersion);
    const protocolVersion = PROTOCOL_VERSIONS.includes(requested) ? requested : LATEST;
    return {
      status: 200,
      body: rpcResult(id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: {
          name: "qrix-guides",
          title: "Qrix QR Guides",
          version: "1.0.0"
        },
        instructions: "Search and read Qrix QR code guides. Use search_qrix to find articles and get_qrix_guide to read one. Content is read-only and public."
      })
    };
  }
  if (method === "ping") {
    return { status: 200, body: rpcResult(id, {}) };
  }
  if (method === "tools/list") {
    return { status: 200, body: rpcResult(id, { tools: TOOLS }) };
  }
  if (method === "tools/call") {
    const name = str(params.name);
    const args = params.arguments && typeof params.arguments === "object" ? params.arguments : {};
    if (!name) {
      return { status: 200, body: rpcError(id, -32602, "Invalid params: name is required") };
    }
    const result = callTool(name, args);
    if (!result) {
      return { status: 200, body: rpcError(id, -32602, `Unknown tool: ${name}`) };
    }
    return { status: 200, body: rpcResult(id, result) };
  }
  return { status: 200, body: rpcError(id, -32601, `Method not found: ${method}`) };
}

// src/server/a2a.ts
import { randomUUID } from "node:crypto";
function str2(value) {
  return typeof value === "string" ? value : "";
}
function rpcError2(id, code, message, data) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code, message, ...data === void 0 ? {} : { data } }
  };
}
function rpcResult2(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}
function partsText(parts) {
  if (!Array.isArray(parts)) return "";
  return parts.map((part) => {
    if (!part || typeof part !== "object") return "";
    const obj = part;
    return str2(obj.text);
  }).filter(Boolean).join("\n").trim();
}
function handleA2A(payload) {
  if (Array.isArray(payload)) {
    return { status: 200, body: rpcError2(null, -32600, "Batch requests are not supported") };
  }
  if (!payload || typeof payload !== "object") {
    return { status: 400, body: rpcError2(null, -32600, "Invalid Request") };
  }
  const request = payload;
  if (request.jsonrpc !== "2.0" || typeof request.method !== "string") {
    return { status: 400, body: rpcError2(null, -32600, "Invalid Request") };
  }
  const hasId = Object.prototype.hasOwnProperty.call(request, "id");
  if (!hasId) return { status: 202, body: null };
  const id = request.id;
  const method = request.method;
  const params = request.params && typeof request.params === "object" ? request.params : {};
  if (method !== "SendMessage") {
    return {
      status: 200,
      body: rpcError2(id, -32601, `Method not found: ${method}`)
    };
  }
  const message = params.message;
  if (!message || typeof message !== "object") {
    return { status: 200, body: rpcError2(id, -32602, "Invalid params: message is required") };
  }
  const msg = message;
  const role = str2(msg.role);
  if (role !== "ROLE_USER") {
    return { status: 200, body: rpcError2(id, -32602, "message.role must be ROLE_USER") };
  }
  const question = partsText(msg.parts);
  if (!question) {
    return {
      status: 200,
      body: rpcError2(id, -32602, "message.parts must contain a text part")
    };
  }
  const contextId = str2(msg.contextId) || randomUUID();
  const hits = searchSite(question, 5);
  const reply = hits.length ? renderSearchResults(question, hits) : [
    "# Search results",
    "",
    "Qrix has no guide matching that question. Browse the guide hubs:",
    "",
    "- English: https://qr-ix.com/en/",
    "- Russian: https://qr-ix.com/ru/",
    ""
  ].join("\n");
  return {
    status: 200,
    body: rpcResult2(id, {
      message: {
        messageId: randomUUID(),
        contextId,
        role: "ROLE_AGENT",
        parts: [{ text: reply, mediaType: "text/markdown" }]
      }
    })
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
async function readJson(req, limit = 8192) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk;
    size += buf.length;
    if (size > limit) throw new ApiError(413, "too_large", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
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
function str3(value) {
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
    let path = url.pathname.replace(/\/+$/, "") || "/";
    if (path === "/.well-known/search") path = "/api/search";
    if (path === "/mcp") path = "/api/mcp";
    if (path === "/mcp/server-card") path = "/api/mcp-card";
    if (path === "/a2a") path = "/api/a2a";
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
        if (path === "/api/search" && (method === "GET" || method === "HEAD")) {
          const query = url.searchParams.get("q") ?? "";
          const rawLimit = Number(url.searchParams.get("limit") ?? "8");
          const limit2 = Number.isFinite(rawLimit) ? rawLimit : 8;
          const body = query.trim() ? renderSearchResults(query, searchSite(query, limit2)) : renderEmptyQuery();
          res.writeHead(200, {
            "Content-Type": "text/markdown; charset=utf-8",
            "Content-Length": Buffer.byteLength(body),
            "Cache-Control": "no-store",
            "Accept-Query": "q",
            "Access-Control-Allow-Origin": "*",
            "Vary": "Accept"
          });
          res.end(method === "HEAD" ? void 0 : body);
          return;
        }
        if (path === "/api/a2a") {
          if (method === "GET") {
            res.writeHead(405, {
              "Content-Type": "application/json; charset=utf-8",
              "Allow": "POST"
            });
            res.end(JSON.stringify({ error: "Use POST for A2A JSON-RPC requests" }));
            return;
          }
          if (method !== "POST") {
            res.writeHead(405, { "Allow": "POST" });
            res.end();
            return;
          }
          const payload = await readJson(req, 64 * 1024);
          const result = handleA2A(payload);
          if (result.body === null) {
            res.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8" });
            res.end();
            return;
          }
          const body = JSON.stringify(result.body);
          res.writeHead(result.status, {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Content-Length": Buffer.byteLength(body)
          });
          res.end(body);
          return;
        }
        if (path === "/api/mcp-card" && method === "GET") {
          const body = JSON.stringify(MCP_SERVER_CARD);
          res.writeHead(200, {
            "Content-Type": "application/mcp-server-card+json; charset=utf-8",
            "Content-Length": Buffer.byteLength(body),
            "Cache-Control": "public, max-age=3600",
            "Access-Control-Allow-Origin": "*"
          });
          res.end(body);
          return;
        }
        if (path === "/api/mcp") {
          if (method === "OPTIONS") {
            res.writeHead(204, mcpHeaders());
            res.end();
            return;
          }
          if (method === "GET") {
            const body2 = JSON.stringify({
              jsonrpc: "2.0",
              id: null,
              error: { code: -32e3, message: "Use POST for MCP requests" }
            });
            res.writeHead(405, {
              ...mcpHeaders(),
              "Allow": "POST",
              "Content-Length": Buffer.byteLength(body2)
            });
            res.end(body2);
            return;
          }
          if (method !== "POST") {
            res.writeHead(405, { ...mcpHeaders(), "Allow": "POST, GET, OPTIONS" });
            res.end();
            return;
          }
          const payload = await readJson(req, 64 * 1024);
          const result = handleMcp(payload);
          if (result.body === null) {
            res.writeHead(result.status, mcpHeaders());
            res.end();
            return;
          }
          const body = JSON.stringify(result.body);
          res.writeHead(result.status, {
            ...mcpHeaders(),
            "Content-Length": Buffer.byteLength(body)
          });
          res.end(body);
          return;
        }
        if (path === "/api/auth/register" && method === "POST") {
          requireJson(req);
          const rl = await store.rateLimit(`reg:${visitorId(ip, salt)}`, 10, 3600);
          if (!rl.ok) throw new ApiError(429, "reg_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A, \u043F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u0447\u0430\u0441");
          const body = await readJson(req);
          const email = validateEmail(str3(body.email) ?? "");
          const password = validatePassword(str3(body.password) ?? "");
          const result = await register(store, { email, password });
          res.setHeader("Set-Cookie", cookieFor(result.token, SESSION_DAYS * 86400, host));
          json(res, 201, { user: publicUser(result.user) });
          return;
        }
        if (path === "/api/auth/login" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          const email = normalizeEmail(str3(body.email) ?? "");
          const rl = await store.rateLimit(`login:${email}:${visitorId(ip, salt)}`, 10, 900);
          if (!rl.ok) throw new ApiError(429, "login_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A \u0432\u0445\u043E\u0434\u0430");
          const result = await login(store, { email, password: str3(body.password) ?? "" });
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
          await changePassword(store, user, str3(body.current) ?? "", str3(body.next) ?? "");
          json(res, 200, { ok: true });
          return;
        }
        if (path === "/api/auth/reset/request" && method === "POST") {
          requireJson(req);
          const body = await readJson(req);
          const email = (str3(body.email) ?? "").trim().toLowerCase();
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
          await confirmPasswordReset(store, str3(body.token) ?? "", str3(body.next) ?? "");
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
          const invoiceId = str3(payload.invoiceId);
          if (!invoiceId) throw new ApiError(400, "invoice_required", "\u041D\u0443\u0436\u0435\u043D invoiceId");
          if (payload.status !== "paid") {
            throw new ApiError(400, "status_invalid", "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E paid");
          }
          const result = await applyPayment(store, invoiceId, str3(payload.providerId));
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
          const value = str3(body.url);
          if (!value) throw new ApiError(400, "url_required", "\u041D\u0443\u0436\u043D\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043A\u043E\u0434\u0430");
          const createLimit = await store.rateLimit(`create:${user.id}`, CREATE_LIMIT, 3600);
          if (!createLimit.ok) {
            throw new ApiError(429, "create_limited", "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043D\u043E\u0432\u044B\u0445 \u043A\u043E\u0434\u043E\u0432 \u0437\u0430 \u0447\u0430\u0441");
          }
          const rawKind = str3(body.kind);
          const kind = rawKind && CODE_KINDS.includes(rawKind) ? rawKind : "link";
          const license = readLicense(req, env);
          const billing = await billingState(store, user);
          const result = await createCode(
            store,
            { url: value, kind, slug: str3(body.slug) },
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
  const tokens2 = await tokenRes.json();
  if (!tokens2.access_token) throw new ApiError(401, "google_token", "Google \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0432\u0445\u043E\u0434");
  const infoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokens2.access_token}` }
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
