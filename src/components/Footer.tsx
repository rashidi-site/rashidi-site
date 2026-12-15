import { Link } from 'react-router-dom';

export default function Footer() {
  return <footer className="border-t border-amber-500/20 bg-slate-950 px-5 py-8">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5">
      <Link to="/" className="text-xl text-amber-400 urdu-text">عبدالواحد راشدی</Link>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-amber-100/80">
        <Link to="/about">مصنف</Link>
        <Link to="/contact">رابطہ کریں</Link>
        <Link to="/privacy">رازداری</Link>
        <Link to="/terms">شرائط</Link>

      </div>
      <small dir="ltr" className="text-amber-100/70">© {new Date().getFullYear()} Abdul Wahed Rashidi</small>
    </div>
  </footer>;
}
