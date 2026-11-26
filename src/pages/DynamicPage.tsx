import { useMemo, useState } from "react";
import ContentPanel from "../components/ContentPanel";
import LogoPanel from "../components/LogoPanel";
import StylePanel from "../components/StylePanel";
import DynamicPanel from "../components/DynamicPanel";
import Preview from "../components/Preview";
import type { QrConfig } from "../lib/config";
import type { DynamicCode } from "../lib/dynamic";
import type { Account } from "../lib/auth";
import { buildPayload } from "../lib/payload";
import { useQrArtifacts, linkPayload } from "../lib/useQrArtifacts";
import { t } from "../lib/i18n";
import { useI18n } from "../lib/i18n/useI18n";

type Props = {
  account: Account | null;
  requireAuth: (action: () => void, reason?: string) => void;
  config: QrConfig;
  onChange: (patch: Partial<QrConfig>) => void;
  onReset: () => void;
};

/**
 * Динамические коды.
 *
 * Без входа — короткий лендинг с объяснением и кнопкой: самих кодов ещё нет,
 * а создавать их можно только в аккаунте. После входа страница становится
 * кабинетом: генератор слева, превью выбранного кода справа.
 */
export default function DynamicPage({ account, requireAuth, config, onChange, onReset }: Props) {
  const { lang } = useI18n();
  const [active, setActive] = useState<DynamicCode | null>(null);

  const content = useMemo(() => buildPayload(config), [config, lang]);
  const previewPayload = useMemo(() => linkPayload(active?.shortUrl ?? ""), [active?.shortUrl]);
  const { svg, scene, accent, error } = useQrArtifacts(config, previewPayload.value, lang);

  if (!account) {
    return (
      <main className="page page--narrow">
        <header className="page__head">
          <h2 className="page__title">{t("dyn.title")}</h2>
          <p className="page__lead">{t("dyn.pageLead")}</p>
        </header>

        <ul className="landing-points">
          <li>{t("dyn.landingPoint1")}</li>
          <li>{t("dyn.landingPoint2")}</li>
          <li>{t("dyn.landingPoint3")}</li>
        </ul>

        <button
          type="button"
          className="btn btn--primary landing-cta"
          onClick={() => requireAuth(() => undefined, t("auth.reasonDynamic"))}
        >
          {t("dyn.landingCta")}
        </button>

        <p className="page__note">{t("dyn.pageNote")}</p>
      </main>
    );
  }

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
