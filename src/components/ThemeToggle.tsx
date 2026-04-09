import { useTranslation } from 'react-i18next'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import type { Theme } from '../lib/theme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useTranslation()
  const isDarkTheme = theme === 'dark'

  return (
    <Switch
      className="theme-toggle"
      size="custom"
      checked={isDarkTheme}
      onCheckedChange={() => onToggle()}
      aria-label={isDarkTheme ? t('common.switchToLightTheme') : t('common.switchToDarkTheme')}
    >
      <span className="theme-toggle-copy">
        <span className="theme-toggle-kicker">{t('common.theme')}</span>
        <span className="theme-toggle-state">
          {isDarkTheme ? t('common.themeDark') : t('common.themeLight')}
        </span>
      </span>

      <span className="theme-toggle-track" aria-hidden="true">
        <SwitchThumb className="theme-toggle-thumb" />
      </span>
    </Switch>
  )
}
