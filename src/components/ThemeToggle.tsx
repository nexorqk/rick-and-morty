import type { Theme } from '../lib/theme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDarkTheme = theme === 'dark'

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={isDarkTheme ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDarkTheme}
    >
      <span className="theme-toggle-copy">
        <span className="theme-toggle-kicker">Theme</span>
        <span className="theme-toggle-state">{isDarkTheme ? 'Dark' : 'Light'}</span>
      </span>

      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb" />
      </span>
    </button>
  )
}
