import { useQuery } from '@tanstack/react-query'
import { useEffect, useEffectEvent } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ApiError, fetchCharacterById } from '../api/rickAndMorty'
import { StatusPill } from '../components/StatusPill'

function formatCreatedDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
  }).format(new Date(value))
}

export function CharacterDetailsPage() {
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

  const showErrorToast = useEffectEvent((message: string) => {
    toast.error(message)
  })

  useEffect(() => {
    if (characterQuery.isError) {
      showErrorToast(characterQuery.error.message)
    }
  }, [characterQuery.error, characterQuery.isError])

  if (!isValidCharacterId) {
    return (
      <section className="detail-surface">
        <div className="error-state">
          <strong>That character ID is invalid.</strong>
          <p>Pick a character from the list view and try again.</p>
          <Link className="back-link" to="/">
            Back to roster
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
          <strong>{isMissingCharacter ? 'Character not found.' : 'Could not open this profile.'}</strong>
          <p>
            {isMissingCharacter
              ? 'The selected character does not exist in this dimension.'
              : characterQuery.error.message}
          </p>
          <div className="filter-actions">
            <Link className="back-link" to={`/${fromSearch}`}>
              Back to roster
            </Link>
            {!isMissingCharacter ? (
              <button
                className="retry-button"
                type="button"
                onClick={() => void characterQuery.refetch()}
              >
                Retry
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
          <h2 className="detail-title">Character details</h2>
          <p className="detail-copy">
            A richer snapshot of the selected traveler, synced directly from the live API.
          </p>
        </div>

        <Link className="back-link" to={`/${fromSearch}`}>
          Back to roster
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
                <span className="detail-pill">{character.species}</span>
                <span className="detail-pill">{character.gender}</span>
              </div>

              <h3 className="detail-hero-title">{character.name}</h3>
              <StatusPill status={character.status} />
            </div>

            <dl className="detail-stats">
              <div className="detail-stat-row">
                <dt>Origin</dt>
                <dd>{character.origin.name}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>Location</dt>
                <dd>{character.location.name}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>Type</dt>
                <dd>{character.type || 'No subtype listed'}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>Episodes</dt>
                <dd>{character.episode.length}</dd>
              </div>
              <div className="detail-stat-row">
                <dt>Created</dt>
                <dd>{formatCreatedDate(character.created)}</dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="detail-panels">
          <section className="detail-panel">
            <h2>Profile summary</h2>
            <p>
              {character.name} is currently marked as {character.status.toLowerCase()} and
              belongs to the {character.species.toLowerCase()} species group.
            </p>
            <ul>
              <li>Gender: {character.gender}</li>
              <li>Origin world: {character.origin.name}</li>
              <li>Last known location: {character.location.name}</li>
            </ul>
          </section>

          <section className="detail-panel">
            <h2>API snapshot</h2>
            <p>
              This view comes directly from the Rick and Morty public REST API with no mocked
              data in between.
            </p>
            <ul>
              <li>Character endpoint: /api/character/{character.id}</li>
              <li>Episode appearances: {character.episode.length}</li>
              <li>Source record created: {formatCreatedDate(character.created)}</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
