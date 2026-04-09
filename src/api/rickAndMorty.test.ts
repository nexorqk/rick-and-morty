import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, fetchCharacterById, fetchCharacters } from './rickAndMorty'

describe('fetchCharacters', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns an empty result set when the API responds with 404 for a filtered list', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        json: () => Promise.resolve({ error: 'There is nothing here' }),
      }),
    )

    await expect(
      fetchCharacters({
        page: 1,
        name: 'missing',
        species: '',
        status: '',
        gender: '',
      }),
    ).resolves.toEqual({
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    })
  })

  it('throws a translated network error when the API cannot be reached', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )

    await expect(
      fetchCharacters({
        page: 1,
        name: '',
        species: '',
        status: '',
        gender: '',
      }),
    ).rejects.toEqual(
      expect.objectContaining<ApiError>({
        name: 'ApiError',
        status: 0,
        message: 'Something went wrong while reaching the Rick and Morty API.',
        translationKey: 'errors.networkUnavailable',
      }),
    )
  })
})

describe('fetchCharacterById', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('throws a typed error when a character record is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        json: () => Promise.resolve({ error: 'Character not found' }),
      }),
    )

    await expect(fetchCharacterById(999_999)).rejects.toEqual(
      expect.objectContaining<ApiError>({
        name: 'ApiError',
        status: 404,
        message: 'Character not found',
      }),
    )
  })
})
