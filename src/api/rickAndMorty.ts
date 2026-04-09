import type { Character, CharacterFilters, CharacterListResponse } from '../types/rickAndMorty'
import { appEnv } from '../lib/env'

export class ApiError extends Error {
  status: number
  translationKey?: string

  constructor(message: string, status: number, translationKey?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.translationKey = translationKey
  }
}

async function requestJson<T>(path: string, signal?: AbortSignal) {
  let response: Response

  try {
    response = await fetch(`${appEnv.apiBaseUrl}${path}`, { signal })
  } catch {
    throw new ApiError(
      'Something went wrong while reaching the Rick and Morty API.',
      0,
      'errors.networkUnavailable',
    )
  }

  if (!response.ok) {
    let message = 'Something went wrong while reaching the Rick and Morty API.'
    let translationKey: string | undefined = 'errors.apiRequestFailed'

    try {
      const payload = (await response.json()) as { error?: string }
      if (payload.error) {
        message = payload.error
        translationKey = undefined
      }
    } catch {
      // Keep the fallback message when the API error body is not JSON.
    }

    throw new ApiError(message, response.status, translationKey)
  }

  return (await response.json()) as T
}

export async function fetchCharacters(filters: CharacterFilters, signal?: AbortSignal) {
  const searchParams = new URLSearchParams()
  searchParams.set('page', String(filters.page))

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

  try {
    return await requestJson<CharacterListResponse>(`/character/?${searchParams.toString()}`, signal)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null,
        },
        results: [],
      } satisfies CharacterListResponse
    }

    throw error
  }
}

export function fetchCharacterById(characterId: number, signal?: AbortSignal) {
  return requestJson<Character>(`/character/${characterId}`, signal)
}
