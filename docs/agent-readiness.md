# Готовность к AI-агентам

Проверка: <https://isitagentready.com/qr-ix.com>. После изменений сканер
показывает **Level 5 — Agent-Native**.

## Что опубликовано

| Механизм | Адрес | Файл/код |
| --- | --- | --- |
| Markdown for Agents | любой адрес страницы с `Accept: text/markdown` | `middleware.ts`, `src/landing/markdown.ts` |
| Markdown-файлы | `/md/index.md`, `/md/<lang>.md`, `/md/<lang>/<slug>.md` | `scripts/build-pages.ts` |
| Поиск для агентов | `/.well-known/search?q=...` | `src/server/search.ts`, `api/search.js` |
| API Catalog | `/.well-known/api-catalog` | `public/.well-known/api-catalog` |
| AI Catalog (ARD) | `/.well-known/ai-catalog.json` | `public/.well-known/ai-catalog.json` |
| MCP Server Card | `/mcp/server-card` | `api/mcp-card.js` |
| MCP-сервер | `/mcp` (JSON-RPC, Streamable HTTP) | `src/server/mcp.ts`, `api/mcp.js` |
| A2A Agent Card | `/.well-known/agent-card.json` | `public/.well-known/agent-card.json` |
| A2A-агент | `/a2a` (JSON-RPC `SendMessage`) | `src/server/a2a.ts`, `api/a2a.js` |
| Agent Skills | `/.well-known/agent-skills/index.json` | `public/.well-known/agent-skills/qrix-qr-guides/SKILL.md` |
| WebMCP | инструменты `search_qrix_guides` и `open_qr_generator` | `src/lib/webmcp.ts` |
| Auth.md | `/auth.md` | `public/auth.md` |
| Personal Agent Protocol | `/.well-known/poppy.json` | `public/.well-known/poppy.json` |
| Короткое описание сайта | `/llms.txt` | `public/llms.txt` |
| Content Signals и Agentmap | `/robots.txt` | `scripts/build-pages.ts` |
| Link-заголовки | `/` | `vercel.json` |

Digest в `/.well-known/agent-skills/index.json` считается при сборке по
реальному файлу `SKILL.md`.

## Что ещё не сделано

### DNS for AI Discovery (DNS-AID)

Нужны записи в DNS домена `qr-ix.com` (сейчас домен на Vercel DNS). Сканер
проверяет `_mcp._agents`, `_a2a._agents` и `_index._agents` через DoH.

На текущем провайдере это сделать нельзя — проверено 1 января 2027 через
Vercel API:

- `POST /v2/domains/qr-ix.com/records` с `type: "SVCB"` отклоняется:
  допустимы только `A, AAAA, ALIAS, CAA, CNAME, HTTPS, MX, SRV, TXT, NS`.
- `HTTPS`-запись принимается только со стандартными SvcParamKeys; параметр
  `proto` Vercel отклоняет с ошибкой `invalid_svc_param`. Без `proto` и
  `path` DNS-AID-запись не несёт смысла.

Значит, для DNS-AID нужен DNS-провайдер с поддержкой `SVCB` или
произвольных SvcParamKeys. Вариант записей для такого провайдера (после
переноса зоны или делегирования `_agents.qr-ix.com`):

| Имя | Тип | priority | target | params |
| --- | --- | --- | --- | --- |
| `_mcp._agents` | HTTPS | 1 | `qr-ix.com.` | `alpn=h2,h3 proto=mcp path=/mcp` |
| `_a2a._agents` | HTTPS | 1 | `qr-ix.com.` | `alpn=h2,h3 proto=a2a path=/a2a` |
| `_index._agents` | HTTPS | 1 | `qr-ix.com.` | `alpn=h2,h3 well-known=ai-catalog.json` |

После переноса записи нужно проверить повторным сканированием.

### OAuth 2.0 / OIDC

У Qrix есть вход по паролю и через Google/GitHub для людей, но нет
собственного OAuth-сервера и выдачи bearer-токенов для API. Поэтому
`/.well-known/oauth-authorization-server`, `/.well-known/openid-configuration`
и `/.well-known/oauth-protected-resource` сознательно не публикуются: это
были бы метаданные несуществующего авторизационного сервера. `auth.md`
описывает реально доступный вход (почта и пароль, cookie-сессия) и прямо
говорит, что agentic registration и OAuth для агентов не поддерживаются.

## Как перепроверить

```bash
# HTML остаётся HTML
curl -sI https://qr-ix.com/

# Markdown по тому же адресу
curl -s -H 'Accept: text/markdown' https://qr-ix.com/en/wifi-qr/ | head

# Поиск
curl -s 'https://qr-ix.com/.well-known/search?q=wifi+qr+code' | head

# MCP
curl -s -X POST https://qr-ix.com/mcp \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'

# A2A
curl -s -X POST https://qr-ix.com/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"SendMessage","params":{"message":{"messageId":"m1","role":"ROLE_USER","parts":[{"text":"wifi qr"}]}}}'
```
