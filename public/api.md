# Qrix API

Qrix is a QR code generator. The browser generator is local; the HTTP API
serves the public site search, the account system and dynamic QR codes.

Base URL: `https://qr-ix.com`

The API returns JSON unless noted. It sends `X-Robots-Tag: noindex`. Errors
look like `{"error": "code", "message": "human readable text"}`. Mutating
requests require `Content-Type: application/json`.

## Public endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health and the connected storage kind |
| `GET` | `/.well-known/search?q=...` | Site search for agents; returns `text/markdown` |
| `POST` | `/mcp` | Read-only MCP server (search and read Qrix guides) |

`/api/search` is an alias of `/.well-known/search` on the deployment. The
search endpoint also accepts `limit` (1–20, default 8) and returns a
`# Search results` Markdown document.

## Accounts

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account with `email` and `password` |
| `POST` | `/api/auth/login` | Start a session |
| `POST` | `/api/auth/logout` | End the current session |
| `GET` | `/api/auth/me` | Current user |
| `GET` | `/api/auth/google` | Browser redirect to Google sign-in (when configured) |
| `GET` | `/api/auth/github` | Browser redirect to GitHub sign-in (when configured) |

Register and login set an `HttpOnly`, `SameSite=Lax` session cookie named
`qrix_session`, valid for 30 days (and `Secure` on HTTPS). There is no bearer
token flow. Send the cookie with authenticated requests. The password must be
8–200 characters and the e-mail must be a normal address.

## Dynamic QR codes

All endpoints below require the session cookie.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/codes` | List the user's dynamic codes |
| `POST` | `/api/codes` | Create a code from `url` and `kind` (`link`, `text`, `contact`, `email`, `wifi` or `crypto`) |
| `GET` | `/api/codes/{slug}` | Read one owned code |
| `PATCH` | `/api/codes/{slug}` | Change `url` or set `paused` |
| `DELETE` | `/api/codes/{slug}` | Delete a code |
| `GET` | `/api/codes/{slug}/stats` | Scan statistics by day, country and device class |
| `GET` | `/d/{slug}` | Scan endpoint: `302` to the current destination, or a public payload page |

The scan endpoint is `noindex` and counts visits without storing the raw IP
address. A paused code returns `410`. Limits: 20 new codes per hour per user
and 120 API requests per minute per address; a free account has a limited
number of live codes.

## Billing

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/billing/me` | Current plan, limits and invoices |
| `GET` | `/api/billing/invoices` | Invoices of the signed-in user |
| `POST` | `/api/billing/invoice` | Create an invoice for a paid plan |

Payment webhooks are signed and are not a public client endpoint.

## Agent discovery

- API catalog: https://qr-ix.com/.well-known/api-catalog
- AI catalog: https://qr-ix.com/.well-known/ai-catalog.json
- MCP server card: https://qr-ix.com/mcp/server-card
- Site search: https://qr-ix.com/.well-known/search?q={query}
