import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Placeholder empty resources - later populated
const resources = {
  en: { translation: { "nav.home": "Home" } },
  ml: { translation: { "nav.home": "ഹോം" } },
  hi: { translation: { "nav.home": "होम" } },
  bn: { translation: { "nav.home": "বাড়ি" } },
  ta: { translation: { "nav.home": "முகப்பு" } },
  te: { translation: { "nav.home": "హోమ్" } },
  kn: { translation: { "nav.home": "ಮುಖಪುಟ" } },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
