import { useState } from "react";
import { t } from "../lib/i18n";
import type { DictKey } from "../lib/i18n/ru";

export type FaqItem = { q: DictKey; a: DictKey };

/**
 * Блок «Частые вопросы» внизу страницы.
 *
 * Раскрытие анимируется по высоте: строки плавно разъезжаются, а не
 * прыгают. При prefers-reduced-motion движение отключается, но текст
 * появляется сразу — без задержки.
 */
export default function Faq({ items, title }: { items: FaqItem[]; title: DictKey }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq-block" aria-labelledby="faq-title">
      <h2 className="faq-block__title" id="faq-title">
        {t(title)}
      </h2>

      <ul className="faq-list">
        {items.map((item, index) => {
          const isOpen = open === index;
          return (
            <li key={item.q} className={"faq-row" + (isOpen ? " is-open" : "")}>
              <button
                type="button"
                className="faq-row__button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="faq-row__q">{t(item.q)}</span>
                <span className="faq-row__icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 16 16">
                    <path
                      d="M3 8h10M8 3v10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>

              <div className="faq-row__panel">
                <div className="faq-row__inner">
                  <p>{t(item.a)}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
