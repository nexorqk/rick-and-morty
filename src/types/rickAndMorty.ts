export type StatusFilterValue = '' | 'alive' | 'dead' | 'unknown'
export type GenderFilterValue = '' | 'female' | 'male' | 'genderless' | 'unknown'

export interface CharacterFilters {
  page: number
  name: string
  species: string
  status: StatusFilterValue
  gender: GenderFilterValue
}

export interface CharacterLocationRef {
  name: string
  url: string
}

export interface Character {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  type: string
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown'
  origin: CharacterLocationRef
  location: CharacterLocationRef
  image: string
  episode: string[]
  url: string
  created: string
}

export interface CharacterListResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}
