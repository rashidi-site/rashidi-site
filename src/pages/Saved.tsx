import { useLanguage } from '../context/useLanguage';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const prefix = 'rashidi:saved:';
function readSaved() {
  try {
    return Object.keys(localStorage).filter(key => /^rashidi:saved:\/(blog|poetry)\/[^/?#]+$/.test(key))
      .map(key => ({key, path:key.slice(prefix.length), title:localStorage.getItem(key)}));
  } catch { return null; }
}

export default function Saved() {
  const { t } = useLanguage();
  const [items, setItems] = useState(readSaved);
  const [error, setError] = useState(false);
  return <main className="mx-auto min-h-[75svh] max-w-3xl px-5 pb-16 pt-32">
    <h1 className="text-3xl text-amber-400 urdu-text">{t("محفوظ تحریریں")}</h1>
    <p className="my-6 leading-8 text-amber-100/80">{t("یہ فہرست صرف اسی براؤزر میں محفوظ رہتی ہے۔")}</p>
    {(!items || error) && <p role="alert">{t("براؤزر میں محفوظ فہرست دستیاب نہیں۔")}</p>}
    {items?.length === 0 && <p className="my-8">{t("کوئی نظم یا مضمون پڑھتے وقت «محفوظ کریں» دبائیں۔")}</p>}
    {items?.map(item => <div key={item.key} className="mb-4 flex items-center justify-between gap-4 rounded-xl border border-amber-400/20 p-4">
      <Link className="urdu-text text-lg text-amber-300" to={item.path}>{item.title}</Link>
      <button className="shrink-0 text-sm underline" onClick={() => {
        try { localStorage.removeItem(item.key); setItems(readSaved()); } catch { setError(true); }
      }}>{t("ہٹائیں")}</button>
    </div>)}
    <div className="mt-8 flex gap-6 text-amber-400"><Link to="/poetry">{t("شاعری پڑھیں")}</Link><Link to="/blog">{t("مضامین پڑھیں")}</Link></div>
  </main>;
}
