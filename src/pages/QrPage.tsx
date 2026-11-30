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
import BannerRing from "../components/BannerRing";
import Faq from "../components/Faq";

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
  /** Встроенный режим для кабинета: без своего <main> и без вопросов внизу. */
  embedded?: boolean;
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
  embedded = false,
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

  const studio = (
    <div className={"layout" + (embedded ? " layout--embedded" : "")}>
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
            <section className="dyn-banner">
              {/* лаймовый отрезок, который медленно обходит плашку по контуру */}
              <BannerRing />
              <div className="dyn-banner__body">
                <h2 className="dyn-banner__title">{t("dyn.bannerTitle")}</h2>
                <p className="dyn-banner__lead">{t("dyn.bannerLead")}</p>
              </div>
              <button
                type="button"
                className="btn btn--primary dyn-banner__cta"
                onClick={() => requireAuth(() => undefined, t("auth.reasonDynamic"))}
              >
                {t("dyn.landingCta")}
              </button>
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
    </div>
  );

  return (
    <>
      {embedded ? studio : <main className="layout">{studio}</main>}

      {embedded ? null : (
      <Faq
        title="faq.qrTitle"
        items={[
          { q: "faq.qr1q", a: "faq.qr1a" },
          { q: "faq.qr2q", a: "faq.qr2a" },
          { q: "faq.qr3q", a: "faq.qr3a" },
          { q: "faq.qr4q", a: "faq.qr4a" },
          { q: "faq.qr5q", a: "faq.qr5a" },
          { q: "faq.qr6q", a: "faq.qr6a" },
          { q: "faq.qr7q", a: "faq.qr7a" },
          { q: "faq.qr8q", a: "faq.qr8a" },
        ]}
      />
      )}
    </>
  );
}
