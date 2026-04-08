export const THEME_STORAGE_KEY = 'rick-and-morty-theme'
export const DARK_THEME_MEDIA_QUERY = '(prefers-color-scheme: dark)'

export type Theme = 'light' | 'dark'

type ThemeRoot = Pick<HTMLElement, 'dataset' | 'setAttribute'>
type StorageReader = Pick<Storage, 'getItem'>
type StorageWriter = Pick<Storage, 'setItem'>
type MatchMediaResolver = (query: string) => Pick<MediaQueryList, 'matches'>

export function isTheme(value: string | null | undefined): value is Theme {
  return value === 'light' || value === 'dark'
}

export function getDocumentTheme(root?: Pick<HTMLElement, 'dataset'> | null): Theme | null {
  return isTheme(root?.dataset.theme) ? root.dataset.theme : null
}

export function getStoredThemePreference(storage?: StorageReader | null): Theme | null {
  if (!storage) {
    return null
  }

  try {
    const theme = storage.getItem(THEME_STORAGE_KEY)
    return isTheme(theme) ? theme : null
  } catch {
    return null
  }
}

export function getSystemTheme(matchMedia?: MatchMediaResolver | null): Theme {
  return matchMedia?.(DARK_THEME_MEDIA_QUERY).matches ? 'dark' : 'light'
}

export function resolveInitialTheme({
  root,
  storage,
  matchMedia,
}: {
  root?: Pick<HTMLElement, 'dataset'> | null
  storage?: StorageReader | null
  matchMedia?: MatchMediaResolver | null
} = {}): Theme {
  return (
    getDocumentTheme(root) ??
    getStoredThemePreference(storage) ??
    getSystemTheme(matchMedia)
  )
}

export function applyTheme(theme: Theme, root?: ThemeRoot | null) {
  root?.setAttribute('data-theme', theme)
}

export function persistThemePreference(theme: Theme, storage?: StorageWriter | null) {
  if (!storage) {
    return
  }

  try {
    storage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage failures so theme switching still works in-memory.
  }
}
