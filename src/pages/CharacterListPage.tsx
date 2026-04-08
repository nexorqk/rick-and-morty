import {
  keepPreviousData,
  useQuery,
} from '@tanstack/react-query'
import {
  useEffect,
  useEffectEvent,
  useTransition,
} from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ApiError, fetchCharacters } from '../api/rickAndMorty'
import { CharacterCard } from '../components/CharacterCard'
import { FilterBar } from '../components/FilterBar'
import { Pagination } from '../components/Pagination'
import {
  buildCharacterSearchParams,
  DEFAULT_FILTERS,
  parseCharacterFilters,
} from '../lib/characterFilters'
import type { CharacterFilters, GenderFilterValue, StatusFilterValue } from '../types/rickAndMorty'

function LoadingGrid() {
  return (
    <div className="loading-grid" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="loading-card" />
      ))}
    </div>
  )
}

export function CharacterListPage() {
  const { t } = useTranslation()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isTransitionPending, startTransition] = useTransition()
  const filters = parseCharacterFilters(searchParams)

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
    queryKey: ['characters', filters.page, filters.name, filters.species, filters.status, filters.gender],
    queryFn: ({ signal }) => fetchCharacters(filters, signal),
    placeholderData: keepPreviousData,
  })

  const showErrorToast = useEffectEvent((error: Error) => {
    const message =
      error instanceof ApiError && error.translationKey
        ? t(error.translationKey)
        : error.message || t('list.errorFallback')

    toast.error(message)
  })

  useEffect(() => {
    if (charactersQuery.isError) {
      showErrorToast(charactersQuery.error)
    }
  }, [charactersQuery.error, charactersQuery.isError])

  const isBusy = charactersQuery.isFetching || isTransitionPending
  const totalPages = charactersQuery.data?.info.pages ?? 0
  const totalCharacters = charactersQuery.data?.info.count ?? 0

  return (
    <section className="page-surface">
      <div className="page-toolbar">
        <div>
          <h2 className="page-title">{t('list.title')}</h2>
          <p className="page-copy">{t('list.copy')}</p>
        </div>

        <span className="page-pill">
          {totalCharacters > 0
            ? t('list.results', { count: totalCharacters })
            : t('list.liveSearch')}
        </span>
      </div>

      <FilterBar
        filters={filters}
        draftName={filters.name}
        isBusy={isBusy}
        onDraftNameChange={(value) =>
          updateSearch(
            {
              ...filters,
              name: value.trimStart(),
              page: 1,
            },
            { replace: true },
          )
        }
        onSpeciesChange={(value) =>
          updateSearch({
            ...filters,
            species: value,
            page: 1,
          })
        }
        onGenderChange={(value: GenderFilterValue) =>
          updateSearch({
            ...filters,
            gender: value,
            page: 1,
          })
        }
        onStatusChange={(value: StatusFilterValue) =>
          updateSearch({
            ...filters,
            status: value,
            page: 1,
          })
        }
        onReset={() => {
          updateSearch(DEFAULT_FILTERS)
        }}
      />

      <section className="page-section">
        {charactersQuery.isPending && !charactersQuery.data ? (
          <LoadingGrid />
        ) : null}

        {charactersQuery.isError && !charactersQuery.data ? (
          <div className="error-state" role="alert">
            <strong>{t('list.errorTitle')}</strong>
            <p>
              {charactersQuery.error instanceof ApiError &&
              charactersQuery.error.translationKey
                ? t(charactersQuery.error.translationKey)
                : charactersQuery.error.message || t('list.errorFallback')}
            </p>
            <button
              className="retry-button"
              type="button"
              onClick={() => void charactersQuery.refetch()}
            >
              {t('common.retry')}
            </button>
          </div>
        ) : null}

        {!charactersQuery.isPending &&
        !charactersQuery.isError &&
        charactersQuery.data?.results.length === 0 ? (
          <div className="empty-state">
            <strong>{t('list.emptyTitle')}</strong>
            <p>{t('list.emptyCopy')}</p>
            <button
              className="ghost-button"
              type="button"
              onClick={() => updateSearch(DEFAULT_FILTERS)}
            >
              {t('common.resetFilters')}
            </button>
          </div>
        ) : null}

        {charactersQuery.data?.results.length ? (
          <>
            <div className="cards-grid">
              {charactersQuery.data.results.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  fromSearch={location.search}
                />
              ))}
            </div>

            <Pagination
              page={filters.page}
              totalPages={totalPages}
              disabled={isBusy}
              onPageChange={(page) =>
                updateSearch({
                  ...filters,
                  page,
                })
              }
            />
          </>
        ) : null}
      </section>
    </section>
  )
}
