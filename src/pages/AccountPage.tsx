import { useEffect, useState } from "react";
import { Segmented, Section } from "../components/ui";
import { plural, t } from "../lib/i18n";
import { useI18n } from "../lib/i18n/useI18n";
import {
  billingState,
  createInvoice,
  dateLabel,
  listInvoices,
  money,
  type BillingPeriod,
  type BillingState,
  type Invoice,
  type PlanId,
} from "../lib/billing";
import {
  createDynamicCode,
  deleteDynamicCode,
  refreshDynamicCodes,
  updateDynamicCode,
  type DynamicCode,
} from "../lib/dynamic";
import { changePassword, type Account } from "../lib/auth";
import QrPage from "./QrPage";
import type { QrConfig } from "../lib/config";
import AnimatedNumber from "../components/AnimatedNumber";

type Tab = "create" | "overview" | "codes" | "billing" | "settings";

type Props = {
  account: Account;
  onSignOut: () => void;
  /** Генератор живёт внутри кабинета: конфигурация приходит из App. */
  config: QrConfig;
  onConfigChange: (patch: Partial<QrConfig>) => void;
  onConfigReset: () => void;
  requireAuth: (action: () => void, reason?: string) => void;
  showDynamic: boolean;
  /** Первый раздел: сразу генератор, без перехода на главную. */
  initialTab?: Tab;
};

/**
 * Личный кабинет.
 *
 * Данные берём из API: тариф и лимиты — `/api/billing/me`, коды —
 * `/api/codes`, счета — `/api/billing/invoices`. Ничего не дублируем в
 * localStorage: кабинет должен показывать то же, что видит сервер.
 */
export default function AccountPage({
  account,
  onSignOut,
  config,
  onConfigChange,
  onConfigReset,
  requireAuth,
  showDynamic,
  initialTab = "create",
}: Props) {
  const { lang } = useI18n();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [state, setState] = useState<BillingState | null>(null);
  const [codes, setCodes] = useState<DynamicCode[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<BillingPeriod>("month");
  const [busy, setBusy] = useState<string | null>(null);
  const [newUrl, setNewUrl] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [creating, setCreating] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [passwordNote, setPasswordNote] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [next, list, bills] = await Promise.all([
        billingState(),
        refreshDynamicCodes(),
        listInvoices(),
      ]);
      setState(next);
      setCodes(list);
      setInvoices(bills);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // вернулись из студии — список кодов и расход должны быть свежими
  useEffect(() => {
    if (tab === "codes" || tab === "overview") void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const buy = async (plan: PlanId) => {
    if (!plan || plan === "free" || busy) return;
    setBusy(plan);
    setError(null);
    try {
      const { invoice } = await createInvoice(plan, period);
      setInvoices((prev) => [invoice, ...prev]);
      setTab("billing");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(null);
    }
  };

  const togglePause = async (code: DynamicCode) => {
    setBusy(code.slug);
    try {
      const updated = await updateDynamicCode(code.slug, { paused: !code.paused });
      setCodes((prev) => prev.map((item) => (item.slug === code.slug ? updated : item)));
    } finally {
      setBusy(null);
    }
  };

  const remove = async (code: DynamicCode) => {
    setBusy(code.slug);
    try {
      await deleteDynamicCode(code.slug);
      setCodes((prev) => prev.filter((item) => item.slug !== code.slug));
      setState((prev) =>
        prev ? { ...prev, usage: { codes: Math.max(0, prev.usage.codes - 1) } } : prev
      );
    } finally {
      setBusy(null);
    }
  };

  const createCode = async () => {
    if (!newUrl.trim() || creating) return;
    setCreating(true);
    setError(null);
    try {
      const code = await createDynamicCode({
        url: newUrl.trim(),
        slug: newSlug.trim() || undefined,
      });
      setCodes((prev) => [code, ...prev]);
      setState((prev) =>
        prev ? { ...prev, usage: { codes: prev.usage.codes + 1 } } : prev
      );
      setNewUrl("");
      setNewSlug("");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setCreating(false);
    }
  };

  const savePassword = async () => {
    setPasswordError(null);
    setPasswordNote(null);
    try {
      await changePassword({
        current: account.hasPassword ? currentPassword : undefined,
        next: nextPassword,
      });
      setCurrentPassword("");
      setNextPassword("");
      setPasswordNote(t("account.passwordSaved"));
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : String(err));
    }
  };

  const planName = (plan: PlanId) => t(plan === "free" ? "account.planFree" : plan === "pro" ? "account.planPro" : "account.planBusiness");

  return (
    <main className="account-page">
      <header className="account__head">
        <div>
          <h1 className="account__title">{t("account.title")}</h1>
          <p className="account-page__email">{account.email}</p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onSignOut}>
          {t("auth.logout")}
        </button>
      </header>

      <Segmented
        className="account-tabs"
        value={tab}
        options={[
          { value: "create", label: t("account.tabCreate") },
          { value: "overview", label: t("account.tabOverview") },
          { value: "codes", label: `${t("account.tabCodes")}${state ? ` · ${state.usage.codes}` : ""}` },
          { value: "billing", label: t("account.tabBilling") },
          { value: "settings", label: t("account.tabSettings") },
        ]}
        onChange={(next) => setTab(next as Tab)}
      />

      {error ? <p className="account__error">{error}</p> : null}
      {loading && !state ? <p className="account__loading">{t("account.loading")}</p> : null}

      {tab === "create" ? (
        <QrPage
          config={config}
          onChange={onConfigChange}
          onReset={onConfigReset}
          signedIn
          requireAuth={requireAuth}
          showDynamic={showDynamic}
          account={account}
          embedded
        />
      ) : null}

      {tab === "overview" && state ? (
        <>
          <Section title={t("account.planTitle")}>
            <div className="account-plan">
              <div className="account-plan__name">
                <span className="account-plan__badge">{planName(state.plan)}</span>
                {state.until ? (
                  <span className="account-plan__until">
                    {t("account.until")} {dateLabel(state.until)}
                  </span>
                ) : (
                  <span className="account-plan__until">{t("account.noUntil")}</span>
                )}
              </div>

              <div className="account-usage">
                <div className="account-usage__row">
                  <span>{t("account.codesUsed")}</span>
                  <strong>
                    {state.usage.codes} / {state.limits.codes}
                  </strong>
                </div>
                <div className="account-usage__bar">
                  <span
                    style={{
                      width: `${Math.min(100, Math.round((state.usage.codes / state.limits.codes) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              <div className="account-plan__actions">
                <button type="button" className="btn btn--primary" onClick={() => setTab("create")}>
                  {t("account.createCode")}
                </button>
                {state.plan !== "business" ? (
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => setTab("billing")}
                  >
                    {t("account.upgrade")}
                  </button>
                ) : null}
              </div>
            </div>
          </Section>

          <Section title={t("account.recent")}>
            {codes.length === 0 ? (
              <p className="account__empty">{t("account.noCodes")}</p>
            ) : (
              <ul className="account-list">
                {codes.slice(0, 3).map((code) => (
                  <li key={code.slug} className="account-list__row">
                    <code>{code.shortUrl.replace(/^https?:\/\//, "")}</code>
                    <span>{code.scans} {plural(code.scans, t("dyn.scansUnit"))}</span>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </>
      ) : null}

      {tab === "codes" && state ? (
        <Section title={t("account.tabCodes")} hint={`${state.usage.codes} / ${state.limits.codes}`}>
          <div className="account-create">
            <label className="field account-create__url">
              <span className="field__label">{t("account.createUrl")}</span>
              <input
                className="input"
                value={newUrl}
                placeholder="https://example.com/menu"
                onChange={(event) => setNewUrl(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void createCode();
                }}
              />
            </label>
            <label className="field account-create__slug">
              <span className="field__label">{t("account.createSlug")}</span>
              <input
                className="input"
                value={newSlug}
                placeholder={state.limits.customSlug ? "menu-cafe" : "—"}
                disabled={!state.limits.customSlug}
                onChange={(event) => setNewSlug(event.target.value)}
              />
            </label>
            <button
              type="button"
              className="btn btn--primary account-create__submit"
              disabled={creating || !newUrl.trim() || state.usage.codes >= state.limits.codes}
              onClick={() => void createCode()}
            >
              {creating ? t("account.creating") : t("account.create")}
            </button>
          </div>
          {state.usage.codes >= state.limits.codes ? (
            <p className="account__note">{t("account.limitReached")}</p>
          ) : null}

          {codes.length === 0 ? (
            <p className="account__empty">{t("account.noCodes")}</p>
          ) : (
            <ul className="account-codes">
              {codes.map((code) => (
                <li key={code.slug} className={"account-code" + (code.paused ? " is-paused" : "")}>
                  <div className="account-code__main">
                    <code className="account-code__slug">{code.slug}</code>
                    <span className="account-code__target">{code.url}</span>
                  </div>
                  <div className="account-code__meta">
                    <span>{code.scans} {plural(code.scans, t("dyn.scansUnit"))}</span>
                    {code.paused ? <span className="account-code__paused">{t("account.paused")}</span> : null}
                  </div>
                  <div className="account-code__actions">
                    <a
                      className="btn btn--tiny"
                      href={code.shortUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {t("account.open")}
                    </a>
                    <button
                      type="button"
                      className="btn btn--tiny"
                      disabled={busy === code.slug}
                      onClick={() => togglePause(code)}
                    >
                      {code.paused ? t("account.resume") : t("account.pause")}
                    </button>
                    <button
                      type="button"
                      className="btn btn--tiny"
                      disabled={busy === code.slug}
                      onClick={() => remove(code)}
                    >
                      {t("account.delete")}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Section>
      ) : null}

      {tab === "billing" && state ? (
        <>
          <Section title={t("account.billingTitle")}>
            <div className="account-period">
              <Segmented
                value={period}
                options={[
                  { value: "month", label: t("account.month") },
                  { value: "year", label: `${t("account.year")} · −20%` },
                ]}
                onChange={(next) => setPeriod(next as BillingPeriod)}
              />
            </div>

            <div className="account-plans">
              {(["free", "pro", "business"] as PlanId[]).map((plan) => {
                const price = plan === "free" ? 0 : plan === "pro" ? (period === "year" ? 4800 : 500) : period === "year" ? 14400 : 1500;
                const active = state.plan === plan;
                return (
                  <div key={plan} className={"account-plan-card" + (active ? " is-active" : "")}>
                    <span className="account-plan-card__name">{planName(plan)}</span>
                    <span className="account-plan-card__price">
                      {price === 0 ? (
                        t("account.free")
                      ) : (
                        <>
                          $<AnimatedNumber value={price} />
                        </>
                      )}
                    </span>
                    <span className="account-plan-card__period">
                      {price === 0 ? t("account.forever") : period === "year" ? t("account.perYear") : t("account.perMonth")}
                    </span>
                    <span className="account-plan-card__limit">
                      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M1 1h5v5H1V1zm2 2v1h1V3H3zM10 1h5v5h-5V1zm2 2v1h1V3h-1zM1 10h5v5H1v-5zm2 2v1h1v-1H3zM10 10h2v2h-2v-2zm3 0h2v2h-1v1h-1v-3zm-3 3h2v2h-2v-2zm3 1h2v2h-1v-1h-1v-1z"
                        />
                      </svg>
                      {plan === "free" ? 3 : plan === "pro" ? 50 : 300} {t("account.codesWord")}
                    </span>
                    {active ? (
                      <span className="account-plan-card__current">{t("account.current")}</span>
                    ) : (
                      <button
                        type="button"
                        className="btn btn--primary account-pay"
                        disabled={busy === plan || plan === "free"}
                        onClick={() => buy(plan)}
                      >
                        {plan === "free"
                          ? "—"
                          : busy === plan
                            ? t("account.creating")
                            : `${t("account.pay")} · $${money(price)}`}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="account__note">{t("account.payNote")}</p>
          </Section>

          <Section title={t("account.invoices")}>
            {invoices.length === 0 ? (
              <p className="account__empty">{t("account.noInvoices")}</p>
            ) : (
              <ul className="account-list">
                {invoices.map((invoice) => (
                  <li key={invoice.id} className="account-list__row">
                    <code>{invoice.id}</code>
                    <span>
                      {planName(invoice.plan)} · ${money(invoice.amount)} ·{" "}
                      {invoice.status === "paid" ? t("account.paid") : t("account.pending")}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </>
      ) : null}

      {tab === "settings" ? (
        <Section title={t("account.tabSettings")}>
          <div className="account-settings">
            <label className="field">
              <span className="field__label">{t("auth.email")}</span>
              <input className="input" value={account.email} readOnly />
            </label>
            <div className="account-password">
              <span className="field__label">{t("account.passwordTitle")}</span>
              {account.hasPassword ? (
                <label className="field">
                  <span className="field__label">{t("account.currentPassword")}</span>
                  <input
                    className="input"
                    type="password"
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(event) => setCurrentPassword(event.target.value)}
                  />
                </label>
              ) : null}
              <label className="field">
                <span className="field__label">{t("account.newPassword")}</span>
                <input
                  className="input"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  value={nextPassword}
                  onChange={(event) => setNextPassword(event.target.value)}
                />
                <span className="field__hint">{t("auth.passwordHint")}</span>
              </label>
              {passwordError ? <p className="account__error">{passwordError}</p> : null}
              {passwordNote ? <p className="account__ok">{passwordNote}</p> : null}
              <button
                type="button"
                className="btn btn--primary"
                disabled={nextPassword.length < 8 || (account.hasPassword === true && !currentPassword)}
                onClick={() => void savePassword()}
              >
                {t("account.savePassword")}
              </button>
            </div>

            <p className="account__note">{t("account.settingsNote")}</p>
            <button type="button" className="btn btn--ghost" onClick={onSignOut}>
              {t("auth.logout")}
            </button>
          </div>
        </Section>
      ) : null}
    </main>
  );
}
