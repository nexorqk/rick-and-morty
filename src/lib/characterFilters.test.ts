import { describe, expect, it } from 'vitest'
import {
  buildCharacterSearchParams,
  parseCharacterFilters,
} from './characterFilters'

describe('parseCharacterFilters', () => {
  it('normalizes invalid query params to safe defaults', () => {
    const filters = parseCharacterFilters(
      new URLSearchParams('page=-2&status=ghost&gender=something&name=%20Rick%20'),
    )

    expect(filters).toEqual({
      page: 1,
      name: 'Rick',
      species: '',
      status: '',
      gender: '',
    })
  })

  it('keeps valid query params intact', () => {
    const filters = parseCharacterFilters(
      new URLSearchParams('page=4&status=alive&gender=male&species=Human'),
    )

    expect(filters).toEqual({
      page: 4,
      name: '',
      species: 'Human',
      status: 'alive',
      gender: 'male',
    })
  })
})

describe('buildCharacterSearchParams', () => {
  it('omits default values from the URL', () => {
    const searchParams = buildCharacterSearchParams({
      page: 1,
      name: '',
      species: '',
      status: '',
      gender: '',
    })

    expect(searchParams.toString()).toBe('')
  })

  it('serializes active filters into a shareable query string', () => {
    const searchParams = buildCharacterSearchParams({
      page: 3,
      name: 'Summer',
      species: 'Human',
      status: 'alive',
      gender: 'female',
    })

    expect(searchParams.toString()).toBe(
      'page=3&name=Summer&species=Human&status=alive&gender=female',
    )
  })
})
