import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Configure language detector
const detectionOptions = {
  order: ['localStorage', 'navigator', 'htmlTag'],
  caches: ['localStorage'],
  lookupLocalStorage: 'i18nextLng',
  checkWhitelist: true
};

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    
    detection: detectionOptions,
    
    // Allow only specific languages
    supportedLngs: ['en', 'ng', 'ja', 'fr', 'es', 'ar', 'zh'],
    
    interpolation: {
      escapeValue: false // React already escapes
    },
    
    react: {
      useSuspense: false
    },

    // Backend configuration for loading translation files
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    }
  });

// Load translation resources dynamically
const loadTranslations = async () => {
  const languages = ['en', 'ng', 'ja', 'fr', 'es', 'ar', 'zh'];
  
  for (const lang of languages) {
    try {
      const response = await fetch(`/locales/${lang}/translation.json`);
      const translation = await response.json();
      i18n.addResourceBundle(lang, 'translation', translation);
    } catch (error) {
      console.warn(`Failed to load ${lang} translations:`, error);
    }
  }
};

// Load translations when i18n is initialized
i18n.on('initialized', () => {
  loadTranslations();
});

// Handle RTL for Arabic
i18n.on('languageChanged', (lng) => {
  const isRTL = lng === 'ar';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lng);
});

export default i18n;