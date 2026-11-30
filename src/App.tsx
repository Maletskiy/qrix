import { useCallback, useEffect, useRef, useState } from "react";
import AuthGate from "./components/AuthGate";
import { currentUser, logout, type Account } from "./lib/auth";
import QrPage from "./pages/QrPage";
import BarcodePage from "./pages/BarcodePage";
import AccountPage from "./pages/AccountPage";
import ResetPage from "./pages/ResetPage";
import { defaultConfig, configFromQuery } from "./lib/config";
import type { QrConfig } from "./lib/config";
import { isAnalyticsConfigured, track } from "./lib/analytics";
import { LANGS, t } from "./lib/i18n";
import { hrefOf, navigate, replace, useRoute, type Route } from "./lib/router";
import { dynamicEnabled } from "./lib/features";
import { useSlidingThumb } from "./components/ui";
import { useI18n } from "./lib/i18n/useI18n";

const TABS: { route: Route; key: "nav.qr" | "nav.barcode" }[] = [
  { route: "qr", key: "nav.qr" },
  { route: "barcode", key: "nav.barcode" },
];

const TITLES: Record<Route, "app.tagline" | "bc.title" | "account.title"> = {
  qr: "app.tagline",
  barcode: "bc.title",
  account: "account.title",
};

export default function App() {
  const { lang, setLang } = useI18n();
  const route = useRoute();
  // динамические QR в проде пока выключены: ни блока, ни входа
  const showDynamic = dynamicEnabled;

  // аккаунт: без него динамических кодов нет
  const [account, setAccount] = useState<Account | null>(null);
  const [gateOpen, setGateOpen] = useState(false);
  const [gateReason, setGateReason] = useState<string | undefined>(undefined);
  /** Что выполнить сразу после успешного входа. */
  const pendingAction = useRef<(() => void) | null>(null);

  useEffect(() => {
    currentUser().then(setAccount);
  }, []);

  const requireAuth = useCallback(
    (action: () => void, reason?: string) => {
      if (account) {
        action();
        return;
      }
      pendingAction.current = action;
      setGateReason(reason);
      setGateOpen(true);
    },
    [account]
  );

  const [config, setConfig] = useState<QrConfig>(() => ({
    ...defaultConfig,
    ...configFromQuery(window.location.search),
  }));

  const onChange = useCallback((patch: Partial<QrConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  // подложки переключателей: язык и разделы
  const langRef = useRef<HTMLDivElement | null>(null);
  const langThumb = useSlidingThumb(langRef, ".lang__item.is-active", [lang]);
  const navRef = useRef<HTMLElement | null>(null);
  const navThumb = useSlidingThumb(navRef, ".nav__item.is-active", [route]);

  useEffect(() => {
    document.title = `Qrix — ${t(TITLES[route])}`;
  }, [lang, route]);

  // старый адрес /dynamic уводим на генератор: отдельной страницы больше нет
  useEffect(() => {
    if (window.location.pathname.replace(/\/+$/, "") === "/dynamic") replace("qr");
  }, []);

  // смена языка — единственное общее событие шапки
  const trackedLang = useRef(lang);
  useEffect(() => {
    if (trackedLang.current === lang) return;
    trackedLang.current = lang;
    track("lang_switch", { lang });
  }, [lang]);

  /** Переход по табу: обычный клик — без перезагрузки, остальное — как ссылка. */
  const go = (next: Route) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    navigate(next);
  };

  const resetToken =
    typeof window !== "undefined" && window.location.pathname === "/reset"
      ? new URLSearchParams(window.location.search).get("token") ?? ""
      : null;

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__brand">
          <img className="topbar__mark" src="/qrix-logo.svg" alt="" aria-hidden="true" />
          <div>
            <h1>Qrix</h1>
            <p>{t("app.slogan")}</p>
          </div>
        </div>

        <nav className="nav" aria-label="Qrix" ref={navRef}>
          {navThumb && (
            <span
              className="nav__thumb"
              aria-hidden="true"
              style={{
                transform: `translate(${navThumb.left}px, ${navThumb.top}px)`,
                width: navThumb.width,
                height: navThumb.height,
              }}
            />
          )}
          {TABS.map((tab) => (
            <a
              key={tab.route}
              href={hrefOf(tab.route)}
              className={"nav__item" + (route === tab.route ? " is-active" : "")}
              aria-current={route === tab.route ? "page" : undefined}
              onClick={go(tab.route)}
            >
              {t(tab.key)}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          {/* вход/аккаунт: слева от языков, чтобы не спорить с табами */}
          {/* Аккаунт убран из шапки: она должна совпадать по ширине с
              контентом. Вход — кнопкой, кабинет — из блока кодов и подвала. */}
          {showDynamic && !account ? (
            <button type="button" className="btn btn--ghost" onClick={() => setGateOpen(true)}>
              {t("auth.login")}
            </button>
          ) : null}
          <div className="lang" role="group" aria-label="Language" ref={langRef}>
            {langThumb && (
              <span
                className="lang__thumb"
                aria-hidden="true"
                style={{
                  transform: `translate(${langThumb.left}px, ${langThumb.top}px)`,
                  width: langThumb.width,
                  height: langThumb.height,
                }}
              />
            )}
            {LANGS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={"lang__item" + (item.value === lang ? " is-active" : "")}
                title={item.title}
                onClick={() => setLang(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>

        </div>
      </header>

      {resetToken !== null ? (
        <ResetPage token={resetToken} />
      ) : route === "qr" ? (
        <QrPage
          config={config}
          onChange={onChange}
          onReset={() => {
            track("reset", {});
            setConfig(defaultConfig);
            window.history.replaceState(null, "", window.location.pathname);
          }}
          signedIn={Boolean(account)}
          requireAuth={requireAuth}
          showDynamic={showDynamic}
          account={account}
        />
      ) : route === "account" && account ? (
        <AccountPage
          account={account}
          onSignOut={async () => {
            await logout();
            setAccount(null);
            navigate("qr");
          }}
          config={config}
          onConfigChange={onChange}
          onConfigReset={() => setConfig(defaultConfig)}
          requireAuth={requireAuth}
          showDynamic={showDynamic}
        />
      ) : (
        <BarcodePage />
      )}

      <AuthGate
        open={gateOpen}
        reason={gateReason}
        onClose={() => {
          pendingAction.current = null;
          setGateOpen(false);
        }}
        onSuccess={(next) => {
          setAccount(next);
          setGateOpen(false);
          const action = pendingAction.current;
          pendingAction.current = null;
          action?.();
        }}
      />

      <footer className="footer">
        <div className="footer__left">
          {/* генератор и штрихкоды считаются в браузере; динамические коды,
              если включены, ходят через сервер — об этом их собственный блок */}
          {showDynamic && account ? (
            <a
              className="footer__link"
              href={hrefOf("account")}
              onClick={go("account")}
            >
              {t("account.title")}
            </a>
          ) : null}
          <span>{t("app.footerPrivacy")}</span>
          <span>{t("app.footerFormats")}</span>
          {/* раскрытие не прячется от DNT и GPC — только если счётчик выключен в конфиге */}
          {isAnalyticsConfigured() && <span>{t("app.footerAnalytics")}</span>}
        </div>
        <div className="footer__right">
          {/* ссылка на статические гайды: единственный вход в них из приложения */}
          <a className="footer__guides" href={`/${lang}/`}>
            {t("app.footerGuides")}
            <span className="line" aria-hidden="true" />
          </a>
          <span className="footer__built">
            Built by{" "}
            <a
              className="footer__author"
              href="https://maletskiy-design.ru"
              target="_blank"
              rel="noopener noreferrer"
            >
              Maletskiy Design
              <span className="line" aria-hidden="true" />
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
