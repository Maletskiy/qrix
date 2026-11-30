import { useEffect, useRef, useState } from "react";
import {
  AuthError,
  login,
  providersAvailable,
  register,
  requestReset,
  startGithub,
  startGoogle,
  type Providers,
  type Account,
} from "../lib/auth";
import { useSlidingThumb } from "./ui";
import { t } from "../lib/i18n";

type Props = {
  open: boolean;
  /** Что человек пытался сделать — показываем в шапке окна. */
  reason?: string;
  initialMode?: "login" | "register";
  onClose: () => void;
  onSuccess: (account: Account) => void;
};

/**
 * Окно входа и регистрации.
 *
 * Анимация честная: при закрытии сначала проигрывается уход, и только потом
 * окно исчезает из разметки. Фокус уходит в первое поле, Escape закрывает,
 * клик по подложке — тоже.
 */
export default function AuthGate({
  open,
  reason,
  initialMode = "register",
  onClose,
  onSuccess,
}: Props) {
  const [mode, setMode] = useState<"login" | "register" | "reset">(initialMode);
  const [email, setEmail] = useState("");
  const [resetSent, setResetSent] = useState<{ sent: boolean; devToken?: string } | null>(null);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [providers, setProviders] = useState<Providers>({ google: false, github: false });
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const firstField = useRef<HTMLInputElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  // подложка табов ведёт себя как остальные переключатели в приложении
  const thumb = useSlidingThumb(tabsRef, ".gate__tab.is-active", [mode, open]);

  // появление: сначала монтируем скрытым, потом включаем — иначе нет перехода
  useEffect(() => {
    if (!open) return;
    setError(null);
    setMode(initialMode);
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    providersAvailable().then(setProviders);
    const timer = window.setTimeout(() => firstField.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  /**
   * Высота окна равна содержимому, но меняется плавно: при переключении
   * «Регистрация ↔ Вход» появляется подсказка к паролю, и без анимации
   * окно прыгает.
   */
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const body = bodyRef.current;
    if (!dialog || !body) return;

    const apply = (animate: boolean) => {
      if (!animate) dialog.style.transition = "none";
      const cs = getComputedStyle(dialog);
      const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      dialog.style.height = `${Math.round(body.scrollHeight + pad)}px`;
      if (!animate) {
        requestAnimationFrame(() => {
          dialog.style.transition = "";
        });
      }
    };

    apply(false);
    const observer = new ResizeObserver(() => apply(true));
    observer.observe(body);
    return () => observer.disconnect();
  }, [open, mode, error, providers]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKey);
    // фон не должен прокручиваться под окном
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const requestClose = () => {
    if (busy) return;
    // сначала уход, потом размонтирование
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setLeaving(true);
    window.setTimeout(
      () => {
        setVisible(false);
        setLeaving(false);
        onClose();
      },
      reduced ? 0 : 180
    );
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      if (mode === "reset") {
        setResetSent(await requestReset(email));
        return;
      }
      const account =
        mode === "login" ? await login(email, password) : await register(email, password);
      onSuccess(account);
    } catch (err) {
      setError(err instanceof AuthError ? err.message : t("auth.errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className={
        "gate" +
        (visible && !leaving ? " is-visible" : "") +
        (leaving ? " is-leaving" : "")
      }
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        className="gate__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        ref={dialogRef}
      >
        <div className="gate__body" ref={bodyRef}>
        <button
          type="button"
          className="gate__close"
          aria-label={t("aria.close")}
          onClick={requestClose}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2 className="gate__title" id="gate-title">
          {mode === "login" ? t("auth.loginTitle") : t("auth.registerTitle")}
        </h2>
        {reason ? <p className="gate__reason">{reason}</p> : null}

        <div className="gate__tabs" role="tablist" ref={tabsRef}>
          {thumb ? (
            <span
              className="gate__thumb"
              aria-hidden="true"
              style={{
                transform: `translate(${thumb.left}px, ${thumb.top}px)`,
                width: thumb.width,
                height: thumb.height,
              }}
            />
          ) : null}
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            className={"gate__tab" + (mode === "register" ? " is-active" : "")}
            onClick={() => {
              setMode("register");
              setError(null);
            }}
          >
            {t("auth.register")}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={"gate__tab" + (mode === "login" ? " is-active" : "")}
            onClick={() => {
              setMode("login");
              setError(null);
            }}
          >
            {t("auth.login")}
          </button>
        </div>

        <form className="gate__form" onSubmit={submit}>
          {mode === "reset" ? (
            <>
              <p className="gate__reason">{t("auth.resetHint")}</p>
              <label className="field">
                <span className="field__label">{t("auth.email")}</span>
                <input
                  ref={firstField}
                  className="input"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              {resetSent ? (
                <p className="gate__ok">
                  {t("auth.resetSent")}
                  {resetSent.devToken ? (
                    <>
                      {" "}
                      <a className="dyn-link" href={`/reset?token=${resetSent.devToken}`}>
                        {t("auth.resetDev")}
                      </a>
                    </>
                  ) : null}
                </p>
              ) : null}

              {error ? (
                <p className="gate__error" role="alert">
                  {error}
                </p>
              ) : null}

              <button type="submit" className="btn btn--primary gate__submit" disabled={busy}>
                {busy ? t("auth.wait") : t("auth.resetSend")}
              </button>

              <button
                type="button"
                className="dyn-link gate__back"
                onClick={() => {
                  setMode("login");
                  setResetSent(null);
                  setError(null);
                }}
              >
                {t("auth.back")}
              </button>
            </>
          ) : (
            <>
              <label className="field">
                <span className="field__label">{t("auth.email")}</span>
                <input
                  ref={firstField}
                  className="input"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <label className="field">
                <span className="field__label">{t("auth.password")}</span>
                <input
                  className="input"
                  type="password"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                {mode === "register" ? (
                  <span className="field__hint">{t("auth.passwordHint")}</span>
                ) : null}
              </label>

              {error ? (
                <p className="gate__error" role="alert">
                  {error}
                </p>
              ) : null}

              <button type="submit" className="btn btn--primary gate__submit" disabled={busy}>
                {busy ? t("auth.wait") : mode === "login" ? t("auth.login") : t("auth.register")}
              </button>

              {mode === "login" ? (
                <button
                  type="button"
                  className="dyn-link gate__forgot"
                  onClick={() => {
                    setMode("reset");
                    setError(null);
                    setResetSent(null);
                  }}
                >
                  {t("auth.forgot")}
                </button>
              ) : null}
            </>
          )}
        </form>

        {providers.google || providers.github ? (
          <>
            <div className="gate__divider">
              <span>{t("auth.or")}</span>
            </div>
            <div className="gate__providers">
              {providers.google ? (
                <button type="button" className="btn gate__provider" onClick={startGoogle}>
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M45.1 24.5c0-1.6-.1-2.8-.4-4H24v7.3h12c-.2 2-1.5 5-4.3 7l6.6 5.1c3.9-3.6 6.8-8.9 6.8-15.4z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 46c5.9 0 10.9-1.9 14.5-5.1l-6.6-5.1c-1.8 1.3-4.2 2.2-7.9 2.2-5.7 0-10.6-3.8-12.3-9l-6.8 5.2C8.5 41 15.6 46 24 46z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M11.7 29c-.3-.9-.5-1.9-.5-3s.2-2.1.5-3l-6.8-5.2C3.7 20.4 3 22.1 3 26s.7 5.6 1.9 8.2L11.7 29z"
                    />
                    <path
                      fill="#EA4335"
                      d="M24 10.9c3.2 0 6 1.1 8.2 3.2l6.1-6.1C34.9 4.4 29.9 2 24 2 15.6 2 8.5 7 4.9 14.8L11.7 20c1.7-5.2 6.6-9.1 12.3-9.1z"
                    />
                  </svg>
                  {t("auth.google")}
                </button>
              ) : null}
              {providers.github ? (
                <button type="button" className="btn gate__provider" onClick={startGithub}>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"
                    />
                  </svg>
                  {t("auth.github")}
                </button>
              ) : null}
            </div>
          </>
        ) : null}
        </div>
      </div>
    </div>
  );
}
