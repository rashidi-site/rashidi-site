import { useLanguage } from '../context/useLanguage';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { createMessage } from '../services/messageService';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: new URLSearchParams(window.location.search).get('subject')?.slice(0, 300) || '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value.trim()]),
    ) as typeof formData;

    if (!payload.name || !payload.subject || !payload.message || !/^\S+@\S+\.\S+$/.test(payload.email)) {
      setStatus('error');
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus('idle');

    try {
      await createMessage(payload);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <div className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/30 to-transparent" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
              <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                {t("رابطہ کریں")}
              </span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1  gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="p-4 sm:p-8 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-amber-500/10">
              <h2 className="text-2xl font-bold text-amber-400 mb-6" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
                {t("پیغام بھیجیں")}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-amber-200/80 text-sm mb-2" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
                      {t("آپ کا نام")}
                    </label>
                    <input
                      type="text"
                      id="name" dir="auto" maxLength={150} value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-amber-500/20 text-white placeholder-amber-200/40 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder={t("نام")}
                      style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-amber-200/80 text-sm mb-2" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
                      {t("ای میل")}
                    </label>
                    <input
                      type="email"
                      id="email" dir="ltr" maxLength={254} value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-amber-500/20 text-white placeholder-amber-200/40 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder={t("ای میل")}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-amber-200/80 text-sm mb-2" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
                    {t("موضوع")}
                  </label>
                  <input
                    type="text"
                    id="subject" dir="auto" maxLength={300} value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-amber-500/20 text-white placeholder-amber-200/40 focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder={t("موضوع")}
                    style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-amber-200/80 text-sm mb-2" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
                    {t("پیغام")}
                  </label>
                  <textarea
                    id="message" dir="auto" maxLength={10000} value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-amber-500/20 text-white placeholder-amber-200/40 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    placeholder={t("اپنا پیغام لکھیں...")}
                    style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30"
                  style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                >
                  {isSubmitting ? t("بھیجا جا رہا ہے…") : t("پیغام بھیجیں")}
                  <Send className="w-5 h-5" />
                </motion.button>
                {status === 'success' && <p role="status" className="text-sm text-emerald-400">{t("آپ کا پیغام بھیج دیا گیا ہے۔")}</p>}
                {status === 'error' && <p role="alert" className="text-sm text-red-400">{t("پیغام نہیں بھیجا جا سکا۔ معلومات اور انٹرنیٹ کنکشن چیک کریں۔")}</p>}
              </form>
            </div>
          </motion.div>


        </div>
      </div>
    </div>
  );
}
