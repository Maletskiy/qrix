import { useEffect, useState } from "react";
import { Segmented, Section } from "../components/ui";
import { t } from "../lib/i18n";
import { useI18n } from "../lib/i18n/useI18n";
import type { Account } from "../lib/auth";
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
import { deleteDynamicCode, refreshDynamicCodes, updateDynamicCode, type DynamicCode } from "../lib/dynamic";

type Tab = "overview" | "codes" | "billing" | "settings";

type Props = {
  account: Account;
  onSignOut: () => void;
  /** Открыть генератор, чтобы создать код. */
  onGoToGenerator: () => void;
};

/**
 * Личный кабинет.
 *
 * Данные берём из API: тариф и лимиты — `/api/billing/me`, коды —
 * `/api/codes`, счета — `/api/billing/invoices`. Ничего не дублируем в
 * localStorage: кабинет должен показывать то же, что видит сервер.
 */
export default function AccountPage({ account, onSignOut, onGoToGenerator }: Props) {
  const { lang } = useI18n();
  const [tab, setTab] = useState<Tab>("overview");
  const [state, setState] = useState<BillingState | null>(null);
  const [codes, setCodes] = useState<DynamicCode[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<BillingPeriod>("month");
  const [busy, setBusy] = useState<string | null>(null);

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
        value={tab}
        options={[
          { value: "overview", label: t("account.tabOverview") },
          { value: "codes", label: `${t("account.tabCodes")}${state ? ` · ${state.usage.codes}` : ""}` },
          { value: "billing", label: t("account.tabBilling") },
          { value: "settings", label: t("account.tabSettings") },
        ]}
        onChange={(next) => setTab(next as Tab)}
      />

      {error ? <p className="account__error">{error}</p> : null}
      {loading && !state ? <p className="account__loading">{t("account.loading")}</p> : null}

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
                <button type="button" className="btn btn--primary" onClick={onGoToGenerator}>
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
                    <span>{code.scans} {t("dyn.scansUnit")}</span>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </>
      ) : null}

      {tab === "codes" && state ? (
        <Section title={t("account.tabCodes")} hint={`${state.usage.codes} / ${state.limits.codes}`}>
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
                    <span>{code.scans} {t("dyn.scansUnit")}</span>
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
                      {price === 0 ? t("account.free") : `$${money(price)}`}
                    </span>
                    <span className="account-plan-card__period">
                      {price === 0 ? t("account.forever") : period === "year" ? t("account.perYear") : t("account.perMonth")}
                    </span>
                    <span className="account-plan-card__limit">
                      {plan === "free" ? 3 : plan === "pro" ? 50 : 300} {t("account.codesWord")}
                    </span>
                    {active ? (
                      <span className="account-plan-card__current">{t("account.current")}</span>
                    ) : (
                      <button
                        type="button"
                        className="btn btn--primary btn--tiny"
                        disabled={busy === plan || plan === "free"}
                        onClick={() => buy(plan)}
                      >
                        {plan === "free" ? "—" : busy === plan ? t("account.creating") : t("account.pay")}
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
