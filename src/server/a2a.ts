/**
 * Минимальный A2A-агент (Agent2Agent, протокол 1.0, JSON-RPC binding).
 *
 * Поддерживает SendMessage: принимает текст вопроса, ищет по тем же гайдам,
 * что и / .well-known/search, и возвращает ответ одним сообщением агента.
 * Задач, стриминга и push-уведомлений нет — об этом честно сказано в
 * Agent Card (streaming: false, pushNotifications: false).
 */
import { randomUUID } from "node:crypto";
import { renderSearchResults, searchSite } from "./search";

type JsonObject = Record<string, unknown>;

type RpcRequest = {
  jsonrpc?: unknown;
  id?: unknown;
  method?: unknown;
  params?: unknown;
};

export type A2AHttpResult = {
  status: number;
  body: JsonObject | null;
};

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function rpcError(id: unknown, code: number, message: string, data?: unknown): JsonObject {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code, message, ...(data === undefined ? {} : { data }) },
  };
}

function rpcResult(id: unknown, result: unknown): JsonObject {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function partsText(parts: unknown): string {
  if (!Array.isArray(parts)) return "";
  return parts
    .map((part) => {
      if (!part || typeof part !== "object") return "";
      const obj = part as JsonObject;
      return str(obj.text);
    })
    .filter(Boolean)
    .join("\n")
    .trim();
}

/** Обрабатывает одно JSON-RPC сообщение A2A. */
export function handleA2A(payload: unknown): A2AHttpResult {
  if (Array.isArray(payload)) {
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
  if (!hasId) return { status: 202, body: null };

  const id = request.id;
  const method = request.method;
  const params =
    request.params && typeof request.params === "object"
      ? (request.params as JsonObject)
      : {};

  if (method !== "SendMessage") {
    return {
      status: 200,
      body: rpcError(id, -32601, `Method not found: ${method}`),
    };
  }

  const message = params.message;
  if (!message || typeof message !== "object") {
    return { status: 200, body: rpcError(id, -32602, "Invalid params: message is required") };
  }
  const msg = message as JsonObject;

  const role = str(msg.role);
  if (role !== "ROLE_USER") {
    return { status: 200, body: rpcError(id, -32602, "message.role must be ROLE_USER") };
  }

  const question = partsText(msg.parts);
  if (!question) {
    return {
      status: 200,
      body: rpcError(id, -32602, "message.parts must contain a text part"),
    };
  }

  const contextId = str(msg.contextId) || randomUUID();
  const hits = searchSite(question, 5);
  const reply = hits.length
    ? renderSearchResults(question, hits)
    : [
        "# Search results",
        "",
        "Qrix has no guide matching that question. Browse the guide hubs:",
        "",
        "- English: https://qr-ix.com/en/",
        "- Russian: https://qr-ix.com/ru/",
        "",
      ].join("\n");

  return {
    status: 200,
    body: rpcResult(id, {
      message: {
        messageId: randomUUID(),
        contextId,
        role: "ROLE_AGENT",
        parts: [{ text: reply, mediaType: "text/markdown" }],
      },
    }),
  };
}
