/**
 * Сборка статических страниц-гайдов: dist/<lang>/<slug>/index.html,
 * плюс sitemap.xml и robots.txt.
 *
 * Запускается после vite build (`npm run build`), потому что Vite очищает
 * dist/ и перезаписал бы готовые страницы.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { BUNDLES, LANGS, PAGE_COUNT, SITE } from "../src/landing";
import { renderHub, renderPage } from "../src/landing/render";
import {
  renderHomeMarkdown,
  renderHubMarkdown,
  renderPageMarkdown,
} from "../src/landing/markdown";
import { renderBarcodeSvg } from "../src/landing/barcode-svg";
import { COVER_KINDS } from "../src/landing/types";
import { encodeMatrix } from "../src/lib/qr";
import { renderSvg } from "../src/lib/render";
import { demoEcc, demoOptions } from "../src/landing/demo-qr";

const OUT = "dist";

/**
 * Логотип для страницы «код с логотипом»: тот же знак Qrix, вшитый в код
 * настоящими путями. Читается из public/ и не зависит от сборки приложения.
 */
const LOGO =
  "data:image/svg+xml;base64," +
  readFileSync(join("public", "qrix-badge.svg")).toString("base64");

function makeQr(value: string, index: number): string {
  const encoded = encodeMatrix(value, demoEcc(index));
  if (!encoded.ok) {
    throw new Error(`не удалось закодировать демо для «${value}»: ${encoded.error}`);
  }

  return renderSvg(demoOptions(encoded.matrix, index, LOGO));
}

function write(file: string, content: string): void {
  const path = join(OUT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
}

function sitemap(): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls: string[] = [];

  const block = (loc: string, alternates: Record<string, string> | null): string => {
    const links = alternates
      ? Object.entries(alternates)
          .map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`)
          .join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alternates.en}"/>\n`
      : "";
    const priority = loc === `${SITE}/` ? "1.0" : "0.8";
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n${links}  </url>`;
  };

  // главная — сам генератор
  urls.push(block(`${SITE}/`, null));

  // списки гайдов на каждом языке
  const hubs: Record<string, string> = {};
  for (const lang of LANGS) hubs[lang] = `${SITE}/${lang}/`;
  for (const lang of LANGS) urls.push(block(hubs[lang], hubs));

  // сами гайды
  for (let index = 0; index < PAGE_COUNT; index++) {
    const pages: Record<string, string> = {};
    for (const lang of LANGS) pages[lang] = `${SITE}/${lang}/${BUNDLES[lang].pages[index].slug}/`;
    for (const lang of LANGS) urls.push(block(pages[lang], pages));
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls.join("\n")}\n</urlset>\n`
  );
}

async function main(): Promise<void> {
  let written = 0;

  // списки гайдов: /<lang>/
  for (const lang of LANGS) {
    write(join(lang, "index.html"), renderHub({ lang, bundles: BUNDLES, site: SITE }));
    write(`md/${lang}.md`, renderHubMarkdown({ lang, bundles: BUNDLES, site: SITE }));
    written++;
  }

  write("md/index.md", renderHomeMarkdown({ site: SITE, bundles: BUNDLES }));

  for (let index = 0; index < PAGE_COUNT; index++) {
    for (const lang of LANGS) {
      const page = BUNDLES[lang].pages[index];
      const html = renderPage({
        index,
        lang,
        bundles: BUNDLES,
        site: SITE,
        qrSvg:
          page.demo.kind === "barcode"
            ? renderBarcodeSvg(page.demo.format ?? "CODE128", page.demo.value)
            : makeQr(page.demo.value, index),
      });
      write(join(lang, page.slug, "index.html"), html);
      write(
        `md/${lang}/${page.slug}.md`,
        renderPageMarkdown({ index, lang, bundles: BUNDLES, site: SITE })
      );


      written++;
    }
  }

  write("sitemap.xml", sitemap());
  write(
    "robots.txt",
    `User-agent: *\nAllow: /\nContent-Signal: ai-train=yes, search=yes, ai-input=yes\nAgentmap: ${SITE}/.well-known/ai-catalog.json\n\nSitemap: ${SITE}/sitemap.xml\n`
  );

  // Индекс Agent Skills: digest считается по реальному файлу, который
  // Vercel отдаёт по URL, поэтому расхождение невозможно.
  const skillPath = join("public", ".well-known", "agent-skills", "qrix-qr-guides", "SKILL.md");
  const skill = readFileSync(skillPath);
  const digest = `sha256:${createHash("sha256").update(skill).digest("hex")}`;
  write(
    ".well-known/agent-skills/index.json",
    JSON.stringify(
      {
        $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
        skills: [
          {
            name: "qrix-qr-guides",
            type: "skill-md",
            description:
              "Choose QR content types, error correction and export settings, and find Qrix guides in five languages.",
            url: `${SITE}/.well-known/agent-skills/qrix-qr-guides/SKILL.md`,
            digest,
          },
        ],
      },
      null,
      2
    ) + "\n"
  );

  console.log(`страниц собрано: ${written} (${PAGE_COUNT} × ${LANGS.length} + ${LANGS.length} списков)`);
  console.log(`sitemap.xml и robots.txt обновлены`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
