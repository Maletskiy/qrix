/**
 * Проверка единой дизайн-системы.
 *
 * Правило проекта: общие компоненты описаны один раз в public/ds.css и
 * подключены и приложением, и статическими страницами. Этот скрипт ловит
 * случаи, когда кто-то снова завёл локальную копию стилей, разошёлся
 * корневой кегль или забыл подключить общий файл.
 *
 * Запуск: npm run check:ds
 */
import { readFileSync } from "node:fs";

let passed = 0;
const failures: string[] = [];

function ok(name: string, condition: boolean, detail = ""): void {
  if (condition) {
    passed += 1;
    return;
  }
  failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

function read(path: string): string {
  return readFileSync(path, "utf8");
}

/** Селектор объявлен на верхнем уровне файла (не как уточнение чужого). */
function declares(css: string, selector: string): boolean {
  const pattern = new RegExp(`(^|\\})\\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[,{]`, "m");
  return pattern.test(css);
}

const ds = read("public/ds.css");
const app = read("src/styles.css");
const landing = read("public/landing.css");
const indexHtml = read("index.html");
const render = read("src/landing/render.ts");

// --- общий файл на месте -------------------------------------------------
for (const selector of [".segmented", ".segmented__item", ".btn", ".lang", ".guides__list", ".prose"]) {
  ok(`ds.css: есть ${selector}`, declares(ds, selector));
}

// --- общие компоненты подключены обеими сторонами ------------------------
ok("index.html подключает ds.css", /href="\/ds\.css"/.test(indexHtml));
ok("гайды подключают ds.css", /href="\/ds\.css"/.test(render));

// --- корневой кегль одинаковый -------------------------------------------
ok("приложение: html 120%", /html\s*\{[^}]*font-size:\s*120%/.test(app));
ok("гайды: html 120%", /html\s*\{[^}]*font-size:\s*120%/.test(landing));

// --- нет вторых определений тех же компонентов ---------------------------
// Разрешены только уточнения вида `.bc-formats-seg .segmented--wrap`.
const duplicates: [string, string][] = [
  [".segmented", "src/styles.css"],
  [".btn", "src/styles.css"],
  [".lang", "src/styles.css"],
  [".segmented", "public/landing.css"],
  [".btn", "public/landing.css"],
  [".lang", "public/landing.css"],
];

for (const [selector, file] of duplicates) {
  const css = file.startsWith("src/") ? app : landing;
  ok(`${file}: нет своего ${selector}`, !declares(css, selector));
}

// --- статические страницы не тянут стили приложения ----------------------
ok("лендинг не подключает стили приложения", !/href="\/src\/styles\.css"/.test(render));

// --- tokens: обе темы используют одни переменные -------------------------
const tokens = ["--panel", "--panel-2", "--line", "--ink", "--accent", "--radius-sm"];
for (const token of tokens) {
  ok(`token ${token} в приложении`, app.includes(`${token}:`));
  ok(`token ${token} в гайдах`, landing.includes(`${token}:`));
}

console.log(failures.length ? failures.map((f) => `✗ ${f}`).join("\n") : "");
console.log(`\nПройдено: ${passed}. Провалов: ${failures.length}.`);
if (failures.length) process.exitCode = 1;
