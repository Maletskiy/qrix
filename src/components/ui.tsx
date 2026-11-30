import { useEffect, useRef, useState } from "react";
import type {
  ChangeEvent,
  RefObject,
  InputHTMLAttributes,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";
import type { Option } from "../lib/styles";
import { t } from "../lib/i18n";
import { readClipboard } from "../lib/export";
import ColorPicker from "./ColorPicker";
import SquishSwitch from "./SquishSwitch";

/** Ряд иконок с подсказкой при наведении. */
export function IconPicker<T extends string>({
  value,
  options,
  onChange,
  render,
}: {
  value: T;
  options: Option<T>[];
  onChange: (v: T) => void;
  render: (v: T) => ReactNode;
}) {
  return (
    <div className="icon-picker">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={
            "icon-btn" +
            (o.value === value ? " is-active" : "") +
            (o.risky ? " is-risky" : "")
          }
          onClick={() => onChange(o.value)}
          data-tip={t(o.labelKey)}
          aria-label={t(o.labelKey)}
        >
          {render(o.value)}
        </button>
      ))}
    </div>
  );
}

/** Шеврон для сворачиваемых секций. */
function Chevron() {
  return (
    <svg className="section__chevron" width="1.1em" height="1.1em" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Section({
  title,
  hint,
  children,
  aside,
  collapsible = false,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
  aside?: ReactNode;
  /** на телефоне заголовок становится кнопкой сворачивания */
  collapsible?: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [animating, setAnimating] = useState(false);
  const collapsed = collapsible && !open;

  const toggle = () => {
    setAnimating(true);
    setOpen((was) => !was);
    window.setTimeout(() => setAnimating(false), 360);
  };

  return (
    <section
      className={
        "section" +
        (collapsible ? " section--collapsible" : "") +
        (collapsed ? " is-collapsed" : "") +
        (animating ? " is-animating" : "")
      }
    >
      <header className="section__head">
        {collapsible ? (
          <button
            type="button"
            className="section__toggle"
            aria-expanded={open}
            onClick={toggle}
          >
            <h2 className="section__title">{title}</h2>
            <Chevron />
          </button>
        ) : (
          <div>
            <h2 className="section__title">{title}</h2>
          </div>
        )}
        {aside}
      </header>
      {/* grid-template-rows 1fr → 0fr даёт плавное сворачивание при auto-высоте */}
      <div className="section__body-wrap">
        <div className="section__body-clip">
          <div className="section__body">
            {collapsible && hint ? <p className="section__hint section__hint--inside">{hint}</p> : null}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Плавно меняет высоту под содержимое: при смене табов контент подменяется,
 * и без этого блок прыгает. Высота анимируется, содержимое подрезается только
 * на время анимации — иначе обрезались бы выпадающие палитры.
 */
export function AutoHeight({ children }: { children: ReactNode }) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    let timer: number | undefined;
    const sync = () => {
      const next = el.getBoundingClientRect().height;
      setHeight((prev) => {
        if (prev !== undefined && Math.abs(prev - next) > 0.5) {
          setAnimating(true);
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(() => setAnimating(false), 340);
        }
        return next;
      });
    };

    const observer = new ResizeObserver(sync);
    observer.observe(el);
    sync();
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className={"auto-height" + (animating ? " is-animating" : "")}
      style={height === undefined ? undefined : { height }}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

/** Крестик «очистить» внутри поля: виден по фокусу, если есть содержимое. */
function ClearButton({ onClear }: { onClear: () => void }) {
  return (
    <button
      type="button"
      className="input-wrap__clear"
      aria-label={t("field.clear")}
      title={t("field.clear")}
      /* не даём полю потерять фокус до клика */
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClear}
    >
      <svg width="0.6em" height="0.6em" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

/** Текстовое поле с крестиком очистки. */
export function ClearableInput({
  value,
  onChange,
  onFocus,
  onBlur,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { value: string; onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void }) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  return (
    <span className="input-wrap">
      <input
        {...rest}
        value={value}
        onChange={onChange}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
      />
      {focused && filled && (
        <ClearButton onClear={() => onChange({ target: { value: "" } } as never)} />
      )}
    </span>
  );
}

/** То же для многострочного поля. */
export function ClearableTextarea({
  value,
  onChange,
  onFocus,
  onBlur,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string; onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void }) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  return (
    <span className="input-wrap input-wrap--area">
      <textarea
        {...rest}
        value={value}
        onChange={onChange}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
      />
      {focused && filled && (
        <ClearButton onClear={() => onChange({ target: { value: "" } } as never)} />
      )}
    </span>
  );
}

/** Галочка для подтверждения вставки. */
function CheckMark() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20 6L9 17l-5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Кнопка «Вставить»: подставляет текст из буфера обмена в поле. */
export function PasteButton({ onValue }: { onValue: (text: string) => void }) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  // на секунду показываем подтверждение — чтобы нажатие было заметно
  const [done, setDone] = useState(false);
  const doneTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (doneTimer.current) window.clearTimeout(doneTimer.current);
    };
  }, []);

  const fieldInput = () =>
    btnRef.current?.closest(".field")?.querySelector("input, textarea") as
      | HTMLInputElement
      | HTMLTextAreaElement
      | null;

  const paste = async () => {
    const text = await readClipboard();

    if (text) {
      onValue(text.trim());
      // фокус нужен, чтобы поле показало полный вид значения, а не сокращённый
      fieldInput()?.focus();

      setDone(true);
      if (doneTimer.current) window.clearTimeout(doneTimer.current);
      doneTimer.current = window.setTimeout(() => setDone(false), 1200);
      return;
    }

    // Браузер не дал прочитать буфер (iOS всегда спрашивает разрешение на это).
    // Ставим курсор и выделяем содержимое: системная «Вставить» заменит его целиком.
    const input = fieldInput();
    input?.focus();
    input?.select();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      className={"field__paste" + (done ? " is-done" : "")}
      onClick={paste}
      aria-live="polite"
    >
      {done ? (
        <>
          <CheckMark />
          {t("field.pasted")}
        </>
      ) : (
        t("field.paste")
      )}
    </button>
  );
}

export function Field({
  label,
  hint,
  action,
  children,
}: {
  label: string;
  hint?: string;
  /** кнопка справа от заголовка поля */
  action?: ReactNode;
  children: ReactNode;
}) {
  // Поле с кнопкой действия не оборачиваем в <label>: кнопка внутри метки
  // становится её контролом, и браузер подсвечивает её как :hover, когда
  // курсор находится в любой точке поля (а клик по тексту нажимал бы кнопку).
  const Tag = action ? "div" : "label";

  return (
    <Tag className="field">
      {action ? (
        <span className="field__head">
          <span className="field__label">{label}</span>
          {action}
        </span>
      ) : (
        <span className="field__label">{label}</span>
      )}
      {children}
      {hint ? <span className="field__hint">{hint}</span> : null}
    </Tag>
  );
}

/**
 * Позиция и ширина активного элемента внутри контейнера — для скользящей
 * подложки. Пересчитывается при смене активного значения и ресайзе.
 */
export type ThumbBox = { left: number; top: number; width: number; height: number };

export function useSlidingThumb(
  ref: RefObject<HTMLElement | null>,
  activeSelector: string,
  deps: unknown[]
): ThumbBox | null {
  const [thumb, setThumb] = useState<ThumbBox | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const active = el.querySelector<HTMLElement>(activeSelector);
      if (!active) {
        setThumb(null);
        return;
      }
      // считаем от рамки контейнера: у многострочных вариантов активный
      // элемент стоит в своём ряду, и плашка должна совпадать с ним
      const box = el.getBoundingClientRect();
      const item = active.getBoundingClientRect();
      setThumb({
        left: item.left - box.left - el.clientLeft,
        top: item.top - box.top - el.clientTop,
        width: item.width,
        height: item.height,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return thumb;
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  columns,
  wrap,
  stack,
  dense,
  className,
}: {
  value: T;
  options: { value: T; label: ReactNode; title?: string }[];
  onChange: (v: T) => void;
  columns?: number;
  wrap?: boolean;
  /** на узких экранах переключатель становится вертикальным */
  stack?: boolean;
  /** плотный вариант для длинных списков: мельче шрифт, уже отступы */
  dense?: boolean;
  /** дополнительный класс на контейнер: точечные правки на странице */
  className?: string;
}) {
  // Подложка переезжает под активный таб: меряем его позицию и ширину.
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumb = useSlidingThumb(trackRef, ".segmented__item.is-active", [
    value,
    options.length,
    wrap,
    stack,
    columns,
  ]);

  return (
    <div
      ref={trackRef}
      className={
        "segmented" +
        (wrap ? " segmented--wrap" : "") +
        (stack ? " segmented--stack" : "") +
        (dense ? " segmented--dense" : "") +
        (className ? ` ${className}` : "")
      }
      style={
        columns && !wrap
          ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
          : undefined
      }
    >
      {thumb && (
        <span
          className="segmented__thumb"
          aria-hidden="true"
          style={{
            transform: `translate(${thumb.left}px, ${thumb.top}px)`,
            width: thumb.width,
            height: thumb.height,
          }}
        />
      )}
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          title={o.title}
          className={"segmented__item" + (o.value === value ? " is-active" : "")}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Деления внутри слайдера — каждые 10% (как в reactbits scrubber). */
const TICKS = [10, 20, 30, 40, 50, 60, 70, 80, 90];

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  suffix,
  hint,
}: {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  /** единица измерения: строка или функция от значения — для склонений */
  suffix?: string | ((value: number) => string);
  hint?: string;
}) {
  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
  const [active, setActive] = useState(false);
  const suffixText = typeof suffix === "function" ? suffix(value) : suffix;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  // Считаем значение по координате пальца/курсора: на мобилке это даёт
  // привычное «нажал и тянешь», а не только тап по точке.
  const valueFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return value;
    const rect = el.getBoundingClientRect();
    const ratio = rect.width > 0 ? (clientX - rect.left) / rect.width : 0;
    const raw = min + Math.min(1, Math.max(0, ratio)) * (max - min);
    const stepped = Math.round((raw - min) / step) * step + min;
    return Math.min(max, Math.max(min, Number(stepped.toFixed(4))));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    onChange(valueFromClientX(e.clientX));
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    onChange(valueFromClientX(e.clientX));
  };

  const stopDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    setActive(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="scrubber">
      <div
        className="scrubber__track"
        ref={trackRef}
        data-active={active}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        <div className="scrubber__fill" style={{ width: `${percent}%` }} />
        <div className="scrubber__ticks" aria-hidden="true">
          {TICKS.map((p) => (
            <div key={p} className="scrubber__tick" style={{ left: `${p}%` }} />
          ))}
        </div>
        <div className="scrubber__thumb-wrap" style={{ left: `${percent}%` }}>
          <div className="scrubber__thumb" />
        </div>
        {label ? <div className="scrubber__label">{label}</div> : null}
        <div className="scrubber__value">
          {value}
          {suffixText ? ` ${suffixText}` : ""}
        </div>
        <input
          className="scrubber__input"
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>
      {hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  );
}

export function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => setDraft(value), [value]);

  useEffect(() => {
    if (!open) return;
    // pointerdown вместо mousedown: на телефоне тап не всегда рождает mousedown,
    // из-за чего палитра могла остаться открытой
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const commitDraft = (raw: string) => {
    setDraft(raw);
    const clean = raw.trim().replace(/^#?/, "#");
    if (/^#[0-9a-fA-F]{6}$/.test(clean)) onChange(clean.toLowerCase());
  };

  return (
    <div className="color" ref={wrapRef}>
      <span className="field__label">{label}</span>
      <div className="color__control">
        <button
          type="button"
          className={"color__swatch" + (open ? " is-open" : "")}
          style={{ backgroundColor: value }}
          onClick={() => setOpen((wasOpen) => !wasOpen)}
          aria-label={t("aria.openPalette", { label })}
          aria-expanded={open}
          title={value}
        />
        <input
          className="input input--mono color__hex"
          value={draft}
          spellCheck={false}
          maxLength={7}
          aria-label={label}
          onChange={(e) => commitDraft(e.target.value)}
          onBlur={() => setDraft(value)}
        />
      </div>
      {open && <ColorPicker value={value} onChange={onChange} />}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  // Переключение идёт ровно одним путём — по завершении нажатия на строку.
  // Сам SquishSwitch сделан чисто визуальным (`pointer-events: none`): его
  // вендорный обработчик переключает состояние на pointerup, и на тач-
  // устройствах этот путь накладывался на обработчик строки (или терялся
  // вместе с задержанным click) — из-за этого тумблер подписи «не выключался».
  // Клавиатура продолжает работать: у кнопки внутри остаётся свой click.
  const press = useRef<{ x: number; y: number } | null>(null);

  return (
    <div
      className="toggle"
      onPointerDown={(e) => {
        press.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        const start = press.current;
        press.current = null;
        // жест ушёл в скролл/свайп — не переключаем
        if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) return;
        onChange(!checked);
      }}
    >
      <span className="toggle__switch">
        <SquishSwitch
          checked={checked}
          onChange={onChange}
          width={56}
          height={32}
          radius={16}
          trackColor="#15181d"
          trackOnColor="rgba(209, 254, 23, 0.12)"
          thumbColor="#3a3d41"
          thumbOnColor="#d1fe17"
          hoverScale={1.05}
          ariaLabel={label}
        />
      </span>
      <span className="toggle__text">
        <span className="toggle__label">{label}</span>
        {hint ? <span className="toggle__hint">{hint}</span> : null}
      </span>
    </div>
  );
}
