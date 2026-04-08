import { describe, expect, it } from 'vitest'
import { resolveInitialTheme } from './theme'

function createStorage(value: string | null) {
  return {
    getItem: () => value,
  }
}

function createMatchMedia(matches: boolean) {
  return () => ({ matches })
}

describe('resolveInitialTheme', () => {
  it('uses the system theme when no stored preference exists', () => {
    expect(
      resolveInitialTheme({
        root: null,
        storage: createStorage(null),
        matchMedia: createMatchMedia(true),
      }),
    ).toBe('dark')
  })

  it('prefers a stored theme over the system setting', () => {
    expect(
      resolveInitialTheme({
        root: null,
        storage: createStorage('light'),
        matchMedia: createMatchMedia(true),
      }),
    ).toBe('light')
  })

  it('ignores invalid stored values and falls back to the system theme', () => {
    expect(
      resolveInitialTheme({
        root: null,
        storage: createStorage('midnight'),
        matchMedia: createMatchMedia(false),
      }),
    ).toBe('light')
  })
})
