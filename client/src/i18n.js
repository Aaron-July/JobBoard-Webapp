import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';

// Configure language detector
const detectionOptions = {
  order: ['localStorage', 'navigator'],
  lookupLocalStorage: 'language',
  caches: ['localStorage'],
  excludeCacheFor: ['cimode']
};

// Helper function to format camelCase/snake_case to readable text
function formatReadableText(text) {
  if (!text) return '';
  
  return text
    .replace(/([a-z])([A-Z])/g, '$1 $2') // camelCase to words
    .replace(/[_-]/g, ' ') // snake_case/kebab-case to words
    .replace(/\b\w/g, l => l.toUpperCase()) // Capitalize each word
    .trim();
}

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    detection: detectionOptions,
    fallbackLng: 'en',
    supportedLngs: ['en', 'ja'],
    debug: true,
    backend: {
      loadPath: '/locales/{{lng}}/translation.json'
    },
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    },
    // Improved fallback handling to prevent raw keys
    returnNull: false,
    returnEmptyString: false,
    saveMissing: false,
    missingKeyHandler: (lng, ns, key, fallbackValue) => {
      console.warn(`🔤 Missing translation key: "${key}" for language: ${lng}`);
      
      // Return fallback for known missing keys
      if (fallbackValue && fallbackValue !== key) return fallbackValue;
      
      // Parse key components for intelligent fallbacks
      const keyParts = key.split('.');
      const lastPart = keyParts[keyParts.length - 1];
      const secondLastPart = keyParts[keyParts.length - 2];
      
      // Content-specific intelligent fallbacks
      const contentFallbacks = {
        // Navigation and UI
        'title': 'Content Title',
        'subtitle': 'Content Subtitle', 
        'description': 'Content Description',
        'heroTitle': 'Welcome to JobConnect',
        'heroSubtitle': 'Find your dream job today',
        
        // Form fields
        'name': 'Name',
        'email': 'Email',
        'message': 'Message',
        'subject': 'Subject',
        'fullName': 'Full Name',
        'placeholder': 'Enter text here',
        
        // Actions
        'submit': 'Submit',
        'save': 'Save',
        'cancel': 'Cancel',
        'edit': 'Edit',
        'delete': 'Delete',
        'create': 'Create',
        'update': 'Update',
        'view': 'View',
        'browse': 'Browse',
        'search': 'Search',
        'filter': 'Filter',
        'apply': 'Apply',
        'clear': 'Clear',
        'back': 'Back',
        
        // Status messages
        'loading': 'Loading...',
        'success': 'Success!',
        'error': 'An error occurred',
        'notFound': 'Content not found',
        'unavailable': 'Content temporarily unavailable',
        'sending': 'Sending...',
        
        // CMS content
        'content': 'Content',
        'text': 'Text Content',
        'image': 'Image',
        'video': 'Video',
        'link': 'Link',
        'button': 'Button'
      };
      
      // Check for exact match in fallbacks
      if (contentFallbacks[lastPart]) {
        return contentFallbacks[lastPart];
      }
      
      // Context-aware fallbacks based on parent keys
      if (secondLastPart === 'nav' || secondLastPart === 'navigation') {
        return formatReadableText(lastPart) || 'Navigation';
      }
      
      if (secondLastPart === 'cms' || keyParts.includes('cms')) {
        return 'Content unavailable - please check CMS';
      }
      
      if (keyParts.includes('error') || keyParts.includes('validation')) {
        return 'Please check your input';
      }
      
      if (keyParts.includes('faq')) {
        return 'Frequently Asked Question';
      }
      
      // Format the key to be more readable as final fallback
      return formatReadableText(lastPart) || 'Content unavailable';
    }
  });

export default i18n;