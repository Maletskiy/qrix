/**
 * Фильтр статей на странице-списке.
 *
 * Страницы статические, поэтому скрипт маленький и без зависимостей:
 * двигает белую подложку под активную кнопку и показывает карточки нужного
 * типа. Переключение анимировано — карточки не исчезают мгновенно, а
 * гаснут и появляются; при reduced-motion движение отключается.
 */

type Filter = "all" | "qr" | "barcode";

const root = document.querySelector<HTMLElement>(".hub-filter");
const thumb = root?.querySelector<HTMLElement>(".segmented__thumb");
const buttons = root ? [...root.querySelectorAll<HTMLButtonElement>(".segmented__item")] : [];
const cards = [...document.querySelectorAll<HTMLElement>(".guides__list > li")];

const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/**
 * Подложка встаёт ровно под активную кнопку.
 *
 * Считаем так же, как компонент в приложении: от рамки контейнера, с учётом
 * его собственных отступов, и задаём смещение по обеим осям, чтобы стили
 * компонента оставались общими.
 */
function moveThumb(button: HTMLButtonElement): void {
  if (!thumb || !root) return;
  const rootBox = root.getBoundingClientRect();
  const buttonBox = button.getBoundingClientRect();

  thumb.style.width = `${buttonBox.width}px`;
  thumb.style.height = `${buttonBox.height}px`;
  thumb.style.transform = `translate(${buttonBox.left - rootBox.left - root.clientLeft}px, ${
    buttonBox.top - rootBox.top - root.clientTop
  }px)`;
}

function groupOf(card: HTMLElement): Filter {
  const tag = card.querySelector<HTMLElement>(".guides__tag");
  return tag?.dataset.group === "barcode" ? "barcode" : "qr";
}

function apply(filter: Filter): void {
  for (const card of cards) {
    const match = filter === "all" || groupOf(card) === filter;
    if (match) {
      card.hidden = false;
      // кадр нужен, чтобы transition сработал после снятия hidden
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

function select(button: HTMLButtonElement, filter: Filter, animate: boolean): void {
  for (const item of buttons) {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  }

  if (thumb) thumb.style.transition = animate && !reduce ? "" : "none";
  moveThumb(button);
  apply(filter);
}

if (root && buttons.length) {
  // стартовое положение подложки — без анимации
  const initial = buttons.find((b) => b.classList.contains("is-active")) ?? buttons[0];
  select(initial, (initial.dataset.filter as Filter) ?? "all", false);

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.classList.contains("is-active")) return;
      select(button, (button.dataset.filter as Filter) ?? "all", true);
    });
  }

  // при смене ширины подложка должна остаться под кнопкой
  window.addEventListener("resize", () => {
    const active = buttons.find((b) => b.classList.contains("is-active"));
    if (active) moveThumb(active);
  });
}
