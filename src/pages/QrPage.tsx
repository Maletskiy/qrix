import { useEffect, useMemo, useState } from "react";
import ContentPanel from "../components/ContentPanel";
import StylePanel from "../components/StylePanel";
import LogoPanel from "../components/LogoPanel";
import Preview from "../components/Preview";
import type { QrConfig } from "../lib/config";
import { buildPayload } from "../lib/payload";
import { useQrArtifacts } from "../lib/useQrArtifacts";
import { payloadBucket, trackOnce } from "../lib/analytics";
import { useI18n } from "../lib/i18n/useI18n";
import { createDynamicCode, ApiError } from "../lib/dynamic";
import { navigate } from "../lib/router";
import { t } from "../lib/i18n";
import { track } from "../lib/analytics";

type Props = {
  config: QrConfig;
  onChange: (patch: Partial<QrConfig>) => void;
  /** Сброс настроек: кнопка стоит в заголовке блока «Содержимое». */
  onReset: () => void;
  /** Есть ли вход: без него динамический код не создать. */
  signedIn: boolean;
  /** Открыть окно входа и выполнить действие после успеха. */
  requireAuth: (action: () => void, reason?: string) => void;
  /** Показывать ли призыв «сделать динамическим». */
  showDynamic: boolean;
};

/** Страница обычного QR: настройки слева, живое превью справа. */
export default function QrPage({
  config,
  onChange,
  onReset,
  signedIn,
  requireAuth,
  showDynamic,
}: Props) {
  const { lang } = useI18n();

  const payload = useMemo(() => buildPayload(config), [config, lang]);
  const { svg, scene, accent, error } = useQrArtifacts(config, payload.value, lang);

  const [dynamicError, setDynamicError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  /** Создаёт динамический код из текущего содержимого и уводит в кабинет. */
  const makeDynamic = () => {
    if (!payload.value.trim() || creating) return;
    requireAuth(async () => {
      setCreating(true);
      setDynamicError(null);
      try {
        await createDynamicCode({ url: payload.value, kind: config.type });
        track("dyn_create", { custom_slug: false });
        navigate("dynamic");
      } catch (error) {
        setDynamicError(error instanceof ApiError ? error.message : t("dyn.errorGeneric"));
      } finally {
        setCreating(false);
      }
    }, t("auth.reasonDynamic"));
  };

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

        {/* призыв к динамическому коду: под превью, как в референсе */}
        {showDynamic ? (
        <section className="dyn-cta">
          <div className="dyn-cta__text">
            <strong>{t("qr.dynamicCtaHint")}</strong>
            {!payload.value.trim() ? (
              <span>{t("qr.dynamicEmpty")}</span>
            ) : dynamicError ? (
              <span className="dyn-cta__error">{dynamicError}</span>
            ) : (
              <span>{signedIn ? t("dyn.hint") : t("auth.reasonDynamic")}</span>
            )}
          </div>
          <button
            type="button"
            className="btn btn--primary dyn-cta__button"
            onClick={makeDynamic}
            disabled={!payload.value.trim() || creating}
          >
            {creating ? t("dyn.creating") : t("qr.dynamicCta")}
          </button>
        </section>
        ) : null}
      </aside>
    </main>
  );
}
