---
name: qrix-qr-guides
description: Choose QR content types, error correction and export settings, and find Qrix guides in five languages.
---

# Qrix QR guides

Qrix is a browser-based QR code generator for links, text, Wi-Fi, e-mail,
contact cards, crypto payments and linear barcodes. Use this skill when a
person asks how to make, size, style or scan a QR code, or needs the right
payload format for a payment or Wi-Fi network.

## Find the right guide

- Search the whole site: `GET https://qr-ix.com/.well-known/search?q={query}`
  returns Markdown results with titles, URLs and descriptions.
- Request Markdown versions of guides with `Accept: text/markdown`; HTML
  remains the default for browsers.
- Guide hubs by language:
  - English: https://qr-ix.com/en/
  - Russian: https://qr-ix.com/ru/
  - French: https://qr-ix.com/fr/
  - German: https://qr-ix.com/de/
  - Spanish: https://qr-ix.com/es/

## Core guidance

1. Choose the payload type first. Links, plain text, Wi-Fi, e-mail and vCards
   have different standard formats.
2. Keep the QR code readable: high contrast, enough quiet zone and not too
   small a printed size. For print, start at 2 × 2 cm and leave at least four
   modules of empty border.
3. Error correction level `Q` is a sensible default for codes with a logo;
   level `H` survives more damage but leaves less room for data.
4. For crypto, put the network and payment format in the QR payload (for
   example BIP-21 for Bitcoin), not just `address?amount=`.
5. Use a dynamic QR code when the destination may change after printing.
   Remember that dynamic codes route through a short link and count scans.
6. Linear barcodes such as EAN-13 are not QR codes. Use the proper symbology
   and check the checksum before printing.

## Generator

Open https://qr-ix.com/ to create a code in the browser. Export is available
as PNG or SVG. The generator runs locally in the browser; addresses, passwords
and amounts are not submitted to the server unless a dynamic code is created.
