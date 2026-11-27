import { useEffect, useRef, useState } from "react";

/**
 * Отрезок, который бежит по периметру плашки.
 *
 * Цвет должен меняться вдоль линии, а градиенты в SVG и canvas считаются по
 * прямой в координатах холста — вдоль пути они не умеют. Поэтому отрезок
 * режется только на углах: на каждом куске (прямая сторона или дуга) цвет
 * задаётся линейным градиентом вдоль куска. Кусков максимум четыре, и на
 * стыках оба градиента считают один и тот же цвет — шва не видно.
 *
 * Мелкая нарезка (или радиальный градиент) не годится: на короткой боковой
 * стороне цвет не успевал погаснуть, а на стыках появлялись точки.
 */

type Seg =
  | { kind: "line"; x0: number; y0: number; x1: number; y1: number; len: number }
  | { kind: "arc"; cx: number; cy: number; r: number; a0: number; a1: number; len: number };

type Geometry = {
  d: string;
  perimeter: number;
  pointAt: (s: number) => [number, number];
  /** Точки разреза внутри диапазона: середины дуг, где касательная одна. */
  splits: (from: number, to: number) => number[];
  /** Непрерывный кусок пути. */
  slice: (from: number, length: number) => string;
};

/** Длина светящегося отрезка как доля периметра. */
const SHARE = 0.24;
/**
 * Доля короткой стороны, которую может занять отрезок.
 * Длиннее — и на боковой стороне он перекрывает её целиком, поэтому
 * затухание в прозрачность там просто некуда показать.
 */
const FIT = 2;
/** Полный обход плашки. */
const DURATION = 16500;
/** Точек в градиенте куска: больше — точнее профиль затухания. */
const STOPS = 5;

const LIME = [209, 254, 23] as const;
const WHITE = [255, 255, 255] as const;

export default function BannerRing() {
  const box = useRef<HTMLDivElement | null>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const grads = useRef<(SVGLinearGradientElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0, radius: 16 });
  const [uid] = useState(() => Math.random().toString(36).slice(2, 9));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const parent = el.parentElement;
      const radius = parent ? parseFloat(getComputedStyle(parent).borderTopLeftRadius) || 16 : 16;
      setSize({ w: Math.round(rect.width), h: Math.round(rect.height), radius });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, []);

  const geometry = size.w > 0 ? buildGeometry(size.w, size.h, size.radius, 1) : null;
  const length = geometry
    ? Math.max(90, Math.min(geometry.perimeter * SHARE, size.h * FIT, 520))
    : 0;

  useEffect(() => {
    if (!geometry) return;

    const paint = (progress: number) => {
      const start = progress * geometry.perimeter - length / 2;
      const edges = [start, ...geometry.splits(start, start + length), start + length];

      for (let i = 0; i < paths.current.length; i++) {
        const path = paths.current[i];
        const grad = grads.current[i];

        // кусков не больше, чем пар границ
        const from = edges[i];
        const to = edges[i + 1];
        if (!path || !grad || from === undefined || to === undefined) {
          if (path) path.setAttribute("d", "");
          continue;
        }

        path.setAttribute("d", geometry.slice(from, to - from));

        const [x1, y1] = geometry.pointAt(from);
        const [x2, y2] = geometry.pointAt(to);
        grad.setAttribute("x1", String(x1));
        grad.setAttribute("y1", String(y1));
        grad.setAttribute("x2", String(x2));
        grad.setAttribute("y2", String(y2));

        // цвет на каждом стопе считается по положению вдоль всего отрезка
        const stops = grad.children;
        for (let k = 0; k < stops.length; k++) {
          const f = k / (STOPS - 1);
          const t = (from + (to - from) * f - start) / length;
          const [color, alpha] = colorAt(t);
          stops[k].setAttribute("stop-color", color);
          stops[k].setAttribute("stop-opacity", alpha.toFixed(3));
        }
      }
    };

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) {
      paint(0.25);
      return;
    }

    let raf = 0;
    let started = 0;
    let visible = true;
    const tick = (now: number) => {
      if (!started) started = now;
      if (visible) paint(((now - started) % DURATION) / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // вне экрана кадры не тратим
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(box.current as Element);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [geometry, length]);

  return (
    <div className="dyn-banner__ring" ref={box} aria-hidden="true">
      {geometry ? (
        <svg width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} fill="none">
          <defs>
            {Array.from({ length: STOPS_MAX }, (_, i) => (
              <linearGradient
                key={i}
                id={`ring-${uid}-${i}`}
                ref={(node) => {
                  grads.current[i] = node;
                }}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="10"
                y2="0"
              >
                {Array.from({ length: STOPS }, (_, k) => (
                  <stop key={k} offset={`${(k / (STOPS - 1)) * 100}%`} stopColor="#d1fe17" stopOpacity="1" />
                ))}
              </linearGradient>
            ))}
          </defs>

          {/* тихая рамка: видно весь контур */}
          <path d={geometry.d} stroke="rgba(209, 254, 23, 0.18)" strokeWidth="1" />

          {/* бегущий отрезок, разбитый только по углам */}
          <g className="dyn-banner__comet">
            {Array.from({ length: STOPS_MAX }, (_, i) => (
              <path
                key={i}
                ref={(node) => {
                  paths.current[i] = node;
                }}
                stroke={`url(#ring-${uid}-${i})`}
                strokeWidth="1.5"
                strokeLinecap="butt"
              />
            ))}
          </g>
        </svg>
      ) : null}
    </div>
  );
}

/** Максимум кусков: отрезок может пересечь не больше четырёх сегментов. */
const STOPS_MAX = 4;

/**
 * Цвет и прозрачность в точке t по длине отрезка (0 — хвост, 1 — голова).
 *
 * Профиль как в исходном градиенте: прозрачный лайм, лайм, белая середина,
 * снова лайм и прозрачность. Затухание занимает по 22% с каждого края,
 * середина — сплошная.
 */
function colorAt(t: number): [string, number] {
  const clamped = Math.min(1, Math.max(0, t));
  const edge = Math.min(clamped, 1 - clamped) / 0.22;
  const alpha = Math.min(1, edge);

  // белая сердцевина в центральных 56%
  const core = Math.max(0, 1 - Math.abs(clamped - 0.5) / 0.28);
  const whiteness = core ** 1.6;

  const mix = (a: number, b: number) => Math.round(a + (b - a) * whiteness);
  const hex = (v: number) => v.toString(16).padStart(2, "0");
  return [
    `#${hex(mix(LIME[0], WHITE[0]))}${hex(mix(LIME[1], WHITE[1]))}${hex(mix(LIME[2], WHITE[2]))}`,
    alpha,
  ];
}

/** Скруглённый прямоугольник по часовой стрелке и обход его пути. */
function buildGeometry(w: number, h: number, radius: number, inset: number): Geometry {
  const x = inset;
  const y = inset;
  const W = Math.max(0, w - inset * 2);
  const H = Math.max(0, h - inset * 2);
  const r = Math.max(0, Math.min(radius, W / 2, H / 2));

  const half = Math.PI / 2;
  const arcLen = (Math.PI * r) / 2;

  const segs: Seg[] = [
    { kind: "line", x0: x + r, y0: y, x1: x + W - r, y1: y, len: Math.max(0, W - 2 * r) },
    { kind: "arc", cx: x + W - r, cy: y + r, r, a0: -half, a1: 0, len: arcLen },
    { kind: "line", x0: x + W, y0: y + r, x1: x + W, y1: y + H - r, len: Math.max(0, H - 2 * r) },
    { kind: "arc", cx: x + W - r, cy: y + H - r, r, a0: 0, a1: half, len: arcLen },
    { kind: "line", x0: x + W - r, y0: y + H, x1: x + r, y1: y + H, len: Math.max(0, W - 2 * r) },
    { kind: "arc", cx: x + r, cy: y + H - r, r, a0: half, a1: Math.PI, len: arcLen },
    { kind: "line", x0: x, y0: y + H - r, x1: x, y1: y + r, len: Math.max(0, H - 2 * r) },
    { kind: "arc", cx: x + r, cy: y + r, r, a0: Math.PI, a1: Math.PI + half, len: arcLen },
  ];

  const perimeter = segs.reduce((sum, seg) => sum + seg.len, 0);

  const locate = (s: number): { index: number; local: number } => {
    let rest = ((s % perimeter) + perimeter) % perimeter;
    for (let i = 0; i < segs.length; i++) {
      if (rest <= segs[i].len || i === segs.length - 1) return { index: i, local: rest };
      rest -= segs[i].len;
    }
    return { index: 0, local: 0 };
  };

  const pointOn = (seg: Seg, local: number): [number, number] => {
    const t = seg.len === 0 ? 0 : Math.min(1, Math.max(0, local / seg.len));
    if (seg.kind === "line") {
      return [seg.x0 + (seg.x1 - seg.x0) * t, seg.y0 + (seg.y1 - seg.y0) * t];
    }
    const a = seg.a0 + (seg.a1 - seg.a0) * t;
    return [seg.cx + seg.r * Math.cos(a), seg.cy + seg.r * Math.sin(a)];
  };

  const pointAt = (s: number): [number, number] => {
    const { index, local } = locate(s);
    return pointOn(segs[index], local);
  };

  /**
   * Точки разреза внутри диапазона — середины дуг.
   *
   * Резать ровно на углу нельзя: два торца встречаются под 90°, и на стыке
   * появляется точка. В середине дуги касательная непрерывна, поэтому торцы
   * совпадают идеально и шва не видно.
   */
  const splits = (from: number, to: number): number[] => {
    const out: number[] = [];
    const laps = Math.ceil((to - from) / perimeter) + 1;
    const base = Math.floor(from / perimeter) * perimeter;

    for (let lap = 0; lap <= laps; lap++) {
      let edge = base + lap * perimeter;
      for (const seg of segs) {
        if (seg.kind === "arc") {
          const mid = edge + seg.len / 2;
          if (mid > from && mid < to) out.push(mid);
        }
        edge += seg.len;
      }
    }

    return out.sort((a, b) => a - b).slice(0, STOPS_MAX - 1);
  };

  /** Непрерывный кусок пути без промежуточных M. */
  const slice = (from: number, len: number): string => {
    let remaining = Math.min(Math.max(len, 0), perimeter);
    if (remaining <= 0.01) return "";

    let { index, local } = locate(from);
    const [sx, sy] = pointOn(segs[index], local);
    const out: string[] = [`M${round(sx)} ${round(sy)}`];

    while (remaining > 0.01) {
      const seg = segs[index];
      const take = Math.min(seg.len - local, remaining);

      if (seg.kind === "arc") {
        const [px, py] = pointOn(seg, local + take);
        out.push(`A${round(seg.r)} ${round(seg.r)} 0 0 1 ${round(px)} ${round(py)}`);
      } else {
        const t = seg.len === 0 ? 0 : (local + take) / seg.len;
        const px = seg.x0 + (seg.x1 - seg.x0) * t;
        const py = seg.y0 + (seg.y1 - seg.y0) * t;
        out.push(`L${round(px)} ${round(py)}`);
      }

      remaining -= take;
      index = (index + 1) % segs.length;
      local = 0;
    }

    return out.join(" ");
  };

  const d = [
    `M${x + r} ${y}`,
    `H${x + W - r}`,
    `A${r} ${r} 0 0 1 ${x + W} ${y + r}`,
    `V${y + H - r}`,
    `A${r} ${r} 0 0 1 ${x + W - r} ${y + H}`,
    `H${x + r}`,
    `A${r} ${r} 0 0 1 ${x} ${y + H - r}`,
    `V${y + r}`,
    `A${r} ${r} 0 0 1 ${x + r} ${y}`,
    "Z",
  ].join(" ");

  return { d, perimeter, pointAt, splits, slice };
}

const round = (value: number): number => Math.round(value * 100) / 100;
