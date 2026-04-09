import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import { ApiError } from '../api/rickAndMorty'
import { CharacterCard } from '../components/CharacterCard'
import { FilterBar } from '../components/FilterBar'
import { Pagination } from '../components/Pagination'
import { useCharacterListController } from '../features/characters/list/useCharacterListController'
import { getDisplayErrorMessage } from '../lib/errors'
import { buildDocumentTitle, useDocumentMeta } from '../lib/meta'
import { useQueryErrorFeedback } from '../hooks/useQueryErrorFeedback'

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
  const {
    charactersQuery,
    filters,
    fromSearch,
    isBusy,
    onDraftNameChange,
    onGenderChange,
    onPageChange,
    onReset,
    onSpeciesChange,
    onStatusChange,
    totalCharacters,
    totalPages,
  } = useCharacterListController()

  useDocumentMeta({
    title: buildDocumentTitle(t('list.title')),
    description: t('list.copy'),
  })

  useQueryErrorFeedback({
    error: charactersQuery.isError ? charactersQuery.error : null,
    fallbackKey: 'list.errorFallback',
    isError: charactersQuery.isError,
    t,
    shouldReport: (error) => !(error instanceof ApiError && error.status === 404),
    shouldToast: () => Boolean(charactersQuery.data),
    context: {
      area: 'character-list',
      extra: {
        filters,
      },
    },
  })

  return (
    <section className="page-surface" aria-busy={isBusy}>
      <div className="page-toolbar">
        <div>
          <h2 className="page-title">{t('list.title')}</h2>
          <p className="page-copy">{t('list.copy')}</p>
        </div>

        <Badge className="page-pill" variant="secondary" aria-live="polite">
          {totalCharacters > 0
            ? t('list.results', { count: totalCharacters })
            : t('list.liveSearch')}
        </Badge>
      </div>

      <FilterBar
        filters={filters}
        draftName={filters.name}
        isBusy={isBusy}
        onDraftNameChange={onDraftNameChange}
        onSpeciesChange={onSpeciesChange}
        onGenderChange={onGenderChange}
        onStatusChange={onStatusChange}
        onReset={onReset}
      />

      <section className="page-section">
        {charactersQuery.isPending && !charactersQuery.data ? (
          <LoadingGrid />
        ) : null}

        {charactersQuery.isError && !charactersQuery.data ? (
          <div className="error-state" role="alert">
            <strong>{t('list.errorTitle')}</strong>
            <p>
              {getDisplayErrorMessage(charactersQuery.error, t, 'list.errorFallback')}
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
              onClick={onReset}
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
                  fromSearch={fromSearch}
                />
              ))}
            </div>

            <Pagination
              page={filters.page}
              totalPages={totalPages}
              disabled={isBusy}
              onPageChange={onPageChange}
            />
          </>
        ) : null}
      </section>
    </section>
  )
}
