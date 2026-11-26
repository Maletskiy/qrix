import { useMemo, useState } from "react";
import ContentPanel from "../components/ContentPanel";
import LogoPanel from "../components/LogoPanel";
import StylePanel from "../components/StylePanel";
import DynamicPanel from "../components/DynamicPanel";
import Preview from "../components/Preview";
import type { QrConfig } from "../lib/config";
import type { DynamicCode } from "../lib/dynamic";
import { buildPayload } from "../lib/payload";
import { useQrArtifacts, linkPayload } from "../lib/useQrArtifacts";
import { t } from "../lib/i18n";
import { useI18n } from "../lib/i18n/useI18n";

type Props = {
  config: QrConfig;
  onChange: (patch: Partial<QrConfig>) => void;
  onReset: () => void;
};

/**
 * Страница динамических кодов устроена как обычный генератор:
 * слева содержимое, логотип, создание кода и стиль, справа — превью.
 *
 * Превью показывает QR выбранного короткого адреса в текущем стиле, поэтому
 * «Стилизовать» больше не уводит на другую страницу: код сразу появляется
 * здесь, и его можно скачать в PNG или SVG.
 */
export default function DynamicPage({ config, onChange, onReset }: Props) {
  const { lang } = useI18n();
  const [active, setActive] = useState<DynamicCode | null>(null);

  // что уйдёт в код: содержимое из блока «Содержимое»
  const content = useMemo(() => buildPayload(config), [config, lang]);

  // превью — короткий адрес выбранного кода
  const previewPayload = useMemo(
    () => linkPayload(active?.shortUrl ?? ""),
    [active?.shortUrl]
  );
  const { svg, scene, accent, error } = useQrArtifacts(
    config,
    previewPayload.value,
    lang
  );

  return (
    <main className="layout">
      <div className="layout__controls">
        <ContentPanel config={config} onChange={onChange} onReset={onReset} />
        <LogoPanel config={config} onChange={onChange} />
        <DynamicPanel
          payload={content.value}
          kind={config.type}
          activeSlug={active?.slug ?? null}
          onSelect={setActive}
        />
        <StylePanel config={config} onChange={onChange} />
      </div>

      <aside className="layout__preview">
        {active ? (
          <>
            <Preview
              svg={svg}
              scene={scene}
              accent={accent}
              payload={previewPayload}
              config={config}
              error={error}
            />
            <p className="page__note dyn-preview-note">{t("dyn.previewhint")}</p>
          </>
        ) : (
          <div className="dyn-placeholder">
            <span className="dyn-placeholder__mark" aria-hidden="true">
              QR
            </span>
            <span>{t("dyn.previewEmpty")}</span>
          </div>
        )}
      </aside>
    </main>
  );
}
