/**
 * Штрихкоды: линейные форматы через JsBarcode.
 *
 * Почему JsBarcode: MIT, рисует в SVG настоящими прямоугольниками, а не
 * картинкой, и умеет сам считать контрольные цифры у EAN и UPC. Всё, что
 * делает браузер, — держит SVG в превью и отдаёт его на экспорт; сервер
 * для штрихкодов не нужен.
 *
 * Форматов у JsBarcode больше, чем здесь; в список попали те, что реально
 * печатают: товарный учёт, склад, логистика, библиотеки.
 */
import JsBarcode from "jsbarcode";
import type { DictKey } from "./i18n/ru";

const NS = "http://www.w3.org/2000/svg";

export type BarcodeFormat =
  | "CODE128"
  | "CODE128C"
  | "CODE39"
  | "CODE93"
  | "EAN13"
  | "EAN8"
  | "EAN5"
  | "EAN2"
  | "UPC"
  | "UPCE"
  | "ITF14"
  | "ITF"
  | "MSI"
  | "pharmacode"
  | "codabar";

export type BarcodeMeta = {
  value: BarcodeFormat;
  label: string;
  /** Что вводить: подсказка под полем. */
  hintKey: DictKey;
  placeholder: string;
  /** Группа для быстрых чипов: товары, логистика, прочее. */
  group: "retail" | "logistics" | "other";
};

/** Список форматов: порядок важен, популярные сверху. */
export const BARCODE_FORMATS: BarcodeMeta[] = [
  {
    value: "CODE128",
    label: "Code 128",
    hintKey: "bc.hint.code128",
    placeholder: "QRIX-2026-001",
    group: "other",
  },
  {
    value: "EAN13",
    label: "EAN-13",
    hintKey: "bc.hint.ean13",
    placeholder: "460123456789",
    group: "retail",
  },
  {
    value: "UPC",
    label: "UPC-A",
    hintKey: "bc.hint.upca",
    placeholder: "01234567890",
    group: "retail",
  },
  {
    value: "EAN8",
    label: "EAN-8",
    hintKey: "bc.hint.ean8",
    placeholder: "4601234",
    group: "retail",
  },
  {
    value: "CODE39",
    label: "Code 39",
    hintKey: "bc.hint.code39",
    placeholder: "QRIX-2026",
    group: "other",
  },
  {
    value: "CODE93",
    label: "Code 93",
    hintKey: "bc.hint.code93",
    placeholder: "QRIX93",
    group: "other",
  },
  {
    value: "CODE128C",
    label: "Code 128 C",
    hintKey: "bc.hint.code128c",
    placeholder: "460123456789",
    group: "logistics",
  },
  {
    value: "ITF14",
    label: "ITF-14",
    hintKey: "bc.hint.itf14",
    placeholder: "1460123456789",
    group: "logistics",
  },
  {
    value: "ITF",
    label: "ITF",
    hintKey: "bc.hint.itf",
    placeholder: "12345678",
    group: "logistics",
  },
  {
    value: "UPCE",
    label: "UPC-E",
    hintKey: "bc.hint.upce",
    placeholder: "012345",
    group: "retail",
  },
  {
    value: "EAN5",
    label: "EAN-5",
    hintKey: "bc.hint.ean5",
    placeholder: "12345",
    group: "retail",
  },
  {
    value: "EAN2",
    label: "EAN-2",
    hintKey: "bc.hint.ean2",
    placeholder: "12",
    group: "retail",
  },
  {
    value: "MSI",
    label: "MSI",
    hintKey: "bc.hint.msi",
    placeholder: "1234567890",
    group: "other",
  },
  {
    value: "codabar",
    label: "Codabar",
    hintKey: "bc.hint.codabar",
    placeholder: "A123456A",
    group: "other",
  },
  {
    value: "pharmacode",
    label: "Pharmacode",
    hintKey: "bc.hint.pharmacode",
    placeholder: "1234",
    group: "other",
  },
];

export type BarcodeError = { key: DictKey; vars?: Record<string, string> };

export type BarcodeOptions = {
  format: BarcodeFormat;
  value: string;
  /** Ширина одного модуля, px */
  barWidth: number;
  /** Высота штрихов, px */
  height: number;
  /** Поле вокруг кода, px */
  margin: number;
  showText: boolean;
  color: string;
  background: string;
  transparent: boolean;
};

export type BarcodeResult =
  | { ok: true; svg: string; width: number; height: number }
  | { ok: false; error: BarcodeError };

/** Контрольная цифра EAN/UPC: считается по весам 3 и 1 с конца. */
export function checksumDigit(digits: string): number {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    const digit = Number(digits[digits.length - 1 - i]);
    sum += digit * (i % 2 === 0 ? 3 : 1);
  }
  return (10 - (sum % 10)) % 10;
}

/**
 * Проверка ввода до JsBarcode: он бросает исключения с техническим текстом,
 * а человеку нужно объяснение на его языке.
 */
export function validateValue(format: BarcodeFormat, raw: string): BarcodeError | null {
  const value = raw.trim();
  if (!value) return { key: "bc.errEmpty" };

  // значения в ошибках — только цифры и знаки: их не надо переводить,
  // фразу вокруг собирает словарь
  const digits = () => ({ key: "bc.errDigits" as DictKey });
  const length = (list: string) => ({ key: "bc.errLength" as DictKey, vars: { list } });
  const even = () => ({ key: "bc.errEven" as DictKey });

  if (format === "CODE128") {
    // Code 128 держит печатный ASCII; кириллицу не поддерживает ни один сканер
    if (/[^\x20-\x7E]/.test(value)) return { key: "bc.errCharset" };
    return null;
  }

  if (format === "CODE128C") {
    if (!/^\d+$/.test(value)) return digits();
    if (value.length % 2 !== 0) return even();
    return null;
  }

  if (format === "CODE39") {
    if (!/^[0-9A-Z\-. $/+%]+$/.test(value.toUpperCase())) return { key: "bc.errCharset" };
    return null;
  }

  if (format === "CODE93") {
    if (!/^[0-9A-Z\-. $/+%]+$/.test(value.toUpperCase())) return { key: "bc.errCharset" };
    return null;
  }

  if (format === "EAN13") {
    if (!/^\d+$/.test(value)) return digits();
    if (value.length !== 12 && value.length !== 13) return length("12/13");
    if (value.length === 13 && checksumDigit(value.slice(0, 12)) !== Number(value[12])) {
      return { key: "bc.errChecksum" };
    }
    return null;
  }

  if (format === "EAN8") {
    if (!/^\d+$/.test(value)) return digits();
    if (value.length !== 7 && value.length !== 8) return length("7/8");
    if (value.length === 8 && checksumDigit(value.slice(0, 7)) !== Number(value[7])) {
      return { key: "bc.errChecksum" };
    }
    return null;
  }

  if (format === "UPC") {
    if (!/^\d+$/.test(value)) return digits();
    if (value.length !== 11 && value.length !== 12) return length("11/12");
    if (value.length === 12 && checksumDigit(value.slice(0, 11)) !== Number(value[11])) {
      return { key: "bc.errChecksum" };
    }
    return null;
  }

  if (format === "EAN5") {
    if (!/^\d{5}$/.test(value)) return length("5");
    return null;
  }

  if (format === "EAN2") {
    if (!/^\d{2}$/.test(value)) return length("2");
    return null;
  }

  if (format === "UPCE") {
    if (!/^\d{6,8}$/.test(value)) return digits();
    return null;
  }

  if (format === "ITF14") {
    if (!/^\d+$/.test(value)) return digits();
    if (value.length !== 13 && value.length !== 14) return length("13/14");
    return null;
  }

  if (format === "ITF") {
    if (!/^\d+$/.test(value)) return digits();
    if (value.length % 2 !== 0) return even();
    return null;
  }

  if (format === "MSI") {
    if (!/^\d+$/.test(value)) return digits();
    return null;
  }

  if (format === "codabar") {
    if (!/^[0-9\-$:/.+A-D]+$/.test(value.toUpperCase())) return { key: "bc.errCharset" };
    return null;
  }

  if (format === "pharmacode") {
    if (!/^\d+$/.test(value)) return digits();
    const number = Number(value);
    if (number < 3 || number > 131070) {
      return { key: "bc.errRange", vars: { min: "3", max: "131070" } };
    }
    return null;
  }

  return null;
}

/**
 * Рисует штрихкод в строку SVG.
 *
 * JsBarcode создаёт элементы в отдельном документе: сериализуем готовое
 * дерево, чтобы дальше работать с ним как с обычной картинкой — отдавать
 * на превью, скачивать и растрировать в PNG.
 */
export function renderBarcode(options: BarcodeOptions): BarcodeResult {
  const invalid = validateValue(options.format, options.value);
  if (invalid) return { ok: false, error: invalid };

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("xmlns", NS);

  try {
    JsBarcode(svg, options.value.trim(), {
      format: options.format,
      width: options.barWidth,
      height: options.height,
      margin: options.margin,
      displayValue: options.showText,
      fontSize: 18,
      font: "Google Sans, -apple-system, sans-serif",
      textMargin: 4,
      lineColor: options.color,
      background: options.transparent ? "transparent" : options.background,
    });
  } catch {
    return { ok: false, error: { key: "bc.errFormat" } };
  }

  const width = Number(svg.getAttribute("width") ?? 0);
  const height = Number(svg.getAttribute("height") ?? 0);

  return {
    ok: true,
    svg: new XMLSerializer().serializeToString(svg),
    width,
    height,
  };
}

/** Размеры в пикселях у форматов с фиксированной длиной — для подсказки. */
export const BARCODE_GROUPS: { value: BarcodeMeta["group"]; labelKey: DictKey }[] = [
  { value: "retail", labelKey: "bc.groupRetail" },
  { value: "logistics", labelKey: "bc.groupLogistics" },
  { value: "other", labelKey: "bc.groupOther" },
];
