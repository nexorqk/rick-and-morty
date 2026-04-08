import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { translateGender, translateSpecies } from '../lib/locale'
import type { Character } from '../types/rickAndMorty'
import { StatusPill } from './StatusPill'

interface CharacterCardProps {
  character: Character
  fromSearch: string
}

export function CharacterCard({ character, fromSearch }: CharacterCardProps) {
  const { t } = useTranslation()

  return (
    <article className="character-card">
      <Link
        className="card-link"
        to={`/character/${character.id}`}
        state={{ fromSearch }}
        aria-label={t('character.openDetails', { name: character.name })}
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
            <dt>{t('character.fields.gender')}</dt>
            <dd>{translateGender(character.gender, t)}</dd>
          </div>
          <div>
            <dt>{t('character.fields.species')}</dt>
            <dd>{translateSpecies(character.species, t)}</dd>
          </div>
          <div>
            <dt>{t('character.fields.location')}</dt>
            <dd>{character.location.name}</dd>
          </div>
          <div>
            <dt>{t('character.fields.status')}</dt>
            <dd>
              <StatusPill status={character.status} />
            </dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
