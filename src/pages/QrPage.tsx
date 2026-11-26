import { useEffect, useMemo, useState } from "react";
import ContentPanel from "../components/ContentPanel";
import StylePanel from "../components/StylePanel";
import LogoPanel from "../components/LogoPanel";
import DynamicPanel from "../components/DynamicPanel";
import Preview from "../components/Preview";
import type { QrConfig } from "../lib/config";
import type { Account } from "../lib/auth";
import { buildPayload } from "../lib/payload";
import { useQrArtifacts } from "../lib/useQrArtifacts";
import { payloadBucket, track, trackOnce } from "../lib/analytics";
import { ApiError, createDynamicCode } from "../lib/dynamic";
import { useI18n } from "../lib/i18n/useI18n";
import { t } from "../lib/i18n";

/** Виды содержимого, для которых динамический код не имеет смысла. */
const STATIC_ONLY = new Set(["crypto", "text", "wifi"]);

type Props = {
  config: QrConfig;
  onChange: (patch: Partial<QrConfig>) => void;
  /** Сброс настроек: кнопка стоит в заголовке блока «Содержимое». */
  onReset: () => void;
  /** Есть ли вход: без него динамический код не создать. */
  signedIn: boolean;
  /** Открыть окно входа и выполнить действие после успеха. */
  requireAuth: (action: () => void, reason?: string) => void;
  /** Показывать ли динамические QR: в проде пока выключены. */
  showDynamic: boolean;
  account: Account | null;
};

/** Страница QR: настройки слева, живое превью справа. */
export default function QrPage({
  config,
  onChange,
  onReset,
  signedIn,
  requireAuth,
  showDynamic,
  account,
}: Props) {
  const { lang } = useI18n();

  const payload = useMemo(() => buildPayload(config), [config, lang]);
  const { svg, scene, accent, error } = useQrArtifacts(config, payload.value, lang);

  const staticOnly = STATIC_ONLY.has(config.type);
  const ready = Boolean(payload.value.trim());
  const canMakeDynamic = ready && !staticOnly;

  const [dynamicError, setDynamicError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  /** Меняется после создания кода: панель внизу перечитывает список. */
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!payload.value.trim()) return;
    trackOnce("qr_ready", "qr_ready", {
      size: payloadBucket(payload.value.length),
      ecc: config.style.ecc,
    });
  }, [payload.value, config.style.ecc]);

  /** Создаёт динамический код из текущего содержимого и обновляет список. */
  const makeDynamic = () => {
    if (!canMakeDynamic || creating) return;
    requireAuth(async () => {
      setCreating(true);
      setDynamicError(null);
      try {
        await createDynamicCode({ url: payload.value, kind: config.type });
        track("dyn_create", { custom_slug: false });
        setRefreshKey((key) => key + 1);
      } catch (err) {
        setDynamicError(err instanceof ApiError ? err.message : t("dyn.errorGeneric"));
      } finally {
        setCreating(false);
      }
    }, t("auth.reasonDynamic"));
  };

  return (
    <main className="layout">
      <div className="layout__controls">
        <ContentPanel config={config} onChange={onChange} onReset={onReset} />
        <LogoPanel config={config} onChange={onChange} />
        <StylePanel config={config} onChange={onChange} />

        {/* Динамические коды живут здесь же, последним блоком настроек:
            отдельной вкладки больше нет */}
        {showDynamic ? (
          account ? (
            <DynamicPanel
              payload={payload.value}
              kind={config.type}
              refreshKey={refreshKey}
            />
          ) : (
            <section className="section dyn-invite">
              <h2 className="section__title">{t("dyn.title")}</h2>
              <p className="page__lead dyn-invite__lead">{t("dyn.pageLead")}</p>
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
            </section>
          )
        ) : null}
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

        {showDynamic ? (
          <section className={"dyn-cta" + (canMakeDynamic ? "" : " is-off")}>
            <div className="dyn-cta__text">
              <strong>{t("dyn.title")}</strong>
              {staticOnly ? (
                <span>{t("qr.dynamicStaticOnly")}</span>
              ) : !ready ? (
                <span>{t("qr.dynamicEmpty")}</span>
              ) : dynamicError ? (
                <span className="dyn-cta__error">{dynamicError}</span>
              ) : (
                <span>{signedIn ? t("qr.dynamicReady") : t("auth.reasonDynamic")}</span>
              )}
            </div>
            <button
              type="button"
              className="btn btn--primary dyn-cta__button"
              onClick={makeDynamic}
              disabled={!canMakeDynamic || creating}
            >
              {creating ? t("dyn.creating") : t("qr.dynamicCta")}
            </button>
          </section>
        ) : null}
      </aside>
    </main>
  );
}
