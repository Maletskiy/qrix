import { useEffect, useRef, useState } from "react";

/**
 * Число, которое плавно пересчитывается при смене значения.
 *
 * Нужно для цен: при переключении «месяц / год» цифра не подменяется
 * скачком, а перетекает от старой к новой. При reduced-motion значение
 * ставится сразу.
 */
export default function AnimatedNumber({
  value,
  decimals = 2,
  duration = 420,
  className,
}: {
  /** Значение в центах. */
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce || duration <= 0) {
      setShown(value);
      from.current = value;
      return;
    }

    const begin = from.current;
    if (begin === value) return;

    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(begin + (value - begin) * eased);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        from.current = value;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {(shown / 100).toFixed(decimals)}
    </span>
  );
}
