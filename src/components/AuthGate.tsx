import { useEffect, useRef, useState } from "react";
import {
  AuthError,
  googleAvailable,
  login,
  register,
  startGoogle,
  type Account,
} from "../lib/auth";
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
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [google, setGoogle] = useState(false);
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const firstField = useRef<HTMLInputElement | null>(null);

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
    googleAvailable().then(setGoogle);
    const timer = window.setTimeout(() => firstField.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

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
      >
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

        <div className="gate__tabs" role="tablist">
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
        </form>

        {google ? (
          <>
            <div className="gate__divider">
              <span>{t("auth.or")}</span>
            </div>
            <button type="button" className="btn gate__google" onClick={startGoogle}>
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
          </>
        ) : null}

        <p className="gate__note">{t("auth.privacyNote")}</p>
      </div>
    </div>
  );
}
