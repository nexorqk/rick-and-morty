import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Toaster } from 'sonner'
import { Link, Outlet, Route, Routes } from 'react-router-dom'
import { LanguageToggle } from './components/LanguageToggle'
import { ThemeToggle } from './components/ThemeToggle'
import {
  applyTheme,
  persistThemePreference,
  resolveInitialTheme,
  type Theme,
} from './lib/theme'
import { CharacterDetailsPage } from './pages/CharacterDetailsPage'
import { CharacterListPage } from './pages/CharacterListPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

export function AppShell() {
  const { t } = useTranslation()
  const [theme, setTheme] = useState<Theme>(() =>
    resolveInitialTheme({
      root: typeof document === 'undefined' ? null : document.documentElement,
      storage: typeof window === 'undefined' ? null : window.localStorage,
      matchMedia:
        typeof window === 'undefined' ? null : window.matchMedia.bind(window),
    }),
  )

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    applyTheme(theme, document.documentElement)
  }, [theme])

  const handleThemeToggle = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)

    if (typeof window !== 'undefined') {
      persistThemePreference(nextTheme, window.localStorage)
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="eyebrow-row">
          <div className="eyebrow-copy">
            <span className="portal-mark" aria-hidden="true" />
            <p className="eyebrow">{t('shell.eyebrow')}</p>
          </div>

          <div className="header-actions">
            <div className="top-pills" aria-label={t('shell.badgesLabel')}>
              <span>{t('shell.restApiBadge')}</span>
              <span>{t('shell.spaBadge')}</span>
            </div>

            <LanguageToggle />
            <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
          </div>
        </div>

        <Link to="/" className="brand" aria-label={t('shell.brandAriaLabel')}>
          <span className="brand-kicker">{t('shell.brandKicker')}</span>
          <h1>Rick and Morty</h1>
        </Link>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">{t('shell.footer')}</footer>
      <Toaster closeButton richColors position="bottom-right" theme={theme} />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<CharacterListPage />} />
        <Route path="/character/:characterId" element={<CharacterDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
