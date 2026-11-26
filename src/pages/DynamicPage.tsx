import DynamicPanel from "../components/DynamicPanel";
import { t } from "../lib/i18n";

type Props = {
  /** Подставить короткий адрес в генератор QR и перейти на его страницу. */
  onUseLink: (url: string) => void;
};

/** Страница динамических кодов: всё про короткий адрес и статистику. */
export default function DynamicPage({ onUseLink }: Props) {
  return (
    <main className="page page--narrow">
      <header className="page__head">
        <h2 className="page__title">{t("dyn.title")}</h2>
        <p className="page__lead">{t("dyn.pageLead")}</p>
      </header>

      <DynamicPanel onUseLink={onUseLink} />

      <p className="page__note">{t("dyn.pageNote")}</p>
    </main>
  );
}
