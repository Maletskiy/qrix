/**
 * Общие компоненты на статических страницах.
 *
 * Приложение позиционирует подложки переключателей из React, а страницы-гайды
 * собираются в HTML заранее. Скрипт делает ту же работу: ставит подложку под
 * активный пункт и, на странице списка, фильтрует статьи по тегу.
 *
 * Классы и стили берутся из public/ds.css — того же файла, что и в
 * приложении, поэтому расхождений в размерах быть не может.
 */

const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** Подложка встаёт ровно под активный пункт: считаем от рамки контейнера. */
function positionThumb(container: HTMLElement, thumb: HTMLElement, active: HTMLElement): void {
  const box = container.getBoundingClientRect();
  const item = active.getBoundingClientRect();
  thumb.style.width = `${item.width}px`;
  thumb.style.height = `${item.height}px`;
  thumb.style.transform = `translate(${item.left - box.left - container.clientLeft}px, ${
    item.top - box.top - container.clientTop
  }px)`;
}

/* ---------- переключатель языка ---------- */

const lang = document.querySelector<HTMLElement>(".lang");
const langThumb = lang?.querySelector<HTMLElement>(".lang__thumb");
const langActive = lang?.querySelector<HTMLElement>(".lang__item.is-active");

if (lang && langThumb && langActive) {
  positionThumb(lang, langThumb, langActive);
  window.addEventListener("resize", () => positionThumb(lang, langThumb, langActive));
  // шрифт мог догрузиться позже — пересчитываем после готовности страницы
  window.addEventListener("load", () => positionThumb(lang, langThumb, langActive));
}

/* ---------- фильтр статей на странице списка ---------- */

type Filter = "all" | "qr" | "barcode";

const filter = document.querySelector<HTMLElement>(".hub-filter");
const filterThumb = filter?.querySelector<HTMLElement>(".segmented__thumb");
const buttons = filter ? [...filter.querySelectorAll<HTMLButtonElement>(".segmented__item")] : [];
const cards = [...document.querySelectorAll<HTMLElement>(".guides__list > li")];

function groupOf(card: HTMLElement): Filter {
  const tag = card.querySelector<HTMLElement>(".guides__tag");
  return tag?.dataset.group === "barcode" ? "barcode" : "qr";
}

function apply(value: Filter): void {
  for (const card of cards) {
    const match = value === "all" || groupOf(card) === value;
    if (match) {
      card.hidden = false;
      requestAnimationFrame(() => card.classList.remove("is-filtered-out"));
    } else {
      card.classList.add("is-filtered-out");
      if (reduce) {
        card.hidden = true;
        continue;
      }
      window.setTimeout(() => {
        if (card.classList.contains("is-filtered-out")) card.hidden = true;
      }, 200);
    }
  }
}

function select(button: HTMLButtonElement, value: Filter): void {
  for (const item of buttons) {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  }
  if (filter && filterThumb) positionThumb(filter, filterThumb, button);
  apply(value);
}

if (filter && filterThumb && buttons.length) {
  const initial = buttons.find((b) => b.classList.contains("is-active")) ?? buttons[0];
  select(initial, (initial.dataset.filter as Filter) ?? "all");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.classList.contains("is-active")) return;
      select(button, (button.dataset.filter as Filter) ?? "all");
    });
  }

  window.addEventListener("resize", () => {
    const active = buttons.find((b) => b.classList.contains("is-active"));
    if (active) positionThumb(filter, filterThumb, active);
  });
}
