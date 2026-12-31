/**
 * WebMCP: инструменты сайта для AI-агентов, работающих в браузере.
 *
 * Регистрируемся только если браузер уже предоставляет WebMCP API —
 * window.toolManager (новый вариант) или document.modelContext (текущие
 * сборки Chrome). В обычном браузере функция ничего не делает.
 */

type JsonSchema = Record<string, unknown>;
type ToolArgs = Record<string, unknown>;
type Execute = (input: ToolArgs) => Promise<unknown> | unknown;
type RegisterTool = (tool: unknown) => Promise<unknown> | unknown;

type WebMcpTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: JsonSchema;
  outputSchema: JsonSchema;
  annotations: Record<string, unknown>;
  execute: Execute;
};

declare global {
  interface Window {
    toolManager?: { registerTool?: RegisterTool };
  }
  interface Document {
    modelContext?: { registerTool?: RegisterTool };
  }
  interface Navigator {
    modelContext?: { registerTool?: RegisterTool };
  }
}

function attempt(register: RegisterTool, tool: unknown): boolean {
  try {
    const result = register(tool);
    if (result && typeof (result as Promise<unknown>).catch === "function") {
      void (result as Promise<unknown>).catch(() => undefined);
    }
    return true;
  } catch {
    return false;
  }
}

function registerTool(tool: WebMcpTool): boolean {
  const manager = typeof window === "undefined" ? undefined : window.toolManager;
  if (manager?.registerTool) {
    const registered = attempt(manager.registerTool.bind(manager), {
      name: tool.name,
      naturalLanguageProperties: {
        title: tool.title,
        description: tool.description,
        inputSchema: tool.inputSchema,
        outputSchema: tool.outputSchema,
        annotations: tool.annotations,
      },
      execute: tool.execute,
    });
    if (registered) return true;
  }

  const documentContext =
    typeof document === "undefined" ? undefined : document.modelContext;
  if (documentContext?.registerTool) {
    const registered = attempt(documentContext.registerTool.bind(documentContext), {
      name: tool.name,
      title: tool.title,
      description: tool.description,
      inputSchema: tool.inputSchema,
      annotations: tool.annotations,
      execute: tool.execute,
    });
    if (registered) return true;
  }

  const navigatorContext =
    typeof navigator === "undefined" ? undefined : navigator.modelContext;
  if (navigatorContext?.registerTool) {
    return attempt(navigatorContext.registerTool.bind(navigatorContext), {
      name: tool.name,
      title: tool.title,
      description: tool.description,
      inputSchema: tool.inputSchema,
      annotations: tool.annotations,
      execute: tool.execute,
    });
  }

  return false;
}

const searchTool: WebMcpTool = {
  name: "search_qrix_guides",
  title: "Search Qrix guides",
  description:
    "Search Qrix QR code guides across five languages and return Markdown results with titles and URLs.",
  inputSchema: {
    type: "object",
    properties: {
      query: { type: "string", description: "Keywords or a natural-language question." },
      limit: {
        type: "integer",
        minimum: 1,
        maximum: 10,
        default: 5,
        description: "Maximum number of results.",
      },
    },
    required: ["query"],
  },
  outputSchema: {
    type: "object",
    properties: { markdown: { type: "string" } },
    required: ["markdown"],
  },
  annotations: { readOnlyHint: true },
  execute: async (input) => {
    const query = typeof input.query === "string" ? input.query.trim() : "";
    if (!query) return { markdown: "# Search results\n\nA query is required." };
    const limit = typeof input.limit === "number" ? input.limit : 5;
    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(query)}&limit=${encodeURIComponent(String(limit))}`,
        { headers: { Accept: "text/markdown" } }
      );
      return { markdown: await response.text() };
    } catch {
      return { markdown: "# Search results\n\nSearch is temporarily unavailable." };
    }
  },
};

const openGeneratorTool: WebMcpTool = {
  name: "open_qr_generator",
  title: "Open the Qrix QR generator",
  description:
    "Open the Qrix QR code generator for one content type: link, wifi, crypto, text, email or contact.",
  inputSchema: {
    type: "object",
    properties: {
      type: {
        type: "string",
        enum: ["link", "wifi", "crypto", "text", "email", "contact"],
        description: "Optional content type to preselect in the generator.",
      },
    },
  },
  outputSchema: {
    type: "object",
    properties: { url: { type: "string" } },
    required: ["url"],
  },
  annotations: { readOnlyHint: false },
  execute: async (input) => {
    const type = typeof input.type === "string" ? input.type : "";
    const allowed = ["link", "wifi", "crypto", "text", "email", "contact"];
    const url = allowed.includes(type) ? `/?type=${type}` : "/";
    if (typeof window !== "undefined") window.location.assign(url);
    return { url: typeof window === "undefined" ? url : new URL(url, window.location.origin).href };
  },
};

/** Вызывать один раз при старте приложения. */
export function initWebMcp(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  registerTool(searchTool);
  registerTool(openGeneratorTool);
}
