import { useEffect, useMemo, useRef, useState } from "react";
import ContentPanel from "../components/ContentPanel";
import StylePanel from "../components/StylePanel";
import LogoPanel from "../components/LogoPanel";
import Preview from "../components/Preview";
import type { QrConfig } from "../lib/config";
import { encodeMatrix } from "../lib/qr";
import { buildScene, ensureCaptionGlyphs, renderSvg } from "../lib/render";
import { BRAND_ACCENT, accentFromLogo } from "../lib/accent";
import { payloadBucket, track, trackOnce } from "../lib/analytics";
import { buildPayload } from "../lib/payload";
import { t } from "../lib/i18n";
import { useI18n } from "../lib/i18n/useI18n";

type Props = {
  config: QrConfig;
  onChange: (patch: Partial<QrConfig>) => void;
};

/** Страница обычного QR: настройки слева, живое превью справа. */
export default function QrPage({ config, onChange }: Props) {
  const { lang } = useI18n();

  // контуры глифов грузим в фоне: подпись должна быть вектором к моменту экспорта
  const [glyphsReady, setGlyphsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    ensureCaptionGlyphs().then(() => {
      if (alive) setGlyphsReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  // акцент — цвет логотипа: нужен и превью, и экспорту (плашка под лого)
  const [accent, setAccent] = useState(BRAND_ACCENT);
  useEffect(() => {
    let alive = true;
    accentFromLogo(config.style.logo).then((value) => {
      if (alive) setAccent(value);
    });
    return () => {
      alive = false;
    };
  }, [config.style.logo]);

  // пересобираем содержимое при смене языка: примечания и подсказки локализуются
  const payload = useMemo(() => buildPayload(config), [config, lang]);

  const encoded = useMemo(
    () => (payload.value.trim() ? encodeMatrix(payload.value, config.style.ecc) : null),
    [payload.value, config.style.ecc]
  );

  const renderOptions = useMemo(() => {
    if (!encoded || !encoded.ok) return null;
    return {
      matrix: encoded.matrix,
      size: config.style.size,
      margin: config.style.margin,
      dotStyle: config.style.dotStyle,
      eyeFrame: config.style.eyeFrame,
      eyeBall: config.style.eyeBall,
      fillMode: config.style.fillMode,
      gradientKind: config.style.gradientKind,
      color1: config.style.color1,
      color2: config.style.color2,
      bgColor: config.style.bgColor,
      bgTransparent: config.style.bgTransparent,
      logo: config.style.logo,
      logoPlateColor: accent,
      logoRatio: config.style.logoRatio,
      logoPadding: config.style.logoPadding,
      logoRadius: config.style.logoRadius,
      // пока пользователь не ввёл свой текст, подпись следует за языком
      caption: {
        ...config.style.caption,
        text: config.style.caption.text.trim() || t("style.captionPlaceholder"),
      },
      shapeScale: config.style.shapeScale,
      dotRadius: config.style.dotRadius,
    };
    // glyphsReady в зависимостях: когда контуры подписи догрузились, нужен пересчёт
  }, [encoded, config.style, lang, glyphsReady, accent]);

  // SVG — для экспорта, сцена — для живого canvas-превью
  const svg = useMemo(() => (renderOptions ? renderSvg(renderOptions) : ""), [renderOptions]);
  const scene = useMemo(() => (renderOptions ? buildScene(renderOptions) : null), [renderOptions]);

  const error = encoded && !encoded.ok ? encoded.error : null;

  // Аналитика: факт открытия и первое готовое изображение.
  // Содержимое кода сюда не попадает — только тип, размер по корзинам и ecc.
  useEffect(() => {
    trackOnce("app_open", "app_open", {
      lang,
      deep_link: window.location.search.length > 0,
    });
  }, []);

  const trackedLang = useRef(lang);
  useEffect(() => {
    if (trackedLang.current === lang) return;
    trackedLang.current = lang;
    track("lang_switch", { lang });
  }, [lang]);

  useEffect(() => {
    if (!encoded?.ok || !payload.value.trim()) return;
    trackOnce("qr_ready", "qr_ready", {
      size: payloadBucket(payload.value.length),
      ecc: config.style.ecc,
    });
  }, [encoded, payload.value, config.style.ecc]);

  return (
    <main className="layout">
      <div className="layout__controls">
        <ContentPanel config={config} onChange={onChange} />
        <LogoPanel config={config} onChange={onChange} />
        <StylePanel config={config} onChange={onChange} />
      </div>
      <aside className="layout__preview">
        <Preview
          svg={svg}
          scene={scene}
          accent={accent}
          payload={payload}
          config={config}
          error={error}
        />
      </aside>
    </main>
  );
}
