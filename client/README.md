# JobConnect - Multilingual Job Search Platform

A modern, full-stack job search application with complete internationalization support for 7 languages.

## 🌍 Supported Languages

- **English** (en) - Default
- **Nigerian Pidgin** (ng) - Naija
- **Japanese** (ja) - 日本語  
- **French** (fr) - Français
- **Spanish** (es) - Español
- **Arabic** (ar) - العربية (RTL supported)
- **Chinese** (zh) - 中文

## 🚀 Features

- **Smart Language Detection**: Automatically detects browser language
- **localStorage Persistence**: Remembers user's language preference
- **RTL Support**: Full right-to-left text support for Arabic
- **Instant Language Switching**: Switch languages without page reload
- **Complete Translation Coverage**: All pages and components translated

## 📁 Translation Structure

```
client/
├── public/
│   └── locales/
│       ├── en/translation.json
│       ├── ng/translation.json  
│       ├── ja/translation.json
│       ├── fr/translation.json
│       ├── es/translation.json
│       ├── ar/translation.json
│       └── zh/translation.json
├── src/
│   ├── i18n.js              # i18next configuration
│   └── components/
│       └── language-switcher.tsx  # Language selector component
```

## 🛠 Setup Instructions

### 1. Dependencies (Already Installed)
```bash
npm install i18next react-i18next i18next-browser-languagedetector
```

### 2. Configuration

The i18n system is automatically initialized in `src/main.tsx`:

```tsx
import "./i18n";  // Initializes i18next
```

### 3. Usage in Components

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('nav.home')}</h1>
      <p>{t('home.heroTitle')}</p>
    </div>
  );
}
```

### 4. Language Switcher

The language switcher is available in the navigation bar:

```tsx
import LanguageSwitcher from '@/components/language-switcher';

function Navigation() {
  return (
    <nav>
      {/* other nav items */}
      <LanguageSwitcher />
    </nav>
  );
}
```

## 🎯 Translation Keys Structure

All translations follow a hierarchical structure:

```json
{
  "nav": {
    "home": "Home",
    "jobs": "Browse Jobs",
    "aboutUs": "About Us"
  },
  "home": {
    "heroTitle": "Find Your Dream Job Today",
    "heroSubtitle": "Connect with top employers..."
  },
  "jobs": {
    "title": "Browse Jobs",
    "filters": {
      "type": "Job Type",
      "experience": "Experience Level"
    }
  }
}
```

## 🌐 RTL Support

Arabic language automatically triggers RTL layout:

- Text direction changes to right-to-left
- Layout components reverse their direction
- Spacing and margins adjust automatically
- Custom CSS handles complex RTL scenarios

## 📱 Browser Language Detection

The system automatically:

1. Detects user's browser language
2. Falls back to English if unsupported
3. Saves preference to localStorage
4. Loads saved language on next visit

## 🔧 Adding New Languages

1. Create new translation file: `public/locales/{code}/translation.json`
2. Add language to supported list in `src/i18n.js`
3. Add language option to `src/components/language-switcher.tsx`
4. Translate all keys from English template

## 🎨 Customization

### Add New Translation Keys

1. Add to all language files in same structure
2. Use dot notation: `t('section.subsection.key')`
3. Support interpolation: `t('welcome', { name: 'John' })`

### Modify Language Detection

Edit `src/i18n.js` detection options:

```js
const detectionOptions = {
  order: ['localStorage', 'navigator', 'htmlTag'],
  caches: ['localStorage'],
  // ... other options
};
```

## 🚀 Running the Application

```bash
npm run dev
```

The application will start with full multilingual support. Use the language switcher in the navigation to test different languages.

## 🧪 Testing Languages

1. Open the application
2. Click the language switcher (globe icon) in navigation
3. Select any of the 7 supported languages
4. Navigate through different pages to see translations
5. Check Arabic for RTL layout support

## 📝 Notes

- All strings are externalized to translation files
- No hardcoded text remains in components
- Currency and number formatting adapt to language
- Date formatting respects locale preferences
- Form validation messages are translated