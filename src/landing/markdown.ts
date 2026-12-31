/**
 * Markdown-версии страниц-гайдов и справочник для агентов.
 *
 * Те же данные, что и в HTML: заголовок, лид, разделы, FAQ и ссылки на
 * соседние гайды. HTML остаётся основным представлением, а Markdown
 * отдаётся по запросу с `Accept: text/markdown` через middleware.
 */
import type { Lang, LandingBundle, LandingPage } from "./types";

export const AGENT_INSTRUCTIONS =
  "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.";

export const AGENT_DOCUMENTATION =
  "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";

const ORDER: Lang[] = ["en", "ru", "fr", "de", "es"];

/** Адрес поиска для агентов. `{query}` — буквальная подстановка. */
export function agentEndpoint(site: string): string {
  return `${site}/.well-known/search?q={query}`;
}

/** Метатеги Search for Agents для HTML-страниц. */
export function agentMetaTags(site: string): string {
  return [
    `<meta name="agent:instructions" content="${AGENT_INSTRUCTIONS}">`,
    `<meta name="agent:endpoint" content="${agentEndpoint(site)}">`,
    `<meta name="agent:method" content="GET">`,
    `<meta name="agent:documentation" content="${AGENT_DOCUMENTATION}">`,
  ].join("\n");
}

function yamlString(value: string): string {
  // JSON-строка — валидный YAML-скаляр в двойных кавычках.
  return JSON.stringify(value);
}

function frontMatter(args: {
  site: string;
  title: string;
  description: string;
  canonical: string;
  language: string;
}): string {
  return [
    "---",
    `title: ${yamlString(args.title)}`,
    `description: ${yamlString(args.description)}`,
    `canonical: ${yamlString(args.canonical)}`,
    `language: ${yamlString(args.language)}`,
    "agent:",
    `  instructions: ${yamlString(AGENT_INSTRUCTIONS)}`,
    `  endpoint: ${yamlString(agentEndpoint(args.site))}`,
    '  method: "GET"',
    `  documentation: ${yamlString(AGENT_DOCUMENTATION)}`,
    "---",
    "",
  ].join("\n");
}

function guideLinks(
  site: string,
  lang: Lang,
  bundles: Record<Lang, LandingBundle>,
  skip: number | null
): string {
  return bundles[lang].pages
    .map((page, index) => ({ page, index }))
    .filter(({ index }) => index !== skip)
    .map(({ page }) => {
      return `- [${page.title}](${site}/${lang}/${page.slug}/) — ${page.lede}`;
    })
    .join("\n");
}

/** Markdown-версия одной страницы-гайда. */
export function renderPageMarkdown(args: {
  index: number;
  lang: Lang;
  bundles: Record<Lang, LandingBundle>;
  site: string;
}): string {
  const { index, lang, bundles, site } = args;
  const bundle = bundles[lang];
  const page: LandingPage = bundle.pages[index];
  const chrome = bundle.chrome;
  const canonical = `${site}/${lang}/${page.slug}/`;

  const sections = page.sections
    .map((section) => {
      return `## ${section.heading}\n\n${section.paragraphs.join("\n\n")}`;
    })
    .join("\n\n");

  const faq = page.faq
    .map((item) => `### ${item.q}\n\n${item.a}`)
    .join("\n\n");

  return [
    frontMatter({
      site,
      title: page.title,
      description: page.description,
      canonical,
      language: lang,
    }),
    `# ${page.h1}`,
    "",
    page.lede,
    "",
    `> ${chrome.demoTitle}: ${page.demo.label} — \`${page.demo.value}\``,
    "",
    sections,
    "",
    `## ${chrome.faqTitle}`,
    "",
    faq,
    "",
    `[${page.cta}](${site}${page.ctaHref})`,
    "",
    `## ${chrome.guidesTitle}`,
    "",
    guideLinks(site, lang, bundles, index),
    "",
  ].join("\n");
}

/** Markdown-версия списка гайдов на одном языке. */
export function renderHubMarkdown(args: {
  lang: Lang;
  bundles: Record<Lang, LandingBundle>;
  site: string;
}): string {
  const { lang, bundles, site } = args;
  const bundle = bundles[lang];
  const chrome = bundle.chrome;
  const canonical = `${site}/${lang}/`;

  return [
    frontMatter({
      site,
      title: `${chrome.hubTitle} — Qrix`,
      description: chrome.hubLede,
      canonical,
      language: lang,
    }),
    `# ${chrome.hubTitle}`,
    "",
    chrome.hubLede,
    "",
    `[${chrome.openApp}](${site}/)`,
    "",
    guideLinks(site, lang, bundles, null),
    "",
  ].join("\n");
}

/**
 * Markdown-версия главной. Главная — React-приложение, поэтому здесь
 * короткое описание возможностей и ссылки на гайды, а не дамп разметки.
 */
export function renderHomeMarkdown(args: {
  site: string;
  bundles: Record<Lang, LandingBundle>;
}): string {
  const { site, bundles } = args;
  const ru = bundles.ru.chrome;

  const hubs = ORDER.map((lang) => {
    const chrome = bundles[lang].chrome;
    return `- [${chrome.langName}: ${chrome.hubTitle}](${site}/${lang}/)`;
  }).join("\n");

  return [
    frontMatter({
      site,
      title: "Qrix — красивые QR-коды",
      description:
        "Qrix — генератор красивых QR-кодов для криптовалюты, ссылок, текста и Wi-Fi. Стили, градиенты, логотип, экспорт в PNG и SVG.",
      canonical: `${site}/`,
      language: "ru",
    }),
    "# Qrix — красивые QR-коды",
    "",
    "Qrix — генератор красивых QR-кодов для криптовалюты, ссылок, текста, Wi-Fi, e-mail и контактов. Генератор работает в браузере: адреса, пароли и суммы не покидают устройство.",
    "",
    "## Что можно сделать",
    "",
    "- Создать QR-код для ссылки, текста, Wi-Fi, письма, контакта или криптоплатежа.",
    "- Настроить форму модулей и маркеров, цвета и градиенты, добавить логотип и подпись.",
    "- Экспортировать код в PNG или SVG.",
    "- Сделать динамический QR-код, у которого можно менять адрес после печати, и смотреть статистику сканов.",
    "- Сделать линейный штрихкод: EAN-13, Code 128, DataMatrix и другие форматы.",
    "",
    "## Гайды по языкам",
    "",
    hubs,
    "",
    `## ${ru.guidesTitle}`,
    "",
    guideLinks(site, "ru", bundles, null),
    "",
  ].join("\n");
}
