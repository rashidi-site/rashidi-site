import { useLanguage } from '../context/useLanguage';
import { Bookmark, Share2 } from 'lucide-react';
import { useState } from 'react';

export default function ReadingActions({path, title, text, compact=false}: {path:string;title:string;text?:string;compact?:boolean}) {
  const { t } = useLanguage();
  const [feedback, setFeedback] = useState('');
  const [manual, setManual] = useState('');
  const key = 'rashidi:saved:' + path;
  const [saved, setSaved] = useState(() => {try{return !!localStorage.getItem(key)}catch{return false}});
  async function share() {
    const url = new URL(path, window.location.origin).href;
    const content = [text || title, url].join('\n');
    setManual('');
    setFeedback('');
    if (navigator.share) {
      try { await navigator.share({ title, text: text || title, url }); return; }
      catch (error) { if (error instanceof Error && error.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(content);
      setFeedback(t("کاپی ہو گیا"));
    } catch { setManual(content); }
  }
  function toggle() {
    try {
      if (saved) localStorage.removeItem(key);
      else localStorage.setItem(key, title);
      setSaved(!saved);
      setFeedback(saved ? t("فہرست سے ہٹا دیا") : t("اس براؤزر میں محفوظ ہو گیا"));
    } catch { setFeedback(t("اس براؤزر میں محفوظ نہیں ہو سکا")); }
  }
  return <div className="flex flex-wrap items-center gap-2 text-sm text-amber-400">
    <button type="button" aria-label={t("شیئر کریں")} onClick={share} className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500/10 px-3"><Share2 size={18}/>{!compact && t("شیئر کریں")}</button>
    {!compact && <button type="button" aria-pressed={saved} onClick={toggle} className="inline-flex items-center gap-2 rounded-xl bg-amber-500/10 px-3"><Bookmark size={18} fill={saved?'currentColor':'none'}/>{saved?t("محفوظ ہے"):t("محفوظ کریں")}</button>}
    {feedback && <span role="status">{feedback}</span>}
    {manual && <textarea readOnly aria-label={t("کاپی کریں")} dir="auto" value={manual} onFocus={e=>e.target.select()} className="w-full rounded-lg bg-slate-900 p-2"/>}
  </div>;
}
