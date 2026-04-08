import { useTranslation } from 'react-i18next'
import type { Theme } from '../lib/theme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useTranslation()
  const isDarkTheme = theme === 'dark'

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={isDarkTheme ? t('common.switchToLightTheme') : t('common.switchToDarkTheme')}
      aria-pressed={isDarkTheme}
    >
      <span className="theme-toggle-copy">
        <span className="theme-toggle-kicker">{t('common.theme')}</span>
        <span className="theme-toggle-state">
          {isDarkTheme ? t('common.themeDark') : t('common.themeLight')}
        </span>
      </span>

      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb" />
      </span>
    </button>
  )
}
