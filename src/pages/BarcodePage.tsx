import { useEffect, useMemo, useRef, useState } from "react";
import {
  BARCODE_FORMATS,
  renderBarcode,
  type BarcodeFormat,
  type BarcodeOptions,
} from "../lib/barcode";
import { copyPng, copyText, downloadBlob, downloadSvg, svgToPngBlob } from "../lib/export";
import { t } from "../lib/i18n";
import { useI18n } from "../lib/i18n/useI18n";
import { Field, Section, Slider, Toggle } from "../components/ui";

/** Во сколько раз увеличиваем PNG: печать требует больше пикселей, чем экран. */
const PNG_SCALE = 4;

type Toast = { text: string; visible: boolean };

export default function BarcodePage() {
  const { lang } = useI18n();

  const [format, setFormat] = useState<BarcodeFormat>("CODE128");
  const [value, setValue] = useState("QRIX-2026-001");
  const [barWidth, setBarWidth] = useState(2);
  const [height, setHeight] = useState(90);
  const [margin, setMargin] = useState(10);
  const [showText, setShowText] = useState(true);
  const [color, setColor] = useState("#0b0c0e");
  const [transparent, setTransparent] = useState(false);

  const [busy, setBusy] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<number | null>(null);

  const meta = useMemo(
    () => BARCODE_FORMATS.find((item) => item.value === format) ?? BARCODE_FORMATS[0],
    [format]
  );

  const options: BarcodeOptions = useMemo(
    () => ({
      format,
      value,
      barWidth,
      height,
      margin,
      showText,
      color,
      background: "#ffffff",
      transparent,
    }),
    [format, value, barWidth, height, margin, showText, color, transparent]
  );

  const result = useMemo(
    () => (value.trim() ? renderBarcode(options) : null),
    [options, value]
  );

  const errorText = useMemo(() => {
    if (!result || result.ok) return null;
    const { key, vars } = result.error;
    let text = t(key);
    for (const [name, replacement] of Object.entries(vars ?? {})) {
      text = text.replace(`{${name}}`, replacement);
    }
    return text;
  }, [result, lang]);

  const flash = (text: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ text, visible: false });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setToast({ text, visible: true }));
    });
    toastTimer.current = window.setTimeout(() => {
      setToast((cur) => (cur ? { ...cur, visible: false } : cur));
      toastTimer.current = window.setTimeout(() => setToast(null), 260);
    }, 1600);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  /** При смене формата подставляем корректный пример, если поле пустое. */
  const pickFormat = (next: BarcodeFormat) => {
    setFormat(next);
    const sample = BARCODE_FORMATS.find((item) => item.value === next);
    if (!value.trim() && sample) setValue(sample.placeholder);
  };

  const svg = result?.ok ? result.svg : "";

  const savePng = async () => {
    if (!svg) return;
    setBusy("png");
    try {
      const blob = await svgToPngBlob(svg, result!.ok ? result!.width : 600, PNG_SCALE);
      downloadBlob(blob, `qrix-${format.toLowerCase()}-${Date.now()}.png`);
      flash(t("toast.pngSaved"));
    } catch {
      flash(t("toast.pngError"));
    } finally {
      setBusy(null);
    }
  };

  const copyPngToBuffer = async () => {
    if (!svg) return;
    setBusy("copypng");
    try {
      const blob = await svgToPngBlob(svg, result!.ok ? result!.width : 600, PNG_SCALE);
      flash((await copyPng(blob)) ? t("toast.pngCopied") : t("toast.pngCopyError"));
    } catch {
      flash(t("toast.pngCopyError"));
    } finally {
      setBusy(null);
    }
  };

  return (
    <main className="layout">
      <div className="layout__controls">
        <Section title={t("bc.title")} hint={t("bc.hint")}>
          <div className="stack">
            <Field label={t("bc.format")}>
              <div className="bc-formats" role="radiogroup" aria-label={t("bc.format")}>
                {BARCODE_FORMATS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    role="radio"
                    aria-checked={item.value === format}
                    className={"bc-format" + (item.value === format ? " is-active" : "")}
                    onClick={() => pickFormat(item.value)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </Field>

            <Field label={t("bc.value")} hint={t(meta.hintKey)}>
              <input
                className="input input--mono"
                value={value}
                placeholder={meta.placeholder}
                spellCheck={false}
                autoComplete="off"
                onChange={(e) => setValue(e.target.value)}
              />
            </Field>

            <div className="bc-options">
              <Slider
                label={t("bc.barWidth")}
                value={barWidth}
                min={1}
                max={5}
                onChange={setBarWidth}
                suffix="px"
              />
              <Slider
                label={t("bc.height")}
                value={height}
                min={40}
                max={160}
                step={5}
                onChange={setHeight}
                suffix="px"
              />
              <Slider
                label={t("bc.margin")}
                value={margin}
                min={0}
                max={30}
                onChange={setMargin}
                suffix="px"
              />
            </div>

            <div className="bc-toggles">
              <Toggle checked={showText} onChange={setShowText} label={t("bc.showText")} />
              <Toggle
                checked={transparent}
                onChange={setTransparent}
                label={t("bc.transparent")}
              />
            </div>

            <label className="field">
              <span className="field__label">{t("bc.color")}</span>
              <span className="bc-color">
                <input
                  type="color"
                  className="bc-color__picker"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  aria-label={t("bc.color")}
                />
                <input
                  className="input input--mono bc-color__hex"
                  value={color}
                  spellCheck={false}
                  onChange={(e) => {
                    const next = e.target.value.trim();
                    if (/^#[0-9a-fA-F]{6}$/.test(next)) setColor(next.toLowerCase());
                  }}
                />
              </span>
            </label>
          </div>
        </Section>
      </div>

      <aside className="layout__preview">
        <div className="preview">
          <div
            className={"bc-stage" + (svg ? "" : " is-empty")}
            style={transparent ? { background: "var(--checker)" } : undefined}
          >
            {svg ? (
              <div className="bc-stage__code" dangerouslySetInnerHTML={{ __html: svg }} />
            ) : (
              <div className="bc-stage__empty">
                <span>{errorText ?? t("bc.empty")}</span>
              </div>
            )}
          </div>

          {errorText && svg ? <p className="bc-error">{errorText}</p> : null}

          <div className="preview__actions">
            <div className="preview__action-grid">
            <div className="preview__action-row">
              <span className="preview__action-label">{t("preview.groupDownload")}</span>
              <button
                type="button"
                className="btn btn--primary"
                onClick={savePng}
                disabled={!svg || !!busy}
              >
                <span className="btn-label btn-label--short">PNG</span>
                <span className="btn-label btn-label--full">
                  {busy === "png" ? t("bc.busy") : t("bc.downloadPng")}
                </span>
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  if (!svg) return;
                  downloadSvg(svg, `qrix-${format.toLowerCase()}-${Date.now()}.svg`);
                  flash(t("toast.svgSaved"));
                }}
                disabled={!svg}
              >
                <span className="btn-label btn-label--short">SVG</span>
                <span className="btn-label btn-label--full">{t("bc.downloadSvg")}</span>
              </button>
            </div>
            <div className="preview__action-row">
              <span className="preview__action-label">{t("preview.groupCopy")}</span>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={copyPngToBuffer}
                disabled={!svg || !!busy}
              >
                <span className="btn-label btn-label--short">PNG</span>
                <span className="btn-label btn-label--full">
                  {busy === "copypng" ? t("bc.busy") : t("bc.copyPng")}
                </span>
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={async () => {
                  if (!svg) return;
                  flash((await copyText(svg)) ? t("toast.svgCopied") : t("toast.copyError"));
                }}
                disabled={!svg}
              >
                <span className="btn-label btn-label--short">SVG</span>
                <span className="btn-label btn-label--full">{t("bc.copySvg")}</span>
              </button>
            </div>
            </div>
          </div>

          <p className="preview__hint">{t("bc.pngNote")}</p>
        </div>
      </aside>

      {toast ? (
        <div className={"toast" + (toast.visible ? " is-visible" : "")} role="status">
          {toast.text}
        </div>
      ) : null}
    </main>
  );
}
