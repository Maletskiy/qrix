# auth.md — Qrix

Qrix is a QR code generator with an optional account for dynamic QR codes.
This file tells agents what account flow actually exists.

## Audience

The account API is for a person using the Qrix website and for an agent
acting with that person's credentials. It is not a public OAuth resource
server and does not issue OAuth access tokens.

## Registration and sign-in

The API uses e-mail and password. Requests are JSON
(`Content-Type: application/json`).

- `POST https://qr-ix.com/api/auth/register` with
  `{"email": "person@example.com", "password": "at least 8 characters"}`
  creates an account and returns `201` with the public user.
- `POST https://qr-ix.com/api/auth/login` with the same fields starts a
  session and returns `200` with the public user.
- `POST https://qr-ix.com/api/auth/logout` ends the current session.
- `GET https://qr-ix.com/api/auth/me` returns the signed-in user.
- Google and GitHub sign-in are browser redirects for people
  (`GET /api/auth/google`, `GET /api/auth/github`). They are not a
  machine-to-machine authorization flow.

## Credentials and use

- A successful register or login sets the `qrix_session` cookie:
  `HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS, valid for 30 days.
- Send the cookie with every authenticated request. There is no bearer token
  endpoint. `GET /api/codes` without the cookie returns `401`.
- Registration is limited to 10 attempts per hour from one address and login
  to 10 attempts per 15 minutes for the same e-mail and address.
- The API accepts mutations only with `Content-Type: application/json`.
  Responses are JSON; an error has an `error` code and a `message`.

## Supported methods

- Password registration and login: supported.
- Google/GitHub browser sign-in: supported for people in a browser.
- OAuth 2.0 authorization server, OIDC identity assertions and device
  authorization for agents: not provided.

See https://qr-ix.com/api.md for the endpoint reference.
