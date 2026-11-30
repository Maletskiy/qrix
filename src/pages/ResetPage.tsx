import { useEffect, useState } from "react";
import { confirmReset } from "../lib/auth";
import { t } from "../lib/i18n";
import { hrefOf } from "../lib/router";

/**
 * Страница по ссылке из письма: задать новый пароль.
 *
 * Токен берём из адреса, после успеха ссылка бесполезна — сервер хранит
 * только хеш и удаляет запись при первом использовании.
 */
export default function ResetPage({ token }: { token: string }) {
  const [next, setNext] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(Boolean(token));

  useEffect(() => {
    setChecking(false);
  }, [token]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      await confirmReset(token, next);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <main className="account-page">
      <h1 className="account__title">{t("reset.title")}</h1>
      {!token || checking ? (
        <p className="account__note">{t("reset.badLink")}</p>
      ) : done ? (
        <p className="account__ok">
          {t("reset.done")}{" "}
          <a className="dyn-link" href={hrefOf("qr")}>
            {t("reset.toLogin")}
          </a>
        </p>
      ) : (
        <form className="account-settings" onSubmit={submit}>
          <label className="field">
            <span className="field__label">{t("reset.newPassword")}</span>
            <input
              className="input"
              type="password"
              minLength={8}
              autoComplete="new-password"
              value={next}
              onChange={(event) => setNext(event.target.value)}
              required
            />
            <span className="field__hint">{t("auth.passwordHint")}</span>
          </label>
          {error ? <p className="account__error">{error}</p> : null}
          <button type="submit" className="btn btn--primary" disabled={next.length < 8}>
            {t("reset.save")}
          </button>
        </form>
      )}
    </main>
  );
}
