import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import {
  applyDocumentLanguage,
  DEFAULT_LANGUAGE,
  normalizeLanguage,
  resolveInitialLanguage,
} from '../lib/locale'
import en from './resources/en'
import ru from './resources/ru'

const resources = {
  en: {
    translation: en,
  },
  ru: {
    translation: ru,
  },
}

const initialLanguage = resolveInitialLanguage({
  storage: typeof window === 'undefined' ? null : window.localStorage,
  navigator: typeof window === 'undefined' ? null : window.navigator,
})

if (typeof document !== 'undefined') {
  applyDocumentLanguage(initialLanguage, document.documentElement)
}

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources,
    lng: initialLanguage,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: ['en', 'ru'],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    initAsync: false,
  })

  i18n.on('languageChanged', (language) => {
    if (typeof document === 'undefined') {
      return
    }

    applyDocumentLanguage(
      normalizeLanguage(language) ?? DEFAULT_LANGUAGE,
      document.documentElement,
    )
  })
}

export default i18n
