import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import pt from './locales/pt.json';
import en from './locales/en.json';
import de from './locales/de.json';
import ar from './locales/ar.json';
import fr from './locales/fr.json';
import es from './locales/es.json';
import fa from './locales/fa.json';

const resources = {
  'pt-BR': { translation: pt },
  'en': { translation: en },
  'de': { translation: de },
  'ar': { translation: ar },
  'fr': { translation: fr },
  'es': { translation: es },
  'fa': { translation: fa },
};

export const rtlLanguages = ['ar', 'fa'];

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'pt-BR', // default language
    fallbackLng: 'pt-BR',
    interpolation: {
      escapeValue: false, // react already handles escaping
    },
  });

// Handle text direction (RTL vs LTR)
i18n.on('languageChanged', (lng) => {
  const isRtl = rtlLanguages.includes(lng);
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
});

export default i18n;
