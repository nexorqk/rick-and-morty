import type { TFunction } from 'i18next'

export const LANGUAGE_STORAGE_KEY = 'rick-and-morty-language'
export const DEFAULT_LANGUAGE = 'en'
export const SUPPORTED_LANGUAGES = ['en', 'ru'] as const

export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number]

type StorageReader = Pick<Storage, 'getItem'>
type StorageWriter = Pick<Storage, 'setItem'>
type LanguageRoot = Pick<HTMLElement, 'lang'>
type NavigatorLike = Pick<Navigator, 'language'>

const STATUS_TRANSLATION_KEYS = {
  alive: 'alive',
  dead: 'dead',
  unknown: 'unknown',
} as const

const GENDER_TRANSLATION_KEYS = {
  female: 'female',
  male: 'male',
  genderless: 'genderless',
  unknown: 'unknown',
} as const

const SPECIES_TRANSLATION_KEYS = {
  Human: 'human',
  Alien: 'alien',
  Humanoid: 'humanoid',
  Robot: 'robot',
  Animal: 'animal',
  'Mythological Creature': 'mythologicalCreature',
  Cronenberg: 'cronenberg',
  Disease: 'disease',
  Poopybutthole: 'poopybutthole',
  unknown: 'unknown',
} as const

export function isAppLanguage(value: string | null | undefined): value is AppLanguage {
  return value === 'en' || value === 'ru'
}

export function normalizeLanguage(value: string | null | undefined): AppLanguage | null {
  if (!value) {
    return null
  }

  const normalized = value.trim().toLowerCase()

  if (normalized === 'en' || normalized.startsWith('en-')) {
    return 'en'
  }

  if (normalized === 'ru' || normalized.startsWith('ru-')) {
    return 'ru'
  }

  return null
}

export function getStoredLanguagePreference(storage?: StorageReader | null): AppLanguage | null {
  if (!storage) {
    return null
  }

  try {
    return normalizeLanguage(storage.getItem(LANGUAGE_STORAGE_KEY))
  } catch {
    return null
  }
}

export function getBrowserLanguage(navigatorLike?: NavigatorLike | null): AppLanguage {
  return normalizeLanguage(navigatorLike?.language) ?? DEFAULT_LANGUAGE
}

export function resolveInitialLanguage({
  storage,
  navigator,
}: {
  storage?: StorageReader | null
  navigator?: NavigatorLike | null
} = {}): AppLanguage {
  return getStoredLanguagePreference(storage) ?? getBrowserLanguage(navigator)
}

export function applyDocumentLanguage(language: AppLanguage, root?: LanguageRoot | null) {
  if (root) {
    root.lang = language
  }
}

export function persistLanguagePreference(language: AppLanguage, storage?: StorageWriter | null) {
  if (!storage) {
    return
  }

  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // Ignore storage failures so language switching still works in-memory.
  }
}

export function getNextLanguage(language: AppLanguage): AppLanguage {
  return language === 'en' ? 'ru' : 'en'
}

export function translateStatus(status: string, t: TFunction): string {
  const key = STATUS_TRANSLATION_KEYS[status.toLowerCase() as keyof typeof STATUS_TRANSLATION_KEYS]
  return key ? t(`values.status.${key}`) : status
}

export function translateGender(gender: string, t: TFunction): string {
  const key = GENDER_TRANSLATION_KEYS[gender.toLowerCase() as keyof typeof GENDER_TRANSLATION_KEYS]
  return key ? t(`values.gender.${key}`) : gender
}

export function translateSpecies(species: string, t: TFunction): string {
  const key = SPECIES_TRANSLATION_KEYS[species as keyof typeof SPECIES_TRANSLATION_KEYS]
  return key ? t(`values.species.${key}`) : species
}

export function translateLanguageName(language: AppLanguage, t: TFunction): string {
  return t(`values.language.${language}`)
}

export function formatCharacterCreatedDate(value: string, language?: string) {
  return new Intl.DateTimeFormat(normalizeLanguage(language) ?? DEFAULT_LANGUAGE, {
    dateStyle: 'medium',
  }).format(new Date(value))
}
