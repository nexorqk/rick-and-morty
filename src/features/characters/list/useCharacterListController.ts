import {
  keepPreviousData,
  useQuery,
} from '@tanstack/react-query'
import { useTransition } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { fetchCharacters } from '../../../api/rickAndMorty'
import { useDebouncedValue } from '../../../hooks/useDebouncedValue'
import {
  buildCharacterSearchParams,
  DEFAULT_FILTERS,
  parseCharacterFilters,
} from '../../../lib/characterFilters'
import type {
  CharacterFilters,
  GenderFilterValue,
  StatusFilterValue,
} from '../../../types/rickAndMorty'

export function useCharacterListController() {
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isTransitionPending, startTransition] = useTransition()
  const filters = parseCharacterFilters(searchParams)
  const debouncedName = useDebouncedValue(filters.name, 250)

  const updateSearch = (
    nextFilters: CharacterFilters,
    options?: {
      replace?: boolean
    },
  ) => {
    startTransition(() => {
      setSearchParams(buildCharacterSearchParams(nextFilters), {
        replace: options?.replace,
      })
    })
  }

  const charactersQuery = useQuery({
    queryKey: ['characters', filters.page, debouncedName, filters.species, filters.status, filters.gender],
    queryFn: ({ signal }) =>
      fetchCharacters(
        {
          ...filters,
          name: debouncedName,
        },
        signal,
      ),
    placeholderData: keepPreviousData,
  })

  return {
    charactersQuery,
    filters,
    fromSearch: location.search,
    isBusy: charactersQuery.isFetching || isTransitionPending,
    totalCharacters: charactersQuery.data?.info.count ?? 0,
    totalPages: charactersQuery.data?.info.pages ?? 0,
    onDraftNameChange: (value: string) =>
      updateSearch(
        {
          ...filters,
          name: value.trimStart(),
          page: 1,
        },
        { replace: true },
      ),
    onGenderChange: (value: GenderFilterValue) =>
      updateSearch({
        ...filters,
        gender: value,
        page: 1,
      }),
    onPageChange: (page: number) =>
      updateSearch({
        ...filters,
        page,
      }),
    onReset: () => {
      updateSearch(DEFAULT_FILTERS)
    },
    onSpeciesChange: (value: string) =>
      updateSearch({
        ...filters,
        species: value,
        page: 1,
      }),
    onStatusChange: (value: StatusFilterValue) =>
      updateSearch({
        ...filters,
        status: value,
        page: 1,
      }),
  }
}
