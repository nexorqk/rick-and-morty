import { useTranslation } from 'react-i18next'
import {
  DEFAULT_LANGUAGE,
  getNextLanguage,
  isAppLanguage,
  persistLanguagePreference,
  translateLanguageName,
} from '../lib/locale'

export function LanguageToggle() {
  const { i18n, t } = useTranslation()
  const currentLanguage = isAppLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE
  const nextLanguage = getNextLanguage(currentLanguage)

  const handleToggle = () => {
    if (typeof window !== 'undefined') {
      persistLanguagePreference(nextLanguage, window.localStorage)
    }

    void i18n.changeLanguage(nextLanguage)
  }

  return (
    <button
      className="language-toggle"
      type="button"
      onClick={handleToggle}
      aria-label={t('common.switchLanguage', {
        language: translateLanguageName(nextLanguage, t),
      })}
    >
      <span className="language-toggle-copy">
        <span className="language-toggle-kicker">{t('common.language')}</span>
        <span className="language-toggle-state">
          {translateLanguageName(currentLanguage, t)}
        </span>
      </span>

      <span className="language-toggle-track" aria-hidden="true">
        <span className={`language-toggle-chip ${currentLanguage === 'en' ? 'active' : ''}`}>
          EN
        </span>
        <span className={`language-toggle-chip ${currentLanguage === 'ru' ? 'active' : ''}`}>
          RU
        </span>
      </span>
    </button>
  )
}
