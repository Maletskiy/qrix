/**
 * Markdown for Agents: тот же адрес страницы отдаёт Markdown, если клиент
 * попросил его через `Accept: text/markdown`. HTML остаётся поведением по
 * умолчанию для браузеров. Заголовок `Vary: Accept` добавляется в
 * `vercel.json`, чтобы кэши не смешивали два представления.
 */
import { next, rewrite } from "@vercel/functions";

const MARKDOWN_ACCEPT = /(?:^|,)\s*text\/markdown\b/i;
const LANG = /^(?:en|ru|fr|de|es)$/;

export default function middleware(request: Request): Response {
  if (request.method !== "GET" && request.method !== "HEAD") return next();

  const accept = request.headers.get("accept") ?? "";
  if (!MARKDOWN_ACCEPT.test(accept)) return next();

  const url = new URL(request.url);
  const parts = url.pathname.split("/").filter(Boolean);

  // / → /md/index.md; /ru/ → /md/ru.md; /ru/wifi-qr/ → /md/ru/wifi-qr.md
  if (parts.length === 0) {
    return rewrite(new URL("/md/index.md", request.url));
  }
  if (parts.length === 1 && LANG.test(parts[0])) {
    return rewrite(new URL(`/md/${parts[0]}.md`, request.url));
  }
  if (parts.length === 2 && LANG.test(parts[0]) && /^[a-z0-9-]+$/i.test(parts[1])) {
    return rewrite(new URL(`/md/${parts[0]}/${parts[1]}.md`, request.url));
  }

  return next();
}

export const config = {
  matcher: [
    "/",
    "/en",
    "/en/",
    "/en/:path*",
    "/ru",
    "/ru/",
    "/ru/:path*",
    "/fr",
    "/fr/",
    "/fr/:path*",
    "/de",
    "/de/",
    "/de/:path*",
    "/es",
    "/es/",
    "/es/:path*",
  ],
};
