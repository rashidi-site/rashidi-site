import { useLanguage } from '../context/useLanguage';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { t } = useLanguage();
  return <footer className="border-t border-amber-500/20 bg-slate-950 px-5 py-8">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5">
      <Link to="/" className="text-xl text-amber-400 urdu-text">{t("عبدالواحد راشدی")}</Link>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-amber-100/80">
        <Link to="/about">{t("مصنف")}</Link>
        <Link to="/contact">{t("رابطہ کریں")}</Link>
        <Link to="/privacy">{t("رازداری")}</Link>
        <Link to="/terms">{t("شرائط")}</Link>

      </div>
      <small dir="ltr" className="text-amber-100/70">© {new Date().getFullYear()} {t("عبدالواحد راشدی")}</small>
    </div>
  </footer>;
}
