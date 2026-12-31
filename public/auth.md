# auth.md — Qrix

You are an agent that may need to use Qrix on behalf of a person. Qrix is a
QR code generator with an optional account for dynamic QR codes. This file
describes the real registration and credential options.

## Agent registration

Qrix does not implement Auth.md agentic registration today. There is no
`identity_endpoint`, no `claim_endpoint`, no `identity_assertion` (ID-JAG),
no `service_auth` or `anonymous` registration flow, and no `/oauth2/token`
`access_token` exchange. Do not attempt to register an agent through Auth.md
protocol endpoints.

What does exist is ordinary account registration with an e-mail address and
a password. An agent may use it only with the person's knowledge and
credentials; it creates a normal user account and a session cookie, not an
OAuth token.

### Registration endpoint

`POST https://qr-ix.com/api/auth/register`

Request body (`Content-Type: application/json`):

```json
{
  "email": "person@example.com",
  "password": "at least 8 characters"
}
```

The endpoint returns `201` with the public user and sets the session cookie.
E-mail must be a valid address, and the password must be 8–200 characters.
Registration is limited to 10 attempts per hour from one address.

## Sign-in

- `POST https://qr-ix.com/api/auth/login` with the same `email` and
  `password` fields starts a session and returns `200`.
- `POST https://qr-ix.com/api/auth/logout` ends the current session.
- `GET https://qr-ix.com/api/auth/me` returns the signed-in user.
- Google and GitHub sign-in are browser redirects for people
  (`GET /api/auth/google`, `GET /api/auth/github`). They are not a
  machine-to-machine authorization flow.

## Credentials

- A successful register or login sets the `qrix_session` cookie:
  `HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS, valid for 30 days.
- Send this cookie with every authenticated request. There is no bearer
  token endpoint. `GET https://qr-ix.com/api/codes` without the cookie
  returns `401`.
- Login is limited to 10 attempts per 15 minutes for the same e-mail and
  address. Mutating requests require `Content-Type: application/json`.
- API responses are JSON; an error has an `error` code and a `message`.

## Supported methods

- E-mail and password registration: supported (ordinary account, not
  Auth.md agentic registration).
- Google/GitHub browser sign-in: supported for people in a browser.
- OAuth 2.0 authorization server, OIDC identity assertions, `service_auth`,
  `anonymous` registration and device authorization for agents: not
  provided.

See https://qr-ix.com/api.md for the complete endpoint reference.
