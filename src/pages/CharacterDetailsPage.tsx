import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useCharacterDetailsController } from '../features/characters/details/useCharacterDetailsController'
import { getDisplayErrorMessage, isNotFoundApiError } from '../lib/errors'
import {
  formatCharacterCreatedDate,
  translateGender,
  translateSpecies,
  translateStatus,
} from '../lib/locale'
import { buildDocumentTitle, useDocumentMeta } from '../lib/meta'
import { useQueryErrorFeedback } from '../hooks/useQueryErrorFeedback'
import { StatusPill } from '../components/StatusPill'

export function CharacterDetailsPage() {
  const { i18n, t } = useTranslation()
  const {
    characterQuery,
    fromSearch,
    isValidCharacterId,
    numericCharacterId,
  } = useCharacterDetailsController()
  const metaTitle =
    !isValidCharacterId
      ? t('details.invalidIdTitle')
      : characterQuery.isError && isNotFoundApiError(characterQuery.error)
        ? t('details.missingTitle')
        : characterQuery.data?.name ?? t('details.title')

  useDocumentMeta({
    title: buildDocumentTitle(metaTitle),
    description: t('details.copy'),
  })

  useQueryErrorFeedback({
    error: characterQuery.isError ? characterQuery.error : null,
    fallbackKey: 'errors.apiRequestFailed',
    isError: characterQuery.isError,
    t,
    shouldReport: (error) => !isNotFoundApiError(error),
    shouldToast: () => false,
    context: {
      area: 'character-details',
      extra: {
        characterId: numericCharacterId,
      },
    },
  })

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
    const isMissingCharacter = isNotFoundApiError(characterQuery.error)

    return (
      <section className="detail-surface">
        <div className="error-state" role="alert">
          <strong>{isMissingCharacter ? t('details.missingTitle') : t('details.errorTitle')}</strong>
          <p>
            {isMissingCharacter
              ? t('details.missingCopy')
              : getDisplayErrorMessage(characterQuery.error, t, 'errors.apiRequestFailed')}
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
