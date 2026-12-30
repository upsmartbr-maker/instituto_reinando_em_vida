import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Globe, Menu, X, Shield, ChevronDown } from 'lucide-react';
import { rtlLanguages } from '../i18n/i18n';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const languages = [
  { code: 'pt-BR', name: 'Português', flag: '🇧🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fa', name: 'فارسی', flag: '🇮🇷' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const { t, i18n } = useTranslation();
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLangObj = languages.find((l) => l.code === i18n.language) || languages[0];
  const isRtl = rtlLanguages.includes(i18n.language);

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'actions', label: t('nav.actions') },
    { id: 'volunteers', label: t('nav.volunteers') },
    { id: 'donations', label: t('nav.donations') },
    { id: 'library', label: t('nav.library') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setLangDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center space-x-3 group focus:outline-none text-left"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-600 to-ocean-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Heart className="w-6 h-6 fill-current text-white" />
          </div>
          <div>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight block leading-none">
              Instituto Reinando em Vida
            </span>
            <span className="text-xs font-medium text-brand-600 tracking-wider uppercase block mt-1">
              Transformando Histórias
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navLinks.map((link) => {
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setCurrentTab(link.id)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-brand-600 bg-brand-50'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Language Selector, Admin & CTA */}
        <div className="hidden lg:flex items-center space-x-3">
          
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-medium text-slate-700 transition-colors"
            >
              <Globe className="w-4 h-4 text-brand-600" />
              <span>{currentLangObj.flag} {currentLangObj.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div className={`absolute ${isRtl ? 'left-0' : 'right-0'} mt-2 w-44 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50 animate-in fade-in duration-150`}>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`w-full text-left px-4 py-2 text-sm flex items-center space-x-2 transition-colors ${
                      i18n.language === lang.code
                        ? 'bg-brand-50 text-brand-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Admin Panel Button */}
          <button
            onClick={() => setCurrentTab('admin')}
            title={t('nav.admin')}
            className={`p-2.5 rounded-lg border text-slate-600 transition-colors ${
              currentTab === 'admin'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Shield className="w-4 h-4" />
          </button>

          {/* Donate CTA Button */}
          <button
            onClick={() => setCurrentTab('donations')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 hover:from-brand-700 hover:to-ocean-700 text-white font-bold text-sm shadow-md shadow-brand-600/25 hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {t('nav.donateNow')}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                  currentTab === link.id
                    ? 'text-brand-600 bg-brand-50'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col space-y-3">
            {/* Language Selector in Mobile */}
            <div className="grid grid-cols-3 gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-medium border text-center ${
                    i18n.language === lang.code
                      ? 'border-brand-500 bg-brand-50 text-brand-700 font-bold'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {lang.flag} {lang.name}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => {
                  setCurrentTab('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-1/3 py-2.5 border border-slate-200 text-slate-700 rounded-xl font-medium text-sm flex items-center justify-center space-x-1"
              >
                <Shield className="w-4 h-4 mr-1" />
                <span>Admin</span>
              </button>
              <button
                onClick={() => {
                  setCurrentTab('donations');
                  setMobileMenuOpen(false);
                }}
                className="w-2/3 py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm text-center shadow-md shadow-brand-600/20"
              >
                {t('nav.donateNow')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
