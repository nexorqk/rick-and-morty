import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from './App'
import i18n from './i18n'
import { LANGUAGE_STORAGE_KEY } from './lib/locale'
import { THEME_STORAGE_KEY } from './lib/theme'

vi.mock('sonner', () => ({
  Toaster: () => null,
  toast: {
    error: vi.fn(),
  },
}))

function createMatchMedia(matches: boolean) {
  return vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

function renderAppShell() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<div>Stub page</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

const originalMatchMedia = window.matchMedia

beforeEach(async () => {
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  await i18n.changeLanguage('en')
})

afterEach(() => {
  cleanup()
  window.matchMedia = originalMatchMedia
  vi.restoreAllMocks()
})

describe('AppShell controls', () => {
  it('renders the toggle and applies the system theme by default', async () => {
    window.matchMedia = createMatchMedia(true) as typeof window.matchMedia

    renderAppShell()

    expect(
      screen.getByRole('button', { name: /switch to light theme/i }),
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe('dark')
    })
  })

  it('updates the root theme attribute and persists the selected mode', async () => {
    window.matchMedia = createMatchMedia(false) as typeof window.matchMedia
    const user = userEvent.setup()

    renderAppShell()

    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }))

    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe('dark')
    })

    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(
      screen.getByRole('button', { name: /switch to light theme/i }),
    ).toBeInTheDocument()
  })

  it('switches the app language and persists the selected locale', async () => {
    window.matchMedia = createMatchMedia(false) as typeof window.matchMedia
    const user = userEvent.setup()

    renderAppShell()

    await user.click(screen.getByRole('button', { name: /switch language to russian/i }))

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('ru')
    })

    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ru')
    expect(screen.getByText('Межпространственный каталог')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /переключить язык на английский/i }),
    ).toBeInTheDocument()
  })
})
