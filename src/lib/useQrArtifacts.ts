import { useEffect, useMemo, useState } from "react";
import type { QrConfig } from "./config";
import type { Payload } from "./payload";
import { encodeMatrix } from "./qr";
import { buildScene, ensureCaptionGlyphs, renderSvg } from "./render";
import { BRAND_ACCENT, accentFromLogo } from "./accent";
import { t } from "./i18n";

/**
 * Всё, что нужно превью: матрица, SVG для экспорта, сцена для canvas и акцент.
 *
 * Один хук на обе страницы — обычный QR и динамический: отличаются только
 * значением, которое зашивается в код. Так превью и стили ведут себя
 * одинаково, и правка в одном месте не расходится с другим.
 */
export function useQrArtifacts(config: QrConfig, value: string, lang: string) {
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
    accentFromLogo(config.style.logo).then((next) => {
      if (alive) setAccent(next);
    });
    return () => {
      alive = false;
    };
  }, [config.style.logo]);

  const encoded = useMemo(
    () => (value.trim() ? encodeMatrix(value, config.style.ecc) : null),
    [value, config.style.ecc]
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
    // glyphsReady и lang в зависимостях: подпись ждёт контуры и перевод
  }, [encoded, config.style, lang, glyphsReady, accent]);

  // SVG — для экспорта, сцена — для живого canvas-превью
  const svg = useMemo(() => (renderOptions ? renderSvg(renderOptions) : ""), [renderOptions]);
  const scene = useMemo(() => (renderOptions ? buildScene(renderOptions) : null), [renderOptions]);

  const error = encoded && !encoded.ok ? encoded.error : null;

  return { svg, scene, accent, error, encoded };
}

/** Заглушка полезной нагрузки для превью динамического кода. */
export function linkPayload(value: string): Payload {
  return { value, scheme: "link" };
}
