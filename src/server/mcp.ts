/**
 * Небольшой read-only MCP-сервер над гайдами Qrix.
 *
 * Транспорт — Streamable HTTP без сессий: каждый POST содержит JSON-RPC
 * запрос, сервер отвечает JSON. Поддерживается классическое рукопожатие
 * `initialize` (MCP 2025-11-25 и более ранние ревизии); инструменты только
 * читают публичный контент сайта.
 */
import { BUNDLES, LANGS, SITE } from "../landing";
import { renderPageMarkdown } from "../landing/markdown";
import type { Lang } from "../landing/types";
import { asLang, renderSearchResults, searchSite } from "./search";

const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const LATEST = "2025-11-25";

type JsonObject = Record<string, unknown>;

type RpcRequest = {
  jsonrpc?: unknown;
  id?: unknown;
  method?: unknown;
  params?: unknown;
};

type ToolResult = {
  content: Array<{ type: "text"; text: string }>;
  isError?: boolean;
};

function textResult(text: string, isError = false): ToolResult {
  return {
    content: [{ type: "text", text }],
    ...(isError ? { isError: true } : {}),
  };
}

const TOOLS = [
  {
    name: "search_qrix",
    title: "Search Qrix",
    description:
      "Search Qrix QR code guides across English, Russian, French, German and Spanish. Returns Markdown results with titles and URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Keywords or a natural-language question.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 20,
          default: 8,
          description: "Maximum number of results.",
        },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
  {
    name: "list_qrix_guides",
    title: "List Qrix guides",
    description:
      "List Qrix guides and their URLs. Optionally filter by language.",
    inputSchema: {
      type: "object",
      properties: {
        lang: {
          type: "string",
          enum: LANGS,
          description: "Guide language: en, ru, fr, de or es.",
        },
      },
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
  {
    name: "get_qrix_guide",
    title: "Read a Qrix guide",
    description:
      "Return the full Markdown text of a Qrix guide by language and URL slug.",
    inputSchema: {
      type: "object",
      properties: {
        lang: {
          type: "string",
          enum: LANGS,
          description: "Guide language: en, ru, fr, de or es.",
        },
        slug: {
          type: "string",
          description: "Guide slug, for example wifi-qr or qr-kod-bitcoin.",
        },
      },
      required: ["lang", "slug"],
    },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
];

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function listGuides(lang: Lang | null): string {
  const lines = ["# Qrix guides", ""];
  for (const code of lang ? [lang] : LANGS) {
    const bundle = BUNDLES[code];
    lines.push(`## ${bundle.chrome.hubTitle} (${code})`, "");
    for (const page of bundle.pages) {
      lines.push(`- [${page.title}](${SITE}/${code}/${page.slug}/) — ${page.lede}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function callTool(name: string, args: JsonObject): ToolResult | null {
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
    const index = BUNDLES[language].pages.findIndex((page) => page.slug === slug);
    if (index < 0) {
      return textResult(`Guide "${slug}" was not found in language "${language}". Use list_qrix_guides to see available guides.`, true);
    }
    return textResult(renderPageMarkdown({ index, lang: language, bundles: BUNDLES, site: SITE }));
  }

  return null;
}

function rpcError(id: unknown, code: number, message: string, data?: unknown): JsonObject {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: {
      code,
      message,
      ...(data === undefined ? {} : { data }),
    },
  };
}

function rpcResult(id: unknown, result: unknown): JsonObject {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

export type McpHttpResult = {
  status: number;
  body: JsonObject | null;
};

/** Карточка сервера (SEP-2127), которую отдаёт `/mcp/server-card`. */
export const MCP_SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "com.qr-ix/guides",
  version: "1.0.0",
  title: "Qrix QR Guides",
  description: "Search and read Qrix QR code guides in five languages.",
  remotes: [
    {
      type: "streamable-http",
      url: "https://qr-ix.com/mcp",
    },
  ],
};

const HTTP_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};

export function mcpHeaders(): Record<string, string> {
  return HTTP_HEADERS;
}

/** Обрабатывает одно JSON-RPC сообщение MCP. */
export function handleMcp(payload: unknown): McpHttpResult {
  if (Array.isArray(payload)) {
    // JSON-RPC batch в MCP не требуется; отвечаем понятной ошибкой.
    return { status: 200, body: rpcError(null, -32600, "Batch requests are not supported") };
  }

  if (!payload || typeof payload !== "object") {
    return { status: 400, body: rpcError(null, -32600, "Invalid Request") };
  }

  const request = payload as RpcRequest;
  if (request.jsonrpc !== "2.0" || typeof request.method !== "string") {
    return { status: 400, body: rpcError(null, -32600, "Invalid Request") };
  }

  const hasId = Object.prototype.hasOwnProperty.call(request, "id");
  const id = request.id;
  const method = request.method;
  const params =
    request.params && typeof request.params === "object"
      ? (request.params as JsonObject)
      : {};

  // Уведомления не получают JSON-RPC ответа.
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
          version: "1.0.0",
        },
        instructions:
          "Search and read Qrix QR code guides. Use search_qrix to find articles and get_qrix_guide to read one. Content is read-only and public.",
      }),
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
    const args =
      params.arguments && typeof params.arguments === "object"
        ? (params.arguments as JsonObject)
        : {};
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
