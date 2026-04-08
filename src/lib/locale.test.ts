import { describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import {
  formatCharacterCreatedDate,
  getStoredLanguagePreference,
  LANGUAGE_STORAGE_KEY,
  persistLanguagePreference,
  resolveInitialLanguage,
  translateGender,
  translateSpecies,
  translateStatus,
} from './locale'

function createStorage(value: string | null) {
  return {
    getItem: () => value,
  }
}

describe('language resolution', () => {
  it('prefers a stored language over the browser preference', () => {
    expect(
      resolveInitialLanguage({
        storage: createStorage('ru'),
        navigator: { language: 'en-US' },
      }),
    ).toBe('ru')
  })

  it('uses the browser language when no stored preference exists', () => {
    expect(
      resolveInitialLanguage({
        storage: createStorage(null),
        navigator: { language: 'ru-RU' },
      }),
    ).toBe('ru')
  })

  it('ignores invalid stored values and falls back to the browser preference', () => {
    expect(
      resolveInitialLanguage({
        storage: createStorage('de'),
        navigator: { language: 'en-GB' },
      }),
    ).toBe('en')
  })
})

describe('language persistence', () => {
  it('writes the selected language to storage', () => {
    const setItem = vi.fn()

    persistLanguagePreference('ru', { setItem })

    expect(setItem).toHaveBeenCalledWith(LANGUAGE_STORAGE_KEY, 'ru')
  })

  it('reads a supported language from storage', () => {
    expect(getStoredLanguagePreference(createStorage('en'))).toBe('en')
  })
})

describe('translated controlled values', () => {
  it('translates known API values using the active locale resources', () => {
    const t = i18n.getFixedT('ru')

    expect(translateStatus('Alive', t)).toBe('Живой')
    expect(translateGender('Genderless', t)).toBe('Без пола')
    expect(translateSpecies('Mythological Creature', t)).toBe('Мифическое существо')
  })

  it('falls back to the original value when no species mapping exists', () => {
    const t = i18n.getFixedT('ru')

    expect(translateSpecies('Parasite', t)).toBe('Parasite')
  })
})

describe('localized date formatting', () => {
  it('formats the same date differently for english and russian', () => {
    const value = '2020-01-02T03:04:05.000Z'
    const english = formatCharacterCreatedDate(value, 'en')
    const russian = formatCharacterCreatedDate(value, 'ru')

    expect(english).toContain('2020')
    expect(russian).toContain('2020')
    expect(english).not.toBe(russian)
  })
})
