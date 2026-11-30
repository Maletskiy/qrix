/**
 * Число как на triis.ru: каждая цифра — барабан, который прокручивается.
 *
 * Слоты 0–9 стоят вертикальной лентой в окне высотой в один знак, смена
 * значения двигает ленту на нужную цифру. Переводы строки не участвуют:
 * разделители («.», пробелы) выводятся статично.
 */
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function AnimatedNumber({
  value,
  decimals = 2,
  className,
}: {
  /** Значение в центах: 4800 → «48.00». */
  value: number;
  decimals?: number;
  className?: string;
}) {
  const text = (value / 100).toFixed(decimals);

  return (
    <span className={"roll" + (className ? ` ${className}` : "")} aria-label={text}>
      {[...text].map((char, index) =>
        char >= "0" && char <= "9" ? (
          <span className="roll__digit" key={index} aria-hidden="true">
            <span
              className="roll__strip"
              style={{ transform: `translateY(-${char}em)` }}
            >
              {DIGITS.map((digit) => (
                <span className="roll__slot" key={digit}>
                  {digit}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span className="roll__static" key={index} aria-hidden="true">
            {char}
          </span>
        )
      )}
    </span>
  );
}
