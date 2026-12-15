import { Link } from 'react-router-dom';
import { Feather } from 'lucide-react';

export default function About() {
  return <main className="mx-auto max-w-3xl px-5 pb-20 pt-36 text-center">
    <Feather className="mx-auto mb-6 text-amber-500" size={48}/>
    <p className="text-amber-200">مصنف کے بارے میں</p>
    <h1 className="my-6 text-4xl font-bold text-amber-400 sm:text-5xl" style={{fontFamily:'Noto Nastaliq Urdu, serif'}}>عبدالواحد راشدی</h1>
    <p className="mx-auto max-w-xl text-xl leading-[2.5] text-amber-100/80" style={{fontFamily:'Noto Nastaliq Urdu, serif'}}>
      یہاں آپ عبدالواحد راشدی کی اردو شاعری اور مضامین پڑھ سکتے ہیں۔ اسلامی اقتباسات کے لیے الگ مجموعہ بھی موجود ہے۔
    </p>
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      <Link className="rounded-xl bg-amber-400 px-6 py-3 text-slate-950" to="/poetry">شاعری پڑھیں</Link>
      <Link className="rounded-xl border border-amber-400/40 px-6 py-3 text-amber-300" to="/blog">مضامین پڑھیں</Link>
      <Link className="rounded-xl border border-amber-400/40 px-6 py-3 text-amber-300" to="/contact">مصنف سے رابطہ</Link>
    </div>
  </main>;
}
