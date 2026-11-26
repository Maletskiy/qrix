import { useEffect, useMemo } from "react";
import ContentPanel from "../components/ContentPanel";
import StylePanel from "../components/StylePanel";
import LogoPanel from "../components/LogoPanel";
import Preview from "../components/Preview";
import type { QrConfig } from "../lib/config";
import { buildPayload } from "../lib/payload";
import { useQrArtifacts } from "../lib/useQrArtifacts";
import { payloadBucket, trackOnce } from "../lib/analytics";
import { useI18n } from "../lib/i18n/useI18n";

type Props = {
  config: QrConfig;
  onChange: (patch: Partial<QrConfig>) => void;
  /** Сброс настроек: кнопка стоит в заголовке блока «Содержимое». */
  onReset: () => void;
};

/** Страница обычного QR: настройки слева, живое превью справа. */
export default function QrPage({ config, onChange, onReset }: Props) {
  const { lang } = useI18n();

  const payload = useMemo(() => buildPayload(config), [config, lang]);
  const { svg, scene, accent, error } = useQrArtifacts(config, payload.value, lang);

  useEffect(() => {
    if (!payload.value.trim()) return;
    trackOnce("qr_ready", "qr_ready", {
      size: payloadBucket(payload.value.length),
      ecc: config.style.ecc,
    });
  }, [payload.value, config.style.ecc]);

  return (
    <main className="layout">
      <div className="layout__controls">
        <ContentPanel config={config} onChange={onChange} onReset={onReset} />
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
