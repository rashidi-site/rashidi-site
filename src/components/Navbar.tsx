import { useLanguage } from '../context/useLanguage';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, Pen } from 'lucide-react';
import { useTheme } from '../context/useTheme';

const navLinks = [
  { path: '/', label: 'ہوم' },
  { path: '/poetry', label: 'شاعری' },
  { path: '/quotes', label: 'اقتباسات' },
  { path: '/about', label: 'مصنف' },
  { path: '/gallery', label: 'گیلری' },
  { path: '/blog', label: 'بلاگ' },
  { path: '/saved', label: 'محفوظ' },
  { path: '/contact', label: 'رابطہ' },
];

export default function Navbar() {
  const { t, language, chooseLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const wide = matchMedia("(min-width: 1024px)");
    document.body.style.overflow = "hidden";
    wide.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      document.body.style.overflow = "";
      wide.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-slate-950/95 backdrop-blur-xl shadow-2xl shadow-amber-500/10 border-b border-amber-500/20'
            : 'bg-slate-950/95'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link onClick={() => setIsOpen(false)} to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30"
              >
                <Pen className="w-6 h-6 text-slate-950" />
              </motion.div>
              <div className="brand">
                <h1
                  className="text-base sm:text-xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent"
                  style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                >
                  {t("صدائے دل")}
                </h1>
                <p className="hidden xl:block text-xs text-amber-200/60 tracking-wider">{t("شاعری")} · {t("اسلامی اقتباسات")}</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-amber-400'
                      : 'text-amber-100/80 hover:text-amber-400'
                  }`}
                  style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                >
                  {t(link.label)}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0">
              <select
                aria-label={t("زبان")}
                value={language}
                onChange={event => chooseLanguage(event.target.value)}
                className="language-picker rounded-xl border border-amber-500/40 bg-slate-900 text-amber-200"
              >
                <option lang="ur" value="ur">اردو</option>
                <option lang="en" value="en">English</option>
                <option lang="bn" value="bn">বাংলা</option>
                <option lang="rhg" value="rhg">Rohingya</option>
              </select>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isDark ? t("روشن تھیم") : t("گہری تھیم")} onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.button>



              <button
                aria-label={isOpen ? t("مینو بند کریں") : t("مینو کھولیں")} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-xl" onClick={() => setIsOpen(false)} />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute top-16 sm:top-20 overflow-y-auto overscroll-contain right-0 bottom-0 w-72 max-w-full bg-gradient-to-b from-slate-900 to-slate-950 border-l border-amber-500/20 p-6"
            >
              <div className="space-y-1 pb-10">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-lg transition-all ${
                        location.pathname === link.path
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'text-amber-100/80 hover:bg-amber-500/10 hover:text-amber-400'
                      }`}
                      style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                    >
                      {t(link.label)}
                    </Link>
                  </motion.div>
                ))}
              </div>


            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
