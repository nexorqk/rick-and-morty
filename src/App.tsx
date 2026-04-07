import { Link, Outlet, Route, Routes } from 'react-router-dom'
import { CharacterDetailsPage } from './pages/CharacterDetailsPage'
import { CharacterListPage } from './pages/CharacterListPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

function AppShell() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="eyebrow-row">
          <div className="eyebrow-copy">
            <span className="portal-mark" aria-hidden="true" />
            <p className="eyebrow">Characters. Search the multiverse with live API filters.</p>
          </div>
          <div className="top-pills" aria-label="Application badges">
            <span>REST API</span>
            <span>SPA</span>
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
