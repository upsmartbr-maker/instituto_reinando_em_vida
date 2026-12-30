import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, MapPin, Phone, Mail, Instagram, Facebook, Youtube, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  const { t } = useTranslation();
  const { siteSettings } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Instituto Reinando em Vida
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a
                href={siteSettings.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-colors"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-brand-400 transition-colors">
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('actions')} className="hover:text-brand-400 transition-colors">
                  {t('nav.actions')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('volunteers')} className="hover:text-brand-400 transition-colors">
                  {t('nav.volunteers')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('donations')} className="hover:text-brand-400 transition-colors">
                  {t('nav.donations')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('library')} className="hover:text-brand-400 transition-colors">
                  {t('nav.library')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact')} className="hover:text-brand-400 transition-colors">
                  {t('nav.contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">
              {t('contact.title')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">{siteSettings.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-500 shrink-0" />
                <a href={`tel:${siteSettings.phone}`} className="text-slate-400 hover:text-white">
                  {siteSettings.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-500 shrink-0" />
                <a href={`mailto:${siteSettings.email}`} className="text-slate-400 hover:text-white">
                  {siteSettings.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Direct CTA */}
          <div className="space-y-4 bg-slate-800/60 p-6 rounded-2xl border border-slate-700/50">
            <h4 className="text-white font-bold text-base">
              Apoie Nosso Trabalho
            </h4>
            <p className="text-xs text-slate-400">
              Cada doação é transformada em alimentos, esperança e educação para quem mais precisa.
            </p>
            <button
              onClick={() => setCurrentTab('donations')}
              className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-md shadow-brand-600/30"
            >
              <span>{t('nav.donateNow')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Instituto Reinando em Vida. {t('footer.rights')}
          </div>
          <div className="flex space-x-4">
            <button onClick={() => setCurrentTab('admin')} className="hover:text-slate-400">
              {t('nav.admin')}
            </button>
            <span>•</span>
            <span className="text-slate-400">Organização Social Sem Fins Lucrativos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
