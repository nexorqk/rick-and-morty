import type {
  CharacterFilters,
  GenderFilterValue,
  StatusFilterValue,
} from '../types/rickAndMorty'

export const DEFAULT_FILTERS: CharacterFilters = {
  page: 1,
  name: '',
  species: '',
  status: '',
  gender: '',
}

export const SPECIES_OPTIONS = [
  'Human',
  'Alien',
  'Humanoid',
  'Robot',
  'Animal',
  'Mythological Creature',
  'Cronenberg',
  'Disease',
  'Poopybutthole',
]

export const STATUS_OPTIONS: Array<{ label: string; value: StatusFilterValue }> = [
  { label: 'Status', value: '' },
  { label: 'Alive', value: 'alive' },
  { label: 'Dead', value: 'dead' },
  { label: 'Unknown', value: 'unknown' },
]

export const GENDER_OPTIONS: Array<{ label: string; value: GenderFilterValue }> = [
  { label: 'Gender', value: '' },
  { label: 'Female', value: 'female' },
  { label: 'Male', value: 'male' },
  { label: 'Genderless', value: 'genderless' },
  { label: 'Unknown', value: 'unknown' },
]

const statusValues = new Set<StatusFilterValue>(['', 'alive', 'dead', 'unknown'])
const genderValues = new Set<GenderFilterValue>(['', 'female', 'male', 'genderless', 'unknown'])

function toPositivePage(value: string | null) {
  const parsed = Number(value)

  if (!Number.isInteger(parsed) || parsed < 1) {
    return DEFAULT_FILTERS.page
  }

  return parsed
}

export function parseCharacterFilters(searchParams: URLSearchParams): CharacterFilters {
  const statusValue = (searchParams.get('status') ?? '').toLowerCase() as StatusFilterValue
  const genderValue = (searchParams.get('gender') ?? '').toLowerCase() as GenderFilterValue

  return {
    page: toPositivePage(searchParams.get('page')),
    name: (searchParams.get('name') ?? '').trim(),
    species: (searchParams.get('species') ?? '').trim(),
    status: statusValues.has(statusValue) ? statusValue : DEFAULT_FILTERS.status,
    gender: genderValues.has(genderValue) ? genderValue : DEFAULT_FILTERS.gender,
  }
}

export function buildCharacterSearchParams(filters: CharacterFilters) {
  const searchParams = new URLSearchParams()

  if (filters.page > 1) {
    searchParams.set('page', String(filters.page))
  }

  if (filters.name) {
    searchParams.set('name', filters.name)
  }

  if (filters.species) {
    searchParams.set('species', filters.species)
  }

  if (filters.status) {
    searchParams.set('status', filters.status)
  }

  if (filters.gender) {
    searchParams.set('gender', filters.gender)
  }

  return searchParams
}
