# Qrix

[![CI](https://github.com/Maletskiy/qrix/actions/workflows/ci.yml/badge.svg)](https://github.com/Maletskiy/qrix/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-d1fe17.svg)](LICENSE)

A QR code generator for crypto payments, links, text, Wi-Fi and contact cards — with a design system that does not destroy scannability.

**“There is no square. There is code.”** — the QR code is formally a matrix of modules, even though we see a grid of squares. The name is a nod to that.

The QR generator runs **in the browser**: addresses, passwords and amounts never leave the device. Two counters measure visits and actions; neither sees the QR contents (see [Analytics](#analytics)).

> Live demo → **[qr-ix.com](https://qr-ix.com)**

![Qrix](public/og.png)

---

## Why another QR generator

Existing services treat crypto as an afterthought: three coins, and the address plus amount are always squeezed into the same `address?amount=` shape. But payment request standards differ per chain — ignore them and the wallet either drops the amount or refuses to read the code at all.

Qrix builds payloads to spec:

| Network | Standard | What ends up in the code |
|---|---|---|
| Bitcoin, Litecoin, Dogecoin | BIP-21 | `bitcoin:<address>?amount=&label=&message=` |
| Ethereum | ERC-681 | `ethereum:<address>@1?value=<wei>` |
| Solana | Solana Pay | `solana:<address>?amount=&label=&message=` |
| TON | TON | `ton://transfer/<address>?amount=<nanotons>&text=` |
| USDT, USDC and other tokens | — | address only: the wallet resolves network and contract itself |

Amounts are converted to the smallest unit exactly, via `BigInt` — `0.015 BTC` never becomes `0.01499999` because of floating point.

## Features

**Content types**
- **15 coins and networks** with live address format validation (Bitcoin, Lightning, Ethereum, USDT TRC-20/ERC-20, Solana, TON, XRP, Dogecoin, Litecoin, BCH, ADA, Monero…)
- **Links**, **plain text** with Cyrillic and emoji
- **Wi-Fi** with standards-compliant escaping (SSID, password, WPA/WEP/open, hidden network)
- **E-mail** (recipient, subject, body) and **contact cards** (MECARD: name, phone, e-mail, company)
- **Phone input that behaves**: digits and a leading `+` only; Russian numbers are normalised to `+7 999 888 77 66`, while an explicit country code is respected — `+1 202 555 0147` stays itself. The QR gets the number without spaces.

**Styling**
- 6 module shapes (rounded, square, dots, heart, diamond, star), 4 marker frames, 6 marker cores — all with icons and tooltips
- Solid fill or gradient in 5 directions (vertical, horizontal, two diagonals, radial)
- 8 ready-made gradient presets, square swatches
- Logo in the centre — modules **under the logo are cut out**, not covered, so a clean quiet gap stays around it. Change size, padding or radius and the cut-out area is recalculated, with the module pattern rebuilt around it. An SVG logo is inlined as real vector paths, so it survives the exported file being opened in Figma or Illustrator
- Optional caption under the code (text, font, colour) — placed outside the symbol's quiet zone, so per the standard it does not affect scanning. With the bundled font the caption is **converted to outlines**, so it stays a vector in Figma or Illustrator instead of turning into a substituted font

**Colour**
- Custom colour picker instead of the unstyled native browser dialog: saturation field, hue slider, 24 ready colours, and a HEX input. Closes on outside click and on `Escape`

**Export**
- PNG at exactly the resolution you pick, SVG, and copy-to-clipboard for both — plus copying the raw payload
- In SVG the whole code is **a single vector**: modules, marker frames and cores are merged into one `<path>` with `fill-rule="nonzero"`, where inner contours run counter-clockwise to punch the holes. In Figma or Illustrator it is one object, not a hundred layers

**Usability**
- Live address validation, contrast warnings, oversized-logo and margin warnings, decorative-shape warnings, and a panel showing exactly what is encoded
- Shareable pre-filled links (state lives in the URL, see below)
- 5 languages: English, Russian, French, German, Spanish — switchable in the header, remembered in `localStorage`, or forced with `?lang=xx`
- Mobile-first layout: the QR preview sits between the content block and the style settings, collapsible sections, a bottom bar with actions and a mini preview that scrolls you back to the code, and a swipe-to-dismiss coin picker

## Quick start

Requires **Node.js 18+**.

```bash
git clone https://github.com/Maletskiy/qrix.git
cd qrix
npm install
npm run dev        # dev server on http://localhost:5173
```

Other commands:

```bash
npm run build      # production build into dist/
npm run preview    # serve the build locally
npm run verify     # readability test: render + decode every style
```

## Install with an AI agent

Qrix is small, self-contained and has no backend, which makes it a good thing to clone and run through a coding agent. Paste one of these into Claude Code, Cursor, Codex, Windsurf or any agent with shell access.

**Just run it**

```text
Clone https://github.com/Maletskiy/qrix into a new folder, run npm install,
then start the dev server with `npm run dev` and tell me the local URL.
Do not change any source files.
```

**Run it and verify the build**

```text
Clone https://github.com/Maletskiy/qrix, install dependencies, run
`npm run verify` to check QR readability, then `npm run build`.
Report any failing checks and the bundle size.
```

**Deploy it to my Vercel account**

```text
Clone https://github.com/Maletskiy/qrix, install dependencies, and deploy it
to Vercel as a production build. It is a static Vite app, so no server is
needed. Give me the production URL and keep .vercel and any tokens out of git.
```

**Make it yours**

```text
Clone https://github.com/Maletskiy/qrix. Replace the branding: the wordmark
in the header, the logo at public/qrix-logo.svg, and the og:image at
public/og.png. Keep the QR rendering logic in src/lib/render.ts untouched,
then run `npm run verify` to make sure the codes still decode.
```

> Tip: ask the agent to run `npm run verify` after any change to styling or rendering. It renders real codes and decodes them with `jsqr`, which catches the “looks nice, scans badly” class of bug.

## Search landing pages

Beyond the generator, the build emits static guides for long-tail search: four topics across five languages, 20 URLs of the form `https://qr-ix.com/<lang>/<slug>/`.

| Topic | Covers | Button leads to |
|---|---|---|
| Wi-Fi | the `WIFI:` format, escaping separators, guest networks | `/?type=wifi` |
| Logo | cutting modules out instead of overlaying, error correction, size | `/` |
| Bitcoin | BIP-21, amount precision, other chains | `/?type=crypto&coin=btc` |
| SVG | a single vector path, print requirements, CMYK | `/` |

These are not React: `scripts/build-pages.ts` turns the data in `src/landing/pages/<lang>.ts` into ready HTML at build time. Crawlers see the copy immediately and the browser does not download a 440 KB app to read an article. The QR on every page is real — rendered by the same `renderSvg` as the generator, logo cut-out included.

Above the guides there is an index per language — `/en/`, `/ru/`, `/fr/`, `/de/`, `/es/` — and the only entry point from the app: a “QR code guides” link in the generator footer.

Adding a topic means adding one object per language file at the same position: the count and order must match across languages. The build then produces URLs, `hreflang`, `sitemap.xml` and `robots.txt` by itself.

```bash
npm run build        # vite build + page generation
npm run check:pages  # verify the generated output
```

`check:pages` decodes the code on every page and compares it with the promised string, then checks canonical, all six `hreflang` entries, `title`/`description` lengths, `FAQPage` markup, and that cross-links resolve. It belongs in CI next to `verify` — one command, though the workflow has no such step yet.

Covers (`dist/covers/`) are rendered by code on every build: a word made of white modules on a chaotic green field, a left-to-right gradient from green to white, and the field dimming around the word. There are no bitmaps in the repo — `scripts/build-covers.ts` renders them through `scripts/preview-word.ts`. Sizes are 1200×630 for social and 600×315 for cards; a cover depends only on the topic, so there are four files rather than twenty.

Page type is the same Google Sans as the generator: the files in `public/fonts/` are shared, so the guides and the app read as one product. Styles live in `public/landing.css`.

## Analytics

The site has two counters. Neither reads the QR code or the form fields: addresses, links, texts, Wi-Fi passwords, e-mail, phones, the uploaded logo and the code itself are never sent to either of them.

**Product events — Umami.** We count actions, never content. Only event names and service values leave the browser: content type, coin id, export format, language, payload size as a bucket. The guard in `src/lib/analytics.ts` drops an event entirely when a value does not look like a service identifier — user data is blocked, not stripped.

The tracked URL is stripped as well: share links carry content in the query string (`?address=`, `?password=`, `?link=`), so the counter gets `data-exclude-search` and `data-exclude-hash` and only the path is recorded.

The counter is [Umami](https://umami.is): cookieless, no personal data, no GDPR consent banner. It is MIT-licensed, so a self-hosted instance is one environment variable away.

The site id is already in `src/lib/analytics.ts` (`DEFAULT_SITE_ID`). It is a public identifier — visible in the page source anyway — so a Vercel, Netlify or self-hosted build counts events without any variable setup.

Override it with `VITE_UMAMI_SITE_ID` (see `.env.example`) for another site, a staging stand or a self-hosted Umami via `VITE_UMAMI_HOST`. The value `off` disables analytics entirely.

Analytics is off in `npm run dev` so local runs stay out of the stats; `VITE_ANALYTICS_DEV=1` turns it on. `Do Not Track` and `Global Privacy Control` are respected.

Events: `app_open`, `qr_ready`, `content_type`, `coin_select`, `palette_apply`, `logo_upload`, `caption_toggle`, `ecc_change`, `export`, `export_error`, `payload_copy`, `warning_shown`, `lang_switch`, `reset`.

**Visit statistics — Ahrefs.** The `<head>` of the main page and of the generated guides loads [Ahrefs Web Analytics](https://ahrefs.com/analytics) from `analytics.ahrefs.com` with the public site key `Z+N6FUDO6eKF2qIVdC9Nhw`. The script is cookieless and sends a page view to Ahrefs: the page address and title, referrer, browser language, screen parameters and the technical data of the request, including the IP address. Ahrefs removes non-tracking query parameters from the page address (only tracking values such as `utm_*`, `ref`, `source`, `gclid` and `msclkid` survive), so the contents of share links are not sent along with it. This is a foreign service: if you run the site under Russian law, the privacy notice and the cross-border transfer rules for Ahrefs apply. The key lives in `index.html` and `src/landing/render.ts`; removing that line disables the counter.

## Deploy your own

The build is fully static, so any static host works: Vercel, Netlify, Cloudflare Pages, GitHub Pages, an S3 bucket, nginx.

**Vercel CLI**

```bash
npm i -g vercel
vercel --prod
```

The Vite preset is detected automatically — accept the defaults. `dist/` is ignored by git and built in the cloud.

**Generic static hosting**

```bash
npm run build
# then upload the contents of dist/
```

The app uses `base: "./"`, so it also works from a subdirectory.

### How this repo deploys

Git is the source of truth — Vercel builds on its own:

| What | Where it lands |
|---|---|
| push to `main` | production, `https://qr-ix.com` |
| push to any other branch, or a pull request | preview deployment with its own URL |
| pull request | a comment from the `vercel` bot with the preview link, plus `Vercel` and `Vercel Preview Comments` checks |

Preview URLs are public (deployment protection is off), so a link can be shared with anyone. Every push and pull request also runs CI (`.github/workflows/ci.yml`): `npm ci`, `npm run build` and `npm run verify` — the QR readability suite.

`npm run deploy` still exists as a manual fallback (it calls the Vercel CLI with the project-local npm cache), but a normal release is just a merge into `main`.

## Readability, not just looks

A beautiful QR code is useless if a scanner cannot read it. The repo ships a test that builds codes in every style, rasterises them and **decodes** them (`@resvg/resvg-js` to render, `jsqr` to recognise):

```bash
npm run verify
```

What the test established:

| Observation | Decision |
|---|---|
| Round dots stop decoding when the radius drops below 0.5 | Dots are drawn touching: `r = 0.5`. The size slider lets you go down to 0.98 — below that jsQR fails on medium and long codes, so the UI warns |
| Shrinking dots breaks decoding sooner than expected: 0.96 already fails | Safe threshold is `DOTS_SAFE_SCALE = 0.98`, below it the UI warns |
| Hearts only read when enlarged | Shape scale is set to 1.18 automatically |
| Diamond and star lose too much dark module area and never pass | Kept as decorative options with an explicit warning |
| A diamond marker frame breaks code location | Flagged as risky |
| Separating gaps on short links (under 30 characters) confuse the decoder | The app warns; the test checks medium and long codes |

Short links plus decorative shapes are a known limitation: the decoder loses the module grid. Instead of hiding that, the interface warns you the moment you pick such a combination.

## Shareable state

The app reads its state from the URL, so a pre-filled code can be shared:

```
?type=crypto&coin=btc&address=<address>&amount=0.015&label=Payment
```

Supported keys: `type`, `coin`, `address`, `amount`, `label`, `message`, `link`, `text`, `ssid`, `password`, plus `lang`.

## How it works

```
src/
  lib/
    qr.ts        encoding wrapper (qrcode-generator, UTF-8 mode)
    render.ts    the SVG renderer: single path, marker shapes, logo cut-out, caption
    payload.ts   content type → standards-compliant payload
    coins.ts     15 coins: symbol, network, URI scheme, hints
    config.ts    config shape, defaults, palettes, URL state
    styles.ts    shape options, safe-scale thresholds, risk hints
    phone.ts     phone mask and normalisation
    color.ts     HEX ⇄ RGB ⇄ HSV
    export.ts    PNG rasterisation, SVG download, clipboard
    i18n/        five typed dictionaries
  components/    panels, preview, colour picker, coin sheet, UI primitives
```

- **Vite + React + TypeScript**, no state library — a plain config object flows down
- Encoding via `qrcode-generator` with UTF-8 enabled, otherwise Cyrillic breaks
- All drawing is a custom SVG renderer: it merges modules into one path with radii only on free corners, so neighbouring modules visually join while markers and logo stay separate
- Every dictionary is typed against the Russian one being the source of truth: a missing key breaks the build instead of rendering an empty string

## Known limitations

- Diamond and star module shapes, and a diamond marker frame, do not decode — they are decorative, and the UI says so
- Codes shorter than 30 characters read unreliably with round dots and hearts
- Captions in the bundled font are outlined and stay vector; the Serif and Mono options use system fonts, so they fall back to `<text>` and may be substituted by the reader
- Safari may show its own paste prompt for the “Paste” buttons — that is system behaviour, not something a page can bypass

## Credits

- QR encoding — [`qrcode-generator`](https://github.com/kazuhikoarase/qrcode-generator) (MIT)
- Rasterising and decoding in tests — [`@resvg/resvg-js`](https://github.com/thx/resvg-js), [`jsqr`](https://github.com/cozmo/jsQR)
- Arrow icons — [Phosphor Icons](https://phosphoricons.com) (MIT)
- Coin logos — [`cryptocurrency-icons`](https://github.com/spothq/cryptocurrency-icons) (MIT) and the [emcd](https://emcd.io) icon set
- Typeface — Google Sans (loaded locally from `public/fonts/`)

## License

[MIT](LICENSE) — do whatever you want, attribution appreciated.

---

Made by [Maletskiy Design](https://maletskiy-design.ru) · [Русская версия README](README.ru.md)

## План развития

Дорожная карта и монетизация — в [docs/roadmap.md](docs/roadmap.md):
тарифы, оплата в USDT, кабинет, новые типы кодов и порядок работ.
