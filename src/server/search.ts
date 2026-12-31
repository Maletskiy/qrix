/**
 * Поиск по сайту для агентов.
 *
 * Индекс собирается из тех же данных, что и статические страницы гайдов,
 * поэтому новые статьи и языки попадают в поиск на этапе сборки без
 * отдельного обновления индекса. Ответ — Markdown.
 */
import { BUNDLES, LANGS, SITE } from "../landing";
import type { Lang } from "../landing/types";

export type SearchHit = {
  title: string;
  url: string;
  description: string;
  language: string;
  kind: "home" | "hub" | "guide";
};

type IndexedDoc = SearchHit & {
  titleN: string;
  h1N: string;
  descriptionN: string;
  ledeN: string;
  headingsN: string;
  bodyN: string;
  urlN: string;
};

const LANG_ORDER = ["en", "ru", "fr", "de", "es"];

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for",
  "from", "how", "i", "in", "is", "it", "me", "my", "of", "on", "or", "that",
  "the", "this", "to", "was", "what", "when", "where", "which", "who", "why",
  "will", "with", "you", "your",
  "а", "без", "в", "во", "вы", "для", "до", "же", "за", "и", "из", "или", "к",
  "как", "ко", "ли", "мне", "мы", "на", "не", "ни", "но", "о", "об", "от", "по",
  "с", "со", "так", "то", "у", "что", "это", "я",
]);

/** Нижний регистр, без диакритики и пунктуации. */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ё/g, "е")
    // Wi-Fi, QR-код, e-mail: дефис внутри слова не должен мешать поиску
    .replace(/([a-zа-я0-9])[-‐‑–](?=[a-zа-я0-9])/gi, "$1")
    .replace(/[^a-zа-я0-9]+/gi, " ")
    .trim();
}

function tokens(value: string): string[] {
  return normalizeSearchText(value)
    .split(/\s+/)
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

let cached: IndexedDoc[] | null = null;

function index(): IndexedDoc[] {
  if (cached) return cached;

  const docs: IndexedDoc[] = [];

  const add = (
    doc: SearchHit,
    parts: {
      h1?: string;
      lede?: string;
      headings?: string;
      body?: string;
    }
  ): void => {
    docs.push({
      ...doc,
      titleN: normalizeSearchText(doc.title),
      h1N: normalizeSearchText(parts.h1 ?? ""),
      descriptionN: normalizeSearchText(doc.description),
      ledeN: normalizeSearchText(parts.lede ?? ""),
      headingsN: normalizeSearchText(parts.headings ?? ""),
      bodyN: normalizeSearchText(parts.body ?? ""),
      urlN: normalizeSearchText(doc.url),
    });
  };

  add(
    {
      title: "Qrix — красивые QR-коды",
      url: `${SITE}/`,
      description:
        "Qrix — генератор красивых QR-кодов для криптовалюты, ссылок, текста и Wi-Fi. Стили, градиенты, логотип, экспорт в PNG и SVG.",
      language: "ru",
      kind: "home",
    },
    {
      h1: "Qrix — генератор QR-кодов",
      lede: "QR-коды в браузере: ссылки, текст, Wi-Fi, e-mail, контакты, криптоплатежи, штрихкоды и динамические коды.",
      body: "QR code generator, Wi-Fi QR, crypto QR, PNG, SVG, динамические QR-коды, генератор штрихкодов.",
    }
  );

  for (const lang of LANGS) {
    const bundle = BUNDLES[lang];
    const chrome = bundle.chrome;

    add(
      {
        title: `${chrome.hubTitle} — Qrix`,
        url: `${SITE}/${lang}/`,
        description: chrome.hubLede,
        language: lang,
        kind: "hub",
      },
      {
        h1: chrome.hubTitle,
        lede: chrome.hubLede,
        body: bundle.pages.map((page) => page.title).join(" "),
      }
    );

    bundle.pages.forEach((page) => {
      const body = [
        ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
        ...page.faq.flatMap((item) => [item.q, item.a]),
      ].join(" ");

      add(
        {
          title: page.title,
          url: `${SITE}/${lang}/${page.slug}/`,
          description: page.description,
          language: lang,
          kind: "guide",
        },
        {
          h1: page.h1,
          lede: page.lede,
          headings: page.sections.map((section) => section.heading).join(" "),
          body: `${body} ${page.slug}`,
        }
      );
    });
  }

  cached = docs;
  return docs;
}

/** Находит страницы по запросу; порядок — от лучшего совпадения к худшему. */
export function searchSite(query: string, limit = 8): SearchHit[] {
  const phrase = normalizeSearchText(query);
  const words = tokens(query);
  if (!phrase || words.length === 0) return [];

  const max = Math.max(1, Math.min(20, Math.floor(limit) || 8));
  const scored: Array<{ doc: IndexedDoc; score: number }> = [];

  for (const doc of index()) {
    let score = 0;

    if (phrase.length >= 3) {
      if (doc.titleN.includes(phrase)) score += 14;
      if (doc.h1N.includes(phrase)) score += 10;
      if (doc.descriptionN.includes(phrase) || doc.ledeN.includes(phrase)) score += 6;
    }

    for (const token of words) {
      if (doc.titleN.includes(token)) score += 8;
      if (doc.h1N.includes(token)) score += 6;
      if (doc.descriptionN.includes(token)) score += 5;
      if (doc.ledeN.includes(token)) score += 4;
      if (doc.headingsN.includes(token)) score += 4;
      if (doc.urlN.includes(token)) score += 2;
      if (doc.bodyN.includes(token)) score += 1;
    }

    if (score > 0) scored.push({ doc, score });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      LANG_ORDER.indexOf(a.doc.language) - LANG_ORDER.indexOf(b.doc.language) ||
      a.doc.title.localeCompare(b.doc.title)
  );

  return scored.slice(0, max).map(({ doc }) => ({
    title: doc.title,
    url: doc.url,
    description: doc.description,
    language: doc.language,
    kind: doc.kind,
  }));
}

function inline(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/`/g, "\\`");
}

/** Markdown-ответ поиска начинается с `# Search results` — так его узнают агенты. */
export function renderSearchResults(query: string, hits: SearchHit[]): string {
  const lines = [
    "# Search results",
    "",
    `Query: \`${inline(query)}\``,
    `Results: ${hits.length}`,
    "",
  ];

  if (hits.length === 0) {
    lines.push(
      "No pages matched this query. Try shorter or different keywords, or browse the guide hubs linked from the homepage.",
      ""
    );
  }

  for (const hit of hits) {
    lines.push(`## [${inline(hit.title)}](${hit.url})`, "", hit.description, "", `URL: ${hit.url}`, "");
  }

  lines.push(
    "---",
    "",
    "Search endpoint: https://qr-ix.com/.well-known/search?q={query}",
    ""
  );
  return lines.join("\n");
}

/** Подсказка для пустого запроса тоже остаётся Markdown-ответом. */
export function renderEmptyQuery(): string {
  return [
    "# Search results",
    "",
    "No query was provided. Pass the search text in the `q` parameter:",
    "",
    "`GET https://qr-ix.com/.well-known/search?q=wifi+qr+code`",
    "",
  ].join("\n");
}

/** Проверяет, что язык есть в наборе. */
export function asLang(value: string): Lang | null {
  return (LANGS as string[]).includes(value) ? (value as Lang) : null;
}
