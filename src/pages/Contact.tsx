import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Send, CheckCircle2, MessageCircle, Instagram, Facebook, Youtube } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Contact: React.FC = () => {
  const { t } = useTranslation();
  const { siteSettings } = useApp();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200 inline-flex items-center space-x-1">
          <Mail className="w-3.5 h-3.5 mr-1" />
          <span>Fale Conosco</span>
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          {t('contact.title')}
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Dynamic Contact Cards & Social Links */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6">
            <h3 className="text-xl font-extrabold text-slate-900 border-b pb-4">
              Informações Oficiais
            </h3>

            {/* Address */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t('contact.addressHeader')}
                </span>
                <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                  {siteSettings.address}
                </p>
              </div>
            </div>

            {/* Phone / WhatsApp */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-ocean-50 text-ocean-600 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t('contact.phoneHeader')}
                </span>
                <p className="text-sm font-semibold text-slate-800">
                  <a href={`tel:${siteSettings.phone}`} className="hover:text-brand-600">
                    {siteSettings.phone}
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t('contact.emailHeader')}
                </span>
                <p className="text-sm font-semibold text-slate-800">
                  <a href={`mailto:${siteSettings.email}`} className="hover:text-brand-600">
                    {siteSettings.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Social Links Bar */}
            <div className="pt-4 border-t border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                Redes Sociais Oficiais:
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href={siteSettings.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-brand-600 hover:text-white text-slate-700 flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={siteSettings.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-brand-600 hover:text-white text-slate-700 flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={siteSettings.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-brand-600 hover:text-white text-slate-700 flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={siteSettings.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Embedded Map Container */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md h-64 relative">
            <iframe
              title="Google Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197576579222!2d-46.6548777!3d-23.5613388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1680000000000!5m2!1spt-BR!2sbr"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl space-y-6">
          <h3 className="text-2xl font-extrabold text-slate-900 border-b pb-4">
            Envie sua Mensagem
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  {t('contact.name')} *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Seu nome completo"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-900 text-sm font-medium outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  {t('contact.email')} *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="seu.email@exemplo.com"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-900 text-sm font-medium outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {t('contact.subject')} *
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Ex: Parceria / Dúvida sobre doação"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-900 text-sm font-medium outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {t('contact.message')} *
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Escreva sua mensagem aqui..."
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-brand-500 text-slate-900 text-sm font-medium outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-base shadow-lg shadow-brand-600/30 flex items-center justify-center space-x-2 transition-transform active:scale-98"
            >
              <Send className="w-5 h-5" />
              <span>{t('contact.send')}</span>
            </button>
          </form>

          {sent && (
            <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-800 text-sm font-bold flex items-center space-x-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5" />
              <span>{t('contact.sentSuccess')}</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
