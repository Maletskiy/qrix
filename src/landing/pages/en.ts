import type { LandingBundle, LandingPage } from "../types";

const chrome = {
  htmlLang: "en",
  langName: "English",
  tagline: "There is no square. There is code.",
  openApp: "Open the generator",
  demoTitle: "What this code contains",
  faqTitle: "The short answers",
  guidesTitle: "More guides",
  hubTitle: "QR code and barcode guides",
  hubLede: "Practical guides: guest Wi-Fi, logos inside the code, static versus dynamic, barcode types and product marking.",
  groupQr: "QR",
  groupBarcode: "Barcode",
  filterAll: "All",
  footerNote: "Codes are built entirely in your browser — addresses, passwords and amounts never leave your device.",
  breadcrumbHome: "QR code generator",
  langSwitchLabel: "Page language",
  footerAuthor: "Qrix — QR code generator",
};

const pages: LandingPage[] = [
  {
    slug: "wifi-qr",
    title: "Wi-Fi QR code: guests connect themselves",
    description:
      "How to make a Wi-Fi QR code so guests connect without typing a password. The WIFI: format, escaped characters, hidden networks, and why a camera may refuse to connect.",
    h1: "Wi-Fi QR code: guests connect without reading a password aloud",
    lede: "Point the phone camera at the code and the system offers to join the network. No dictation, no sticky note, no spelling the password letter by letter.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Encryption type, network name and password — all inside the code",
    },
    sections: [
      {
        heading: "How it works",
        paragraphs: [
          "The code holds a string in the WIFI: format with four fields: encryption type (T), network name (S), password (P) and a flag for hidden networks (H). The phone parses it and fills the system join dialog. No app, no internet needed for that step — everything is already inside the image.",
          "That is also why the code keeps working: it does not point at a website, does not depend on hosting, and will not break when you change providers. It can only fail physically — sun, water, or printing it too small.",
        ],
      },
      {
        heading: "Characters that break the code",
        paragraphs: [
          "In the WIFI: format the separators are semicolon, colon, comma, backslash and double quote. If the password contains one of them, the character must be escaped with a backslash; otherwise the phone cuts the password at the separator and the join fails.",
          "Qrix escapes by the standard automatically, so a password like `coffee;2026` does not split the code in two. The same applies to non-Latin network names: they are encoded as UTF-8 and read correctly by phones.",
        ],
      },
      {
        heading: "Where to put it",
        paragraphs: [
          "The reception desk, a café table, a meeting room, the guest network at home, a waiting area. Put the code where the phone is already in hand — near a socket or right at the entrance.",
          "For print, take SVG: it does not blur when scaled and prints at any size. For a screen or a chat, PNG is enough. Keep the printed code at least two centimetres across, otherwise the camera struggles to resolve the modules.",
        ],
      },
      {
        heading: "What it does not protect",
        paragraphs: [
          "A QR code does not encrypt the password: anyone who sees it gets access to the network. Do not put your main network on a printed code. Create a separate guest SSID that you can rotate with one tap without reconnecting work devices.",
          "And keep the guest network away from local resources: printers, NAS drives, cameras. A QR code solves “join quickly”, not “join safely”.",
        ],
      },
    ],
    faq: [
      {
        q: "Does the guest need internet to join?",
        a: "No. The network details live inside the code itself, so the phone does not need to download anything. Internet appears after the join.",
      },
      {
        q: "What if I have to change the password later?",
        a: "A static code has to be reprinted. That is exactly why you run a separate guest network: rotating its password is cheaper than redoing the signage.",
      },
      {
        q: "Why does the camera read the code but not offer to join?",
        a: "Usually the encryption type is missing or wrong. Second most common: the code is too small or damaged, so the phone reads the text but cannot parse the WIFI: string. Test the code with a scanner before printing.",
      },
      {
        q: "Can one code cover several networks?",
        a: "No, one code, one network. For two networks you need two codes or a landing page with instructions.",
      },
    ],
    cta: "Make a Wi-Fi code",
    ctaHref: "/?type=wifi",
  },
  {
    slug: "qr-code-with-logo",
    title: "QR code with a logo that still scans",
    description:
      "How to put a logo in a QR code without breaking it: cutting modules out instead of overlaying an image, error correction levels, a safe logo size and real vector output in SVG.",
    h1: "QR code with a logo: the brand inside the code, not on top of it",
    lede: "The logo is not pasted over the code. The modules underneath are cut out, a clean margin is kept around it, and the code stays readable on a scanner.",
    demo: {
      value: "https://qr-ix.com/",
      label: "A link with a logo cut out of the modules instead of laid on top",
    },
    sections: [
      {
        heading: "Why overlaying an image is a gamble",
        paragraphs: [
          "A QR code is a grid of modules where every square carries data or service information. Cover part of the modules with a picture and you lose data. Error correction helps: level H survives losing up to 30% of the area, but eyeballing it easily overshoots — especially with short links, where there are fewer modules to spare.",
          "So “drop a logo in the middle in an editor” is a coin flip. Sometimes it scans, sometimes it does not, and you usually find out after the print run.",
        ],
      },
      {
        heading: "How Qrix does it",
        paragraphs: [
          "Modules under the logo are cut out of the code rather than covered, and the pattern around them is rebuilt with a clean margin. Change the size, the gap or the corner radius and the cut-out area is recalculated with them.",
          "If the logo grows past what the selected error correction can absorb, the interface warns you before export, not after. It is not a guarantee for every scanner on earth, but it removes the most common way to ruin a code.",
        ],
      },
      {
        heading: "Logo size and error correction",
        paragraphs: [
          "Keep the logo within roughly a quarter of the code area and set correction to H. Make it high-contrast and free of small detail: on a small screen or a cheap scanner, thin lines bleed into the modules.",
          "Always test the finished code on two or three phones in bad light. A beautiful code that does not scan outdoors is just a picture.",
        ],
      },
      {
        heading: "The logo stays vector",
        paragraphs: [
          "An SVG logo is embedded as real paths, not as a raster layer. In Figma and Illustrator the code opens as vector geometry you can scale to a billboard without losing quality.",
          "The logo is read from your file and processed in the browser — it is never uploaded. That matters when the logo is an unreleased brand or someone else's licensed artwork.",
        ],
      },
    ],
    faq: [
      {
        q: "How big can the logo be?",
        a: "A practical ceiling is about a quarter of the code area at correction H. Beyond that the risk grows that a cheap scanner fails, especially when the link is short.",
      },
      {
        q: "Do I have to use correction H?",
        a: "For a code with a logo, yes — it is the sane minimum. H recovers up to 30% of damaged area, Q up to 25%.",
      },
      {
        q: "Can I upload my own logo?",
        a: "Yes, PNG or SVG up to 1 MB. The file is processed locally in the browser and never sent anywhere.",
      },
      {
        q: "What if the code with a logo does not scan?",
        a: "Shrink the logo, increase the margin around the code, raise correction to H. If that fails, drop the decorative module shape — it also eats into the area.",
      },
    ],
    cta: "Add a logo to the code",
    ctaHref: "/",
  },
  {
    slug: "bitcoin-qr-code",
    title: "Bitcoin QR code: address, amount and label",
    description:
      "A Bitcoin payment QR code built on BIP-21: address, amount, label and message. Why the wallet pre-fills the amount, and why precision matters more than it looks.",
    h1: "Bitcoin QR code: address, amount and label via BIP-21",
    lede: "The wallet fills in the address and the amount itself, so the payer never retypes a long address or miscounts the zeros.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Address, 0.015 BTC and a recipient label, per BIP-21",
    },
    sections: [
      {
        heading: "What is inside the code",
        paragraphs: [
          "A Bitcoin payment request follows BIP-21: the bitcoin: scheme, the address, and parameters after a question mark. amount sets the sum, label names the recipient, message is free text the payer will see.",
          "The amount is written in BTC as a decimal fraction, not in satoshis. This is a common source of confusion: a code assembled by hand can end up asking for a hundred million times more or less.",
        ],
      },
      {
        heading: "Precision of the amount",
        paragraphs: [
          "0.015 BTC is not exactly representable in binary floating point, so a naive conversion yields 0.01499999. Qrix converts with BigInt, and the code carries exactly what you typed.",
          "In crypto this is not pedantry: a one-satoshi drift means the wallet shows a different amount than agreed, and the payment has to be reconciled by hand.",
        ],
      },
      {
        heading: "Different chains, different schemes",
        paragraphs: [
          "Bitcoin, Litecoin and Dogecoin use BIP-21. Ethereum uses ERC-681, where the sum is denominated in wei. Solana uses Solana Pay, TON has its own nano-ton scheme. There is no universal “address and amount” — which is exactly why codes from services that apply one template to everything often fail to pre-fill the amount.",
          "Qrix builds the scheme per chain and validates the address format: base58, bech32, hex. For tokens like USDT the code carries only the address, since the wallet determines the network and contract itself.",
        ],
      },
      {
        heading: "What a QR code does not do",
        paragraphs: [
          "The code holds an address and an amount, nothing more. Private keys never enter it, and a signature cannot be forged through it. But it is not protection against substitution either: anyone with access to your layout can replace the whole code.",
          "That is why people still check the first and last characters of the address, and for large sums verify it in the wallet. A QR code removes typos, not the need to pay attention.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I make a code without an amount?",
        a: "Yes. The wallet then pre-fills only the address and the payer enters the sum — handy for donations and tips.",
      },
      {
        q: "Why does the wallet open the address but not the amount?",
        a: "Most likely the scheme does not match the chain: BIP-21 on a network that does not support it, or an amount in satoshis where BTC is expected.",
      },
      {
        q: "Is it safe to publish such a code?",
        a: "Yes. It contains a public address and a sum. Private keys, seed phrases and passwords never go in.",
      },
      {
        q: "Is Lightning supported?",
        a: "No. Lightning payments use a separate BOLT11 format; a regular Bitcoin code will not work for them.",
      },
    ],
    cta: "Make a Bitcoin code",
    ctaHref: "/?type=crypto&coin=btc",
  },
  {
    slug: "svg-qr-code",
    title: "SVG QR code: one vector for print",
    description:
      "Why print work needs SVG rather than PNG: a single vector path instead of a hundred layers, real holes in the finder markers, and a caption converted to outlines.",
    h1: "SVG QR code: one vector path for print and layout",
    lede: "The whole code is a single vector path. In Figma and Illustrator it opens as one object that scales to a billboard without losing quality.",
    demo: {
      value: "https://example.com/poster",
      label: "A link for a print layout — the code stays vector at any size",
    },
    sections: [
      {
        heading: "Why not PNG",
        paragraphs: [
          "PNG is raster: a pixel grid of fixed size. It looks fine on screen, but scale it in a layout or in print and the module edges blur while small elements merge. A scanner needs crisp boundaries, not antialiasing.",
          "For a business card or a flyer, a 1000-pixel PNG is often enough. For a banner, signage or packaging you need vector — otherwise the print shop rejects the file or prints mush.",
        ],
      },
      {
        heading: "One path instead of a hundred layers",
        paragraphs: [
          "Qrix exports modules, marker frames and cores as a single path element with the nonzero fill rule. Inner marker contours run counter-clockwise, producing real holes rather than white patches.",
          "The practical difference: Illustrator and Figma open the file as one object. You can recolor it, scale it and place it in a layout without wrangling a hundred separate squares.",
        ],
      },
      {
        heading: "Print requirements",
        paragraphs: [
          "Leave a quiet zone around the code — at least four modules, more is better. Avoid gloss, foil and dark backgrounds: glare and low contrast kill scanning faster than errors in the data.",
          "The minimum size on paper is about two centimetres per side, more for long links. Check the layout on a real printer and scan it from the distance people will actually use.",
        ],
      },
      {
        heading: "The caption stays vector too",
        paragraphs: [
          "If you enable the caption, the text is converted to outlines of its own typeface. It will not be swapped for a system font or reflow when someone opens the file on another machine — which is exactly what usually happens to live text layers in someone else's document.",
          "The caption sits outside the symbol's quiet zone, so by the standard it cannot affect scanning.",
        ],
      },
    ],
    faq: [
      {
        q: "What PNG resolution should I use instead?",
        a: "For print, at least 1000 pixels per side, and check the physical size: 300 dpi across 5 cm is about 590 pixels.",
      },
      {
        q: "Can I get CMYK?",
        a: "SVG stores colour as RGB. Convert in your layout tool or on PDF export — do it once and check a proof print.",
      },
      {
        q: "Do I need bleed?",
        a: "If the code sits near the trim edge, add bleed in the layout. Better still, keep the code away from the cut line so it cannot be trimmed off.",
      },
      {
        q: "Does SVG work for engraving or embroidery?",
        a: "For engraving, usually yes, as long as the contours are clean. Embroidery needs separate preparation: thin modules disappear in stitching, so enlarge the code and simplify the shape.",
      },
    ],
    cta: "Download the code as SVG",
    ctaHref: "/",
  },
  {
    slug: "istoriya-qr-kodov",
    title: "History of the QR code: from a parts warehouse to a café menu",
    description:
      "How Denso Wave invented the QR code in 1994: why car factories needed a two-dimensional code, what the game of go had to do with it, and why the standard spread so fast.",
    h1: "History of the QR code: from a parts warehouse to a café menu",
    lede: "The QR code was not invented for advertising. It was made in a factory to scan parts on an assembly line faster — and thirty years later it ended up on café tables.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "The very first line worth putting into a code",
    },
    sections: [
      {
        heading: "The problem that started it",
        paragraphs: [
          "In the early nineties, parts at Denso — an automotive components maker — carried ordinary linear barcodes. A single code held little: a part number, sometimes a batch. Warehouse staff scanned several labels in a row, and on an assembly line every extra second multiplies by thousands of operations a day.",
          "They needed a code that holds more data and reads faster, from any angle: a worker sweeps the scanner across a part instead of aiming at a straight stripe. A linear barcode cannot do that — it encodes data only across its width, in one row.",
        ],
      },
      {
        heading: "From a go board to a grid of modules",
        paragraphs: [
          "The team was led by Masahiro Hara. By his account, the idea came from the go board: the positions of stones in a grid can be encoded as densely as black and white cells. That is how a two-dimensional matrix of modules replaced a row of stripes.",
          "So the code could be read in any position, three square finder patterns went into the corners — the same three squares a camera uses to locate the code and understand its rotation. A reader finds them and knows how the code is turned, so it can lie sideways, upside down or slightly crooked: the three markers only have to be visible.",
          "The name Quick Response reflected the main requirement: the code had to be recognised noticeably faster than a barcode. The first working prototype appeared in 1994.",
        ],
      },
      {
        heading: "A standard nobody locked up",
        paragraphs: [
          "In 1999 the code entered the Japanese JIS X 0510 standard, and in 2000 the international ISO/IEC 18004. The specification fixes versions from 21×21 to 177×177 modules, four error-correction levels and the rules for encoding text, digits and bytes.",
          "Error correction is a separate reason for its popularity. Redundancy is built in: at level H up to 30% of the area can be lost and the message still reads. That is why a logo in the centre, a scuffed label or a glare from a lamp usually does not kill the code.",
          "Denso Wave held a patent but never collected royalties and published the specification. That openness is what made QR common: anyone could build scanners and generators without asking.",
        ],
      },
      {
        heading: "How the code left the factory",
        paragraphs: [
          "QR caught on in Japan first: on business cards, tickets and packaging, while phones with cameras learned to read it earlier than anywhere else. Elsewhere the code stayed exotic for a long time — you needed a scanner, then a separate app.",
          "The turning point came when smartphone cameras started reading the code on their own: in 2017 the scanner appeared right in the iOS 11 camera, and Android offered the same through Google's services. Then the 2020 pandemic made QR mundane: menus, check-ins, payments, boarding passes.",
          "The code itself has hardly changed since — what changed is everything around it. Dynamic codes with a link you can edit after printing appeared, along with scan analytics. The matrix is still the same grid invented for a warehouse.",
        ],
      },
    ],
    faq: [
      {
        q: "Who invented the QR code, and when?",
        a: "The Denso Wave team led by Masahiro Hara, in 1994. The task was industrial: read part data at the factory faster and more reliably.",
      },
      {
        q: "Why is it called Quick Response?",
        a: "Literally a fast response: the code was designed to replace a barcode, which reads slower and holds less data.",
      },
      {
        q: "Is the QR code an open standard?",
        a: "Yes. The specification is published and fixed in ISO/IEC 18004, and Denso Wave does not collect royalties for the technology.",
      },
      {
        q: "Is it true a code still reads when part of it is covered?",
        a: "Yes, thanks to error correction. At level H up to 30% of the area can be lost and the code still reads — which is why logos are often placed in the centre.",
      },
    ],
    cta: "Build your own QR code",
    ctaHref: "/",
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "Static vs dynamic QR codes: the difference and how to choose",
    description:
      "How static and dynamic QR codes differ: what sits inside, whether the link can change after printing, where scan stats come from, and when flexibility costs more than it gives.",
    h1: "Static vs dynamic QR codes: the difference and how to choose",
    lede: "One code holds the data itself, the other holds a short address. Everything follows from that: whether you can change the content after printing, whether a server is involved, and what happens if the service shuts down.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "A short address: behind it hides a link you can edit",
    },
    sections: [
      {
        heading: "What sits inside the code",
        paragraphs: [
          "A static code carries the data itself: a website address, a piece of text, a Wi-Fi string, a phone number. The phone reads the matrix and gets the value right away — nothing in between. You can print such a code on a box, put it in a PDF and forget about it: it works as long as the image can be read.",
          "A dynamic code carries a short address like qr-ix.com/d/abc123. The phone opens that address, the server looks at what is currently stored in the code and sends the person on — to the new link. The matrix does not change; the server's answer does.",
          "Hence the main consequence: a static code cannot be reprogrammed. If the link goes stale, you print a new batch. A dynamic one can be edited as many times as needed, as long as the record on the server lives.",
        ],
      },
      {
        heading: "What you can and cannot do",
        paragraphs: [
          "A dynamic code gives two things a static one does not: changing the content after printing and scan statistics. You see how many times it was scanned, on which days, from which countries and on what devices. The same data lets you compare two locations or two print runs without touching the artwork.",
          "But flexibility only concerns the link. If the code must hold data rather than an address — Wi-Fi, a Bitcoin payment string, a vCard — dynamic makes no sense: the phone expects that data inside the code, not a page with it. Such a code stays static with any service.",
          "So the honest rule is simple: make dynamic what a person opens as a link. Everything else is static, and that is not a limitation but a property of the format.",
        ],
      },
      {
        heading: "What flexibility costs",
        paragraphs: [
          "A dynamic code depends on a server. While the service lives, the link changes and statistics accumulate. If the service closes, every printed code in the batch stops leading anywhere — the matrix on the box remains, but there is no answer behind it. That is the main risk, and it is worth keeping in mind when choosing a service for packaging that must last years.",
          "There is also a privacy cost: a static code never touches the network, while a dynamic one knows it was scanned. A good service collects little — counts by a hash of IP and day, keeps no raw addresses and sets no cookies. But the fact of a scan still passes through a server.",
          "And the third cost is offline. A static code reads on a plane, in a mine or in a basement: the data is already in the picture. A dynamic one without network will open the browser page, but the redirect will not happen.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "Choose static if the content will not change: a website address, guest Wi-Fi, a contact on a business card, a number on packaging, an instruction. It is cheaper, more reliable and depends on nobody's server.",
          "Choose dynamic if the content may change, you need statistics, or several codes share one destination: a café menu, a campaign flyer, a promo on packaging, a link in a post you may want to redirect later.",
          "There is also a middle ground: print a static code that points to your own redirect page. Then you control the link's lifetime yourself — for as long as your domain lives.",
        ],
      },
    ],
    faq: [
      {
        q: "Can a static code be turned into a dynamic one?",
        a: "No. The data is already baked into the matrix, so the old code keeps leading where it did. Only a newly printed code can become dynamic.",
      },
      {
        q: "What happens to a dynamic code if the service shuts down?",
        a: "The code stops working: the matrix points to the service domain, and with no server answer there is no redirect. For packaging that must last years, pick a service you trust or keep the redirect on your own domain.",
      },
      {
        q: "Do dynamic codes count scans without cookies?",
        a: "Yes. Counting the fact of a visit is enough: day, country and device type. Qrix stores no raw IPs and sets no cookies — a counter does not need them.",
      },
      {
        q: "Why can't Wi-Fi or crypto be dynamic?",
        a: "The phone expects the data inside the code: a WIFI: string with the password or a payment URI. A link to a page will not join a network or fill in a wallet address.",
      },
    ],
    cta: "Build a QR code",
    ctaHref: "/",
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "What else QR codes are good for: 20 use cases",
    description:
      "A QR code is not just a link to a website. Guest Wi-Fi, a business card, a menu, inventory, museum labels and a dozen more jobs where it saves time and nerves.",
    h1: "What else QR codes are good for: 20 use cases",
    lede: "Most often a QR code points to a website. The format can do more: join a network, save a contact, open a manual, tag equipment or tell the story of an exhibit.",
    demo: {
      value: "20 use cases: menu, Wi-Fi, card, ticket, stock",
      label: "Plain text: a code can hold a message, too",
    },
    sections: [
      {
        heading: "Home and everyday life",
        paragraphs: [
          "Guest Wi-Fi on the fridge is the most obvious case: nobody spells the password out loud, the guest points the camera and connects. Next to it, a vCard business card: the contact lands in the phone with one tap, no digits typed.",
          "Home appliances: a code on the washing machine or coffee maker opens the manual or the consumables page. A shelf of tools, a box of Christmas lights, a drawer of documents — a sticker tells you what is inside without opening it.",
          "Houseplants: one code per pot, holding the name, watering schedule and repotting date. A suitcase with a code on the handle: if it gets lost, whoever finds it has somewhere to write, and your phone number is not printed in the open.",
        ],
      },
      {
        heading: "Business and retail",
        paragraphs: [
          "Menu, payment, reviews and loyalty are the basic set for cafés and salons. A code on the table replaces a stack of laminated menus, a code at the till opens the review page, a code in the window leads to the product page with sizes and stock.",
          "Promo on packaging: someone photographs the code on the box and lands on the offer. This is exactly where the static-versus-dynamic distinction matters — a static code on packaging will never know the campaign has ended.",
          "Events: a participant badge, the conference programme, a link to reach the organiser, a QR on a slide instead of a long URL nobody would type by hand.",
        ],
      },
      {
        heading: "Manufacturing and warehousing",
        paragraphs: [
          "Inventory: a code on a machine, rack or crate opens the object's record — serial number, owner, repair history. Scanning on the floor, where opening a laptop makes no sense.",
          "Checklists and rounds: a code on a panel or service point opens the inspection form, and the operator ticks items on the spot. Simpler than a paper sheet that gets lost.",
          "Logistics: invoice lines, addresses, container numbers. Warehouses mostly use barcodes and DataMatrix, but QR helps where you need more data or human-readable text.",
        ],
      },
      {
        heading: "City, culture and education",
        paragraphs: [
          "Museum labels: a code next to an exhibit opens an audio guide or a page about the object, in several languages. City signs, bus stops, monuments — the same trick.",
          "Education: links to materials in a textbook or on a handout, a QR on the board instead of a long address, codes in a library instead of a paper form.",
          "Where a code is pointless: while moving fast, in the dark, on a tiny sticker seen from far away. If typing the address is easier than aiming the camera, the code does not help.",
        ],
      },
    ],
    faq: [
      {
        q: "Can one code cover several tasks?",
        a: "One code carries one value. If there are several tasks, the code points to a hub page with links — which needs a server and, most likely, a dynamic code.",
      },
      {
        q: "Do you need a QR code in a menu if there is a waiter?",
        a: "It is a question of convenience, not ideology. The code helps when the place is busy, the menu changes often, or you want photos and ingredients. If the waiter is faster, keep the waiter.",
      },
      {
        q: "Does such a code work without internet?",
        a: "A static one does: the data is inside the picture, no network needed to read it. A dynamic one opens its page only with a connection.",
      },
      {
        q: "Can the code store an amount or a password?",
        a: "Technically yes, but there is little point: anyone who sees the code gets the value. Do not bake passwords or amounts into a code — it does not encrypt.",
      },
    ],
    cta: "Build your code",
    ctaHref: "/",
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Barcode types: EAN, Code 128, ITF and where each fits",
    description:
      "The linear barcodes worth knowing and how they differ: retail EAN-13 and UPC, warehouse Code 128 and Code 39, carton ITF-14 and a few special formats.",
    h1: "Barcode types: EAN, Code 128, ITF and where each fits",
    lede: "A barcode is not one standard but a dozen. The format decides which characters you can encode, how much data fits and whether an ordinary till will read it.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: twelve digits plus the check digit the encoder calculates",
    },
    sections: [
      {
        heading: "Why there are so many formats",
        paragraphs: [
          "A linear code stores data in the width of its bars: the more characters, the longer the code. So each format has its own alphabet and its own job: a thirteen-digit product number is one thing, a serial number with letters and dashes another.",
          "Formats differ in three ways: the character set (digits only or full ASCII), how errors are caught (a mandatory check digit or none) and density. The denser the code, the thinner the bars and the higher the demands on printing.",
        ],
      },
      {
        heading: "Retail codes: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 is the retail standard almost everywhere except the US and Canada, where UPC-A rules. Its thirteen digits split into a prefix for country or registration, a manufacturer number and an item number, and the last digit is a check digit computed from the first twelve.",
          "EAN-8 exists where packaging has no room: small boxes, sticks, cosmetics. UPC-A is the same idea with twelve digits for the American market; modern scanners read both, but a US till expects UPC.",
          "Important: the barcode does not contain a price. It encodes only an identifier, and the till looks the price up in its own database. You cannot \"change the price in the barcode\" — and you do not need to.",
        ],
      },
      {
        heading: "Warehouse and logistics: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 is the most compact of the common formats: it encodes all of ASCII, including lowercase and control characters, which makes it the choice for serial numbers, addresses and internal SKUs. It has a mandatory checksum and variable length.",
          "Code 39 is old and very forgiving of print quality: uppercase letters, digits and a few symbols only, but it reads even from a cheap printer and is easy to check by eye. You often see it on inventory labels.",
          "ITF-14 is the carton code: fourteen digits, wide bars, built for reading at a distance and in dirty conditions. It is never used at the point of sale — it lives at the packaging and warehouse level.",
        ],
      },
      {
        heading: "Special formats",
        paragraphs: [
          "Codabar shows up in libraries, blood banks and older record systems: digits and a few symbols, a very simple structure. Code 93 is a denser relative of Code 39, found in industry.",
          "MSI serves warehouses and inventory in some sectors, digits only. Pharmacode is for pharmacy packaging: a small numeric code read not by tills but by pharmaceutical lines.",
          "The short rule: retail goods get EAN-13 or UPC depending on the country. Internal tracking gets Code 128 or Code 39. Cartons on a pallet get ITF-14. Everything else exists because a specific system demands it.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between EAN-13 and UPC-A?",
        a: "EAN-13 has thirteen digits and is the international retail standard. UPC-A has twelve and serves the US and Canada. Scanners read both, but a retail system may expect one specific format.",
      },
      {
        q: "Do I need GS1 to print barcodes?",
        a: "Selling in retail requires a GTIN, and GS1 issues it. For internal tracking, a warehouse or inventory you can print your own codes freely — they just will not be globally unique.",
      },
      {
        q: "Why will the scanner not read my barcode?",
        a: "Most often contrast, size and the quiet zone are to blame: the margins must stay white. Bars also cannot be stretched unevenly — the format's proportions matter.",
      },
      {
        q: "Can I print barcodes at home?",
        a: "Yes, a 300 dpi laser printer is fine for Code 128 and Code 39. EAN-13 needs a larger size and a scanner check: retail codes are sensitive to geometry.",
      },
    ],
    cta: "Create a barcode",
    ctaHref: "/barcode",
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "How to make a barcode: step by step",
    description:
      "From choosing a format to testing with a scanner: how to make a barcode, what size to pick, where the data comes from and why a code sometimes fails to read.",
    h1: "How to make a barcode: step by step",
    lede: "A barcode takes five minutes once you decide three things: which format you need, what data you encode and what it will be printed on.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: letters, digits and dashes for internal SKUs",
    },
    sections: [
      {
        heading: "Step 1. Know who reads the code",
        paragraphs: [
          "That decides the format. If the product goes to retail, you need EAN-13 or UPC-A: a till reads it, and without a GTIN from GS1 it will not be accepted. For internal tracking — stock, tools, folders — Code 128 or Code 39 is enough.",
          "If the code lives on a carton for logistics, look at ITF-14. A mistake here is the most expensive: labels can be reprinted, but packaging printed with the wrong format cannot.",
        ],
      },
      {
        heading: "Step 2. Collect the data",
        paragraphs: [
          "For EAN-13 that is thirteen digits: prefix, manufacturer number, item number and the check digit. For an internal code you can pick any digits — but the check digit still has to be computed, or the till will reject it.",
          "Code 128 takes almost anything: SKU, serial number, shelf address. The only limit is length: more characters mean a wider code. On a small label ten characters read better than thirty.",
        ],
      },
      {
        heading: "Step 3. Generate and save",
        paragraphs: [
          "In Qrix pick the format, enter the value and check the preview: the bars should carry the same characters you typed, and the check digit should be filled in automatically. Save SVG for print or PNG for screens.",
          "SVG is better for print: it scales without blurring, and a print shop will not ask for a vector twice. For PNG take extra pixels so the code does not go soft when placed in a layout.",
        ],
      },
      {
        heading: "Step 4. Print and test",
        paragraphs: [
          "Print on white and never stretch the proportions: a barcode must not be scaled in width separately from its height — formats dislike that. Leave margins: the quiet zone has to stay white, otherwise the scanner cannot find the start of the code.",
          "Test with the scanner people will actually use: a phone, a handheld reader, a till. If it does not read on the first try, increase bar height and contrast rather than printer resolution.",
          "And finally, print the human-readable value under the code. If the scanner fails, the number can be typed by hand — which saves the day during inventory.",
        ],
      },
    ],
    faq: [
      {
        q: "Which format for internal tracking?",
        a: "Code 128 if you need letters and digits, Code 39 if print tolerance matters most. For a warehouse with long numbers Code 128 is more compact and reads more reliably.",
      },
      {
        q: "Do I need to register a barcode?",
        a: "To sell in shops, yes: a GTIN comes from GS1. For internal use no registration is needed — the code only has to be unique inside your own system.",
      },
      {
        q: "Why does my phone not read the code?",
        a: "Usually glare, small size and missing margins. Try increasing bar height, removing gloss and leaving a white margin of at least ten times the narrowest bar.",
      },
      {
        q: "Can I print on an ordinary printer?",
        a: "Yes, a 300 dpi laser handles Code 128 and Code 39. Inkjet works too if the paper does not bleed: thin bars are the first thing lost when ink soaks in.",
      },
    ],
    cta: "Make a barcode",
    ctaHref: "/barcode",
  },
  {
    slug: "qr-kod-vizitka",
    title: "QR business card: vCard without the usual mistakes",
    description:
      "How to put a business card into a QR code: which fields matter, why Cyrillic breaks, how vCard 2.1 differs from 3.0, and how to test before printing a batch.",
    h1: "QR business card: vCard without the usual mistakes",
    lede: "This code holds no link — it holds the card itself: name, company, phone. The phone reads it and offers to save the contact, with no typing and no internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: a few lines of text the phone turns into a contact",
    },
    sections: [
      {
        heading: "What vCard is and why it sits inside the code",
        paragraphs: [
          "vCard is a plain-text business card format that is over twenty years old. It has fields for name, organisation, job title, phones, email, address and a note. Phones and mail clients understand it without any app.",
          "The code stores those lines in full, so the card works offline and depends on no website. A person points the camera, sees the contact card and saves it with one tap.",
          "The flip side: there is more data than in a link, so the code is denser. On a small sticker it may fail to read — a vCard should be printed larger than an ordinary code.",
        ],
      },
      {
        heading: "The minimum set of fields",
        paragraphs: [
          "A working minimum: name (FN), organisation (ORG) and one way to reach you — phone (TEL) or email (EMAIL). That is enough for the contact to save and stay recognisable.",
          "Everything else is optional: job title (TITLE), website (URL), address (ADR), note (NOTE). More fields mean a longer code, so ten lines about achievements are better left on paper.",
          "The format requires BEGIN:VCARD as the first line and END:VCARD as the last. Without them the phone does not know it is a card and shows plain text.",
        ],
      },
      {
        heading: "Why Cyrillic breaks",
        paragraphs: [
          "vCard 2.1 does not assume UTF-8 by default, and some older phones read Russian letters as garbage. vCard 3.0 expects UTF-8, so modern devices read it correctly.",
          "Fields contain service characters: a semicolon separates parts of a name, a comma separates list items, a backslash escapes. Without escaping, the phone cuts the value — an organisation like \"Ivanov; partners\" turns into two.",
          "So test long values on a real phone: both iPhone and Android. That is faster than finding out on a print run why the scanner shows half a company name.",
        ],
      },
      {
        heading: "Print and verify",
        paragraphs: [
          "Size it like a code with a long link: from three centimetres, and larger if there are many fields. A business card is rarely read from far away, so contrast and print sharpness matter more than size.",
          "Check on two phones with different systems: one shows a contact preview, another may open text. That is normal, but make sure every field is there and nothing is cut.",
          "And keep readable text on the paper: name, phone, email. The code speeds up saving, but if the camera fails, a person still has to know whom to call.",
        ],
      },
    ],
    faq: [
      {
        q: "How is a vCard QR different from a link to a website?",
        a: "A link opens a page and needs internet. A vCard keeps the contact inside the code and works offline, at the cost of a denser code.",
      },
      {
        q: "Can I put a photo into a vCard?",
        a: "Technically yes, but the code balloons and stops reading from paper. For a photo, use a link to a profile or a contact page.",
      },
      {
        q: "How many fields fit?",
        a: "The more fields, the denser the code and the larger it must be printed. A practical limit for a card is name, company, title, two phones, email and a website.",
      },
      {
        q: "Why does my phone not offer to save the contact?",
        a: "Most likely the structure is broken: BEGIN:VCARD or END:VCARD is missing, semicolons are not escaped, or an old format with an encoding the device cannot read was used.",
      },
    ],
    cta: "Build a vCard QR",
    ctaHref: "/?type=contact",
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "QR code print size: how many centimetres you need",
    description:
      "How to choose a QR code size: the distance rule, why the module matters more than centimetres, which margins are required, and why a long link reads worse.",
    h1: "QR code print size: how many centimetres you need",
    lede: "A code fails when its modules are too small — and size in centimetres means little on its own. Density, distance and margins decide the outcome.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "A short link: fewer modules, so a bigger dot at the same size",
    },
    sections: [
      {
        heading: "The distance rule",
        paragraphs: [
          "A working rule: one centimetre of code side for ten centimetres of reading distance. A 3 cm code reads from 30 cm, a 10 cm code from a metre, a 30 cm poster from three metres.",
          "For a business card or a product sticker the lower bound is 2 cm and the comfortable one is 3 cm. Below two centimetres a phone may still read it, but only in good light and without glare — on matte paper that is a gamble.",
        ],
      },
      {
        heading: "The module matters more than centimetres",
        paragraphs: [
          "A QR code is made of modules, the small squares. A short link has fewer of them, a long one more. Fit a long address into the same 2 cm and every module shrinks, so the code stops reading even though the printed size never changed.",
          "A practical guide: the module side should be at least 0.3–0.4 mm in print. The maths is simple: divide the code size by the module count along a side — version 3 has 29, version 10 has 57.",
          "The conclusion: if you want a small code, shorten the link. A short address lowers density and leaves room for imprecise printing.",
        ],
      },
      {
        heading: "Margins, contrast and material",
        paragraphs: [
          "The code needs a light quiet zone of at least four modules around it: that is how a scanner finds the edges. A code pressed against a dark edge or cropped tight reads worse, even if everything else is perfect.",
          "Contrast must be high: dark modules on a light background. An inverted code — light on dark — is not read by every scanner, and glossy lamination produces glare that kills scanning.",
          "On clear film and metal, print the code on a white backing: the scanner needs a background, otherwise it sees the contrast of whatever is behind.",
        ],
      },
      {
        heading: "Check before the print run",
        paragraphs: [
          "Do not test from a screen: print a proof on the same paper and by the same method. A screen is brighter and sharper than any print, so what reads there may already fail on paper.",
          "Test from the real distance and on several phones: one reader copes better, another worse. If the code does not read on the first try, increase the size rather than the file resolution.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the minimum QR code size?",
        a: "About 2 cm per side for a short link read from 20–30 cm. For a long address the minimum is bigger: modules must not go below 0.3 mm.",
      },
      {
        q: "Why does a code with a long link read worse?",
        a: "A long link needs more modules. At the same physical size each module gets smaller, and the camera struggles to tell neighbouring squares apart.",
      },
      {
        q: "Can I print a QR code on a coloured background?",
        a: "Yes, if the contrast with the modules is high: a dark code on a light background. Many scanners reject inversion and low contrast.",
      },
      {
        q: "Does a code need margins?",
        a: "Yes, at least four modules of light margin. Without it the scanner cannot find the edge of the code, especially next to other text or a sticker border.",
      },
    ],
    cta: "Make a code at the right size",
    ctaHref: "/",
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 explained: what the digits mean and the check digit",
    description:
      "Take a retail barcode apart: the country prefix, the manufacturer number, the item number and the check digit, with a worked calculation.",
    h1: "EAN-13 explained: what the digits mean and the check digit",
    lede: "The thirteen digits under the bars are not random. They carry the registration country, the manufacturer, the item and a check that catches typos.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Thirteen digits: the last is a check digit computed from the first twelve",
    },
    sections: [
      {
        heading: "What the number consists of",
        paragraphs: [
          "EAN-13 is a thirteen-digit GTIN. The first two or three digits mark the country or region of registration, then comes the company number issued by GS1, then the item number inside the company, and the last digit is the check digit.",
          "The prefix does not say where the product was made: it shows where the number was registered. Chocolate made in one country can carry another country's prefix if the brand registered the code there.",
          "The item number is unique inside the company. One GTIN means one product with one weight and one pack: change the volume or the flavour and you need a new code.",
        ],
      },
      {
        heading: "How the check digit is calculated",
        paragraphs: [
          "Take the first twelve digits and number them from the left. Digits in odd positions are multiplied by 1, in even positions by 3. Sum everything, drop the tens and top the remainder up to ten.",
          "Example: 4 6 0 1 2 3 4 5 6 7 8 9. Weighted sum: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. The last digit is 7, so the check digit is 3 — giving 4601234567893.",
          "The check catches exactly the typos: swap one digit and the sum changes, so the code fails. A till or scanner will reject such a barcode.",
        ],
      },
      {
        heading: "Why a till complains",
        paragraphs: [
          "Three common reasons: a wrong check digit, a number not registered in the shop's database, or a code already used by another product. The first is visible at once — the scanner reports a format error.",
          "The second is organisational: the code is fine but the product is missing from the catalogue. The third happens with manual generation, when a manufacturer invents numbers and ends up with duplicates.",
          "That is why retail takes a GTIN from GS1: the number is then globally unique and does not have to be agreed with every shop separately.",
        ],
      },
      {
        heading: "Your own code without GS1",
        paragraphs: [
          "Internal tracking needs no registration. Prefixes 02 and 20–29 are reserved for internal use: such codes never reach retail, but work perfectly in a warehouse and during inventory.",
          "If the product stays inside the company, any numbers will do — just compute the check digit and keep the codes from repeating. Qrix computes the check digit automatically.",
        ],
      },
    ],
    faq: [
      {
        q: "Where do I get a GTIN for a product?",
        a: "From GS1: the organisation issues the prefix and keeps the registry. In Russia that is GS1 Russia, elsewhere the local GS1 member.",
      },
      {
        q: "Can I compute the check digit by hand?",
        a: "Yes, with the 1 and 3 weights: the sum of digits in odd positions plus three times the sum in even positions, then top up to ten. Qrix does it automatically.",
      },
      {
        q: "What if the check digit does not match?",
        a: "The scanner reports a format error and the till will not accept the product. The code has to be reprinted: the check is built into the format.",
      },
      {
        q: "Is EAN-13 mandatory in retail?",
        a: "For selling in shops and for product marking, yes — a GTIN is used. For internal needs you can print your own codes in the reserved ranges.",
      },
    ],
    cta: "Create a barcode",
    ctaHref: "/barcode",
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix and product marking: how it differs from QR",
    description:
      "What DataMatrix is, why product traceability uses it, how it differs from a QR code and why two codes sometimes sit side by side on a pack.",
    h1: "DataMatrix and product marking: how it differs from QR",
    lede: "A medicine box or a cigarette pack often carries not a QR code but a small square of dots. That is DataMatrix, the format chosen for product marking.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "The same marking string, but in QR so an ordinary phone can read it",
    },
    sections: [
      {
        heading: "What DataMatrix is",
        paragraphs: [
          "DataMatrix is a two-dimensional code like QR, but with different geometry: it has solid L-shaped sides the scanner uses to find orientation, and the data sits in a dense grid of dots.",
          "For the same amount of data DataMatrix is more compact than QR, which is why it is chosen for small packaging: ampoules, cigarette packs, jewellery tags. A one-centimetre square can hold a serial number.",
        ],
      },
      {
        heading: "Why marking uses it",
        paragraphs: [
          "Marking traces a product from factory to till. The code carries not only the item number but the serial number of that specific pack, so two identical packs differ.",
          "That is what makes it useful against counterfeits and for accounting: at the till the code is retired, and the same pack cannot be sold twice. That is why marking uses DataMatrix with a unique serial.",
        ],
      },
      {
        heading: "How it differs from QR",
        paragraphs: [
          "Any phone reads QR; not every phone reads DataMatrix. The iPhone camera does not always recognise it, while dedicated marking scanners read both formats.",
          "QR usually encodes a link or text, while DataMatrix in marking holds a strict structure: item identifier, serial number, verification code. It is not free text but fields with fixed lengths.",
          "Another difference is size and density: DataMatrix can be printed very small, while QR with the same data would need more space.",
        ],
      },
      {
        heading: "Why a pack carries two codes",
        paragraphs: [
          "Often a marking DataMatrix and a QR linking to the brand site sit side by side. The first is for the state and the till, the second for the customer who wants to know more.",
          "These are different jobs and cannot be merged into one code: marking requires an immutable serial, while a website link may change. So manufacturers print both.",
        ],
      },
    ],
    faq: [
      {
        q: "Is DataMatrix the same as QR?",
        a: "No. It is another two-dimensional format with different geometry and data structure. Scanners usually read both, phones only QR.",
      },
      {
        q: "Can I use DataMatrix for my own tracking?",
        a: "Yes, but you need a scanner that reads it: an ordinary phone camera does not always cope. For internal tasks QR or Code 128 is simpler.",
      },
      {
        q: "What is a marking code?",
        a: "A string with the item identifier, a serial number and a verification code. It is applied to the pack and retired on sale, so the item cannot be sold twice.",
      },
      {
        q: "Why both QR and DataMatrix on one pack?",
        a: "Different jobs: DataMatrix serves traceability and the till, QR serves the customer who wants the brand page or the leaflet.",
      },
    ],
    cta: "Create a QR code",
    ctaHref: "/",
  },
  {
    slug: "chto-skaner-uznaet",
    title: "What a scan reveals about the person behind the QR code",
    description:
      "What is visible when someone scans a static or a dynamic code: which data is collected, why an IP hash is used, whether cookies are set and whether a person can be identified.",
    h1: "What a scan reveals about the person behind the QR code",
    lede: "A scan is a request, not surveillance. But a dynamic code does know more than a static one, and it matters what exactly lands in the statistics.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "A dynamic code: the server sees a visit, not a person",
    },
    sections: [
      {
        heading: "A static code transmits nothing",
        paragraphs: [
          "Until the person opens the link, nothing happens: a QR is a picture, not a beacon. The phone parses it locally, and before the address is opened nobody learns anything.",
          "Even after the visit the server sees an ordinary request: the page address, the browser type, an approximate region by IP. That is the same as typing the address by hand — the QR adds nothing.",
        ],
      },
      {
        heading: "A dynamic code knows a visit happened",
        paragraphs: [
          "A dynamic code points to the service domain, and the redirect passes through a server. So the service knows the time, the country from a header and the device type. All of it aggregates into statistics: how many scans, from where, on a phone or a computer.",
          "Counting unique scans needs an identifier. There are two ways: set a cookie — or hash the IP with the day. Qrix takes the second: no cookies, and the hash changes daily, so yesterday's visit cannot be linked to today's.",
        ],
      },
      {
        heading: "What cannot be learned",
        paragraphs: [
          "The code knows no name, no phone number, no exact location. It gets no access to contacts and cannot read the phone — that requires permissions nobody grants by scanning.",
          "The country comes from IP and can be wrong: a VPN shows another country, a mobile carrier shows the city of its node. So \"where it was scanned\" is a hint, not a fact.",
          "And the main point: the code itself is not a tracker. Tracking appears only when a service deliberately collects more than it needs.",
        ],
      },
      {
        heading: "How to choose a service",
        paragraphs: [
          "Ask what is stored: raw IPs or a hash, whether cookies are set, whether data goes to partners, how long records live. A good service answers this in its documentation, not after an email to support.",
          "If you do not need statistics, a static code is always more private: it never leaves the picture. If you do, keep the set minimal — day, country, device.",
        ],
      },
    ],
    faq: [
      {
        q: "Can a QR code track a person?",
        a: "The code itself holds nothing about a person. A dynamic code reveals an anonymous visit, but not an identity, a phone number or an exact place.",
      },
      {
        q: "Does Qrix store IP addresses?",
        a: "No. Unique scans are counted with a hash of address, salt and day — the IP itself is not stored and cannot be restored.",
      },
      {
        q: "Why would scanning use cookies?",
        a: "Usually to stitch several visits by one person together. Qrix sets none: a daily hash is enough for a scan counter.",
      },
      {
        q: "What does the code owner see in the statistics?",
        a: "Scan counts by day, countries and device types. No personal data: a specific person cannot be singled out from these numbers.",
      },
    ],
    cta: "Create a code",
    ctaHref: "/",
  },
];

export const en: LandingBundle = { chrome, pages };
