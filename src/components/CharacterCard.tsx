import { Link } from 'react-router-dom'
import type { Character } from '../types/rickAndMorty'
import { StatusPill } from './StatusPill'

interface CharacterCardProps {
  character: Character
  fromSearch: string
}

export function CharacterCard({ character, fromSearch }: CharacterCardProps) {
  return (
    <article className="character-card">
      <Link
        className="card-link"
        to={`/character/${character.id}`}
        state={{ fromSearch }}
        aria-label={`Open details for ${character.name}`}
      />

      <div className="character-card-media">
        <img src={character.image} alt={character.name} loading="lazy" />
      </div>

      <div className="character-card-content">
        <header>
          <h2 className="character-card-title">{character.name}</h2>
        </header>

        <dl className="character-spec">
          <div>
            <dt>Gender</dt>
            <dd>{character.gender}</dd>
          </div>
          <div>
            <dt>Species</dt>
            <dd>{character.species}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{character.location.name}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <StatusPill status={character.status} />
            </dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
