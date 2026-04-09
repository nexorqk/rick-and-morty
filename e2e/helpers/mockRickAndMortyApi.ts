import type { Page, Route } from '@playwright/test'
import { mockCharacters } from '../fixtures/mockCharacters'

const PAGE_SIZE = 2

export async function mockRickAndMortyApi(
  page: Page,
  options?: {
    failAllRequests?: boolean
  },
) {
  await page.route('https://rickandmortyapi.com/api/character**', async (route) => {
    if (options?.failAllRequests) {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          error: 'Upstream unavailable',
        }),
      })
      return
    }

    const requestUrl = new URL(route.request().url())

    if (isCharacterListRequest(requestUrl)) {
      await fulfillCharacterList(route, requestUrl)
      return
    }

    if (isCharacterDetailsRequest(requestUrl)) {
      await fulfillCharacterDetails(route, requestUrl)
      return
    }

    await route.fallback()
  })
}

function isCharacterListRequest(requestUrl: URL) {
  return requestUrl.pathname === '/api/character/' || requestUrl.pathname === '/api/character'
}

function isCharacterDetailsRequest(requestUrl: URL) {
  return /^\/api\/character\/\d+$/.test(requestUrl.pathname)
}

async function fulfillCharacterList(route: Route, requestUrl: URL) {
  const page = Number(requestUrl.searchParams.get('page') ?? '1')
  const name = requestUrl.searchParams.get('name')?.trim().toLowerCase() ?? ''
  const species = requestUrl.searchParams.get('species')?.trim() ?? ''
  const status = requestUrl.searchParams.get('status')?.trim().toLowerCase() ?? ''
  const gender = requestUrl.searchParams.get('gender')?.trim().toLowerCase() ?? ''

  const filteredCharacters = mockCharacters.filter((character) => {
    const matchesName = name ? character.name.toLowerCase().includes(name) : true
    const matchesSpecies = species ? character.species === species : true
    const matchesStatus = status ? character.status.toLowerCase() === status : true
    const matchesGender = gender ? character.gender.toLowerCase() === gender : true

    return matchesName && matchesSpecies && matchesStatus && matchesGender
  })

  if (filteredCharacters.length === 0) {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 'There is nothing here',
      }),
    })
    return
  }

  const totalPages = Math.max(1, Math.ceil(filteredCharacters.length / PAGE_SIZE))
  const pagedCharacters = filteredCharacters.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      info: {
        count: filteredCharacters.length,
        pages: totalPages,
        next: page < totalPages ? buildListUrl(requestUrl, page + 1) : null,
        prev: page > 1 ? buildListUrl(requestUrl, page - 1) : null,
      },
      results: pagedCharacters,
    }),
  })
}

async function fulfillCharacterDetails(route: Route, requestUrl: URL) {
  const characterId = Number(requestUrl.pathname.split('/').pop())
  const character = mockCharacters.find((entry) => entry.id === characterId)

  if (!character) {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 'Character not found',
      }),
    })
    return
  }

  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(character),
  })
}

function buildListUrl(requestUrl: URL, page: number) {
  const url = new URL(requestUrl.toString())
  url.searchParams.set('page', String(page))
  return url.toString()
}
