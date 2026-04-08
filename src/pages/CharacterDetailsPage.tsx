import { useQuery } from '@tanstack/react-query'
import { useEffect, useEffectEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ApiError, fetchCharacterById } from '../api/rickAndMorty'
import {
  formatCharacterCreatedDate,
  translateGender,
  translateSpecies,
  translateStatus,
} from '../lib/locale'
import { StatusPill } from '../components/StatusPill'

export function CharacterDetailsPage() {
  const { i18n, t } = useTranslation()
  const { characterId } = useParams()
  const location = useLocation()
  const numericCharacterId = Number(characterId)
  const isValidCharacterId = Number.isInteger(numericCharacterId) && numericCharacterId > 0
  const fromSearch =
    typeof location.state === 'object' &&
    location.state &&
    'fromSearch' in location.state &&
    typeof location.state.fromSearch === 'string'
      ? location.state.fromSearch
      : ''

  const characterQuery = useQuery({
    queryKey: ['character', numericCharacterId],
    enabled: isValidCharacterId,
    queryFn: ({ signal }) => fetchCharacterById(numericCharacterId, signal),
  })

  const showErrorToast = useEffectEvent((error: Error) => {
    const message =
      error instanceof ApiError && error.translationKey
        ? t(error.translationKey)
        : error.message || t('errors.apiRequestFailed')

    toast.error(message)
  })

  useEffect(() => {
    if (characterQuery.isError) {
      showErrorToast(characterQuery.error)
    }
  }, [characterQuery.error, characterQuery.isError])

  if (!isValidCharacterId) {
    return (
      <section className="detail-surface">
        <div className="error-state">
          <strong>{t('details.invalidIdTitle')}</strong>
          <p>{t('details.invalidIdCopy')}</p>
          <Link className="back-link" to="/">
            {t('common.backToRoster')}
          </Link>
        </div>
      </section>
    )
  }

  if (characterQuery.isPending) {
    return (
      <section className="detail-surface">
        <div className="loading-grid" aria-hidden="true">
          <div className="loading-card" />
          <div className="loading-card" />
        </div>
      </section>
    )
  }

  if (characterQuery.isError) {
    const isMissingCharacter =
      characterQuery.error instanceof ApiError && characterQuery.error.status === 404

    return (
      <section className="detail-surface">
        <div className="error-state" role="alert">
          <strong>{isMissingCharacter ? t('details.missingTitle') : t('details.errorTitle')}</strong>
          <p>
            {isMissingCharacter
              ? t('details.missingCopy')
              : characterQuery.error instanceof ApiError && characterQuery.error.translationKey
                ? t(characterQuery.error.translationKey)
                : characterQuery.error.message}
          </p>
          <div className="filter-actions">
            <Link className="back-link" to={`/${fromSearch}`}>
              {t('common.backToRoster')}
            </Link>
            {!isMissingCharacter ? (
              <button
                className="retry-button"
                type="button"
                onClick={() => void characterQuery.refetch()}
              >
                {t('common.retry')}
              </button>
            ) : null}
          </div>
        </div>
      </section>
    )
  }

  const character = characterQuery.data

  return (
    <section className="detail-surface">
      <div className="detail-toolbar">
        <div>
          <h2 className="detail-title">{t('details.title')}</h2>
          <p className="detail-copy">{t('details.copy')}</p>
        </div>

        <Link className="back-link" to={`/${fromSearch}`}>
          {t('common.backToRoster')}
        </Link>
      </div>

      <div className="detail-layout">
        <article className="detail-hero">
          <div className="detail-hero-media">
            <img src={character.image} alt={character.name} />
          </div>

          <div className="detail-hero-content">
            <div className="detail-hero-copy">
              <div className="detail-badges">
                <span className="detail-pill">#{character.id}</span>
                <span className="detail-pill">{translateSpecies(character.species, t)}</span>
                <span className="detail-pill">{translateGender(character.gender, t)}</span>
              </div>

              <h3 className="detail-hero-title">{character.name}</h3>
              <StatusPill status={character.status} />
            </div>

            <dl className="detail-stats">
              <div className="detail-stat-row">
                <dt>{t('details.fields.origin')}</dt>
                <dd>{character.origin.name}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>{t('details.fields.location')}</dt>
                <dd>{character.location.name}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>{t('details.fields.type')}</dt>
                <dd>{character.type || t('details.noSubtype')}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>{t('details.fields.episodes')}</dt>
                <dd>{character.episode.length}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>{t('details.fields.created')}</dt>
                <dd>{formatCharacterCreatedDate(character.created, i18n.resolvedLanguage)}</dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="detail-panels">
          <section className="detail-panel">
            <h2>{t('details.profileSummaryTitle')}</h2>
            <p>
              {t('details.profileSummaryCopy', {
                name: character.name,
                status: translateStatus(character.status, t).toLowerCase(),
                species: translateSpecies(character.species, t).toLowerCase(),
              })}
            </p>
            <ul>
              <li>{t('details.profileGender', { value: translateGender(character.gender, t) })}</li>
              <li>{t('details.profileOrigin', { value: character.origin.name })}</li>
              <li>{t('details.profileLocation', { value: character.location.name })}</li>
            </ul>
          </section>

          <section className="detail-panel">
            <h2>{t('details.apiSnapshotTitle')}</h2>
            <p>{t('details.apiSnapshotCopy')}</p>
            <ul>
              <li>{t('details.apiEndpoint', { id: character.id })}</li>
              <li>{t('details.apiEpisodes', { count: character.episode.length })}</li>
              <li>
                {t('details.apiCreated', {
                  value: formatCharacterCreatedDate(character.created, i18n.resolvedLanguage),
                })}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
