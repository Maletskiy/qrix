/**
 * Проверки штрихкодов без браузера: правила ввода и контрольные цифры.
 *
 * Саму отрисовку проверяет браузерный тест (JsBarcode требует DOM), а вот
 * валидация и арифметика контрольных цифр живут отдельно и проверяются здесь.
 *
 *   npm run check:barcode
 */
import { checksumDigit, validateValue, type BarcodeFormat } from "../src/lib/barcode";

let passed = 0;
const failures: string[] = [];

function check(name: string, ok: boolean, detail = ""): void {
  if (ok) {
    passed += 1;
    return;
  }
  failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
}

function expectsError(format: BarcodeFormat, value: string, expected: string | null): void {
  const error = validateValue(format, value);
  const actual = error?.key ?? null;
  check(
    `${format} «${value || "пусто"}» → ${expected ?? "ok"}`,
    actual === expected,
    `получили ${actual ?? "ok"}`
  );
}

// --- контрольная цифра: эталонные примеры из спецификаций ---
check("EAN-13 460123456789 → 3", checksumDigit("460123456789") === 3);
check("EAN-13 400638133393 → 1", checksumDigit("400638133393") === 1);
check("EAN-8 4601234 → 0", checksumDigit("4601234") === 0);
check("UPC 01234567890 → 5", checksumDigit("01234567890") === 5);

// --- пустое значение ---
expectsError("CODE128", "", "bc.errEmpty");
expectsError("EAN13", "   ", "bc.errEmpty");

// --- Code 128 ---
expectsError("CODE128", "QRIX-2026-001", null);
expectsError("CODE128", "Привет", "bc.errCharset");

// --- Code 128 C: только чётное число цифр ---
expectsError("CODE128C", "460123456789", null);
expectsError("CODE128C", "46012345678", "bc.errEven");
expectsError("CODE128C", "46A1", "bc.errDigits");

// --- EAN-13 ---
expectsError("EAN13", "460123456789", null);
expectsError("EAN13", "4601234567893", null);
expectsError("EAN13", "4601234567891", "bc.errChecksum");
expectsError("EAN13", "460123", "bc.errLength");
expectsError("EAN13", "46012A456789", "bc.errDigits");

// --- UPC-A ---
expectsError("UPC", "01234567890", null);
expectsError("UPC", "012345678905", null);
expectsError("UPC", "012345678901", "bc.errChecksum");
expectsError("UPC", "1234", "bc.errLength");

// --- EAN-8 / EAN-5 / EAN-2 ---
expectsError("EAN8", "4601234", null);
expectsError("EAN8", "46012340", null);
expectsError("EAN5", "12345", null);
expectsError("EAN5", "1234", "bc.errLength");
expectsError("EAN2", "12", null);
expectsError("EAN2", "1", "bc.errLength");

// --- ITF ---
expectsError("ITF14", "1460123456789", null);
expectsError("ITF14", "14601234567890", null);
expectsError("ITF14", "123", "bc.errLength");
expectsError("ITF", "12345678", null);
expectsError("ITF", "1234567", "bc.errEven");

// --- Code 39 / 93: только верхний регистр и разрешённые знаки ---
expectsError("CODE39", "QRIX-2026", null);
expectsError("CODE39", "QRIX-2026!", "bc.errCharset");
expectsError("CODE93", "QRIX93", null);
expectsError("CODE93", "QRIX_93", "bc.errCharset");

// --- MSI, Codabar, Pharmacode ---
expectsError("MSI", "1234567890", null);
expectsError("MSI", "12AB", "bc.errDigits");
expectsError("codabar", "A123456A", null);
expectsError("codabar", "A1234A!", "bc.errCharset");
expectsError("pharmacode", "1234", null);
expectsError("pharmacode", "2", "bc.errRange");
expectsError("pharmacode", "131071", "bc.errRange");

console.log(failures.length ? failures.map((f) => `✗ ${f}`).join("\n") : "");
console.log(`\nПройдено: ${passed}. Провалов: ${failures.length}.`);
if (failures.length) process.exitCode = 1;
