import { useEffect, useState } from 'react'
import { Toaster } from 'sonner'
import { Link, Outlet, Route, Routes } from 'react-router-dom'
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
            <p className="eyebrow">Characters. Search the multiverse with live API filters.</p>
          </div>

          <div className="header-actions">
            <div className="top-pills" aria-label="Application badges">
              <span>REST API</span>
              <span>SPA</span>
            </div>

            <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
          </div>
        </div>

        <Link to="/" className="brand" aria-label="Go to the character list">
          <span className="brand-kicker">Interdimensional directory</span>
          <h1>Rick and Morty</h1>
        </Link>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">Made with love for portal travelers.</footer>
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
