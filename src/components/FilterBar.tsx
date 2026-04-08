import { useTranslation } from 'react-i18next'
import {
  GENDER_OPTIONS,
  SPECIES_OPTIONS,
  STATUS_OPTIONS,
} from '../lib/characterFilters'
import { translateGender, translateSpecies, translateStatus } from '../lib/locale'
import type { CharacterFilters, GenderFilterValue, StatusFilterValue } from '../types/rickAndMorty'

interface FilterBarProps {
  filters: CharacterFilters
  draftName: string
  isBusy: boolean
  onDraftNameChange: (value: string) => void
  onSpeciesChange: (value: string) => void
  onGenderChange: (value: GenderFilterValue) => void
  onStatusChange: (value: StatusFilterValue) => void
  onReset: () => void
}

export function FilterBar({
  filters,
  draftName,
  isBusy,
  onDraftNameChange,
  onSpeciesChange,
  onGenderChange,
  onStatusChange,
  onReset,
}: FilterBarProps) {
  const { t } = useTranslation()
  const hasActiveFilters =
    Boolean(filters.name) ||
    Boolean(filters.species) ||
    Boolean(filters.status) ||
    Boolean(filters.gender)

  return (
    <section className="filters-card" aria-label={t('list.filters.sectionLabel')}>
      <div className="filters-row">
        <label className="filter-group">
          <span className="visually-hidden">{t('list.filters.nameLabel')}</span>
          <input
            type="search"
            value={draftName}
            onChange={(event) => onDraftNameChange(event.target.value)}
            placeholder={t('list.filters.namePlaceholder')}
          />
        </label>

        <label className="filter-group">
          <span className="visually-hidden">{t('list.filters.speciesLabel')}</span>
          <select
            value={filters.species}
            onChange={(event) => onSpeciesChange(event.target.value)}
          >
            <option value="">{t('list.filters.speciesPlaceholder')}</option>
            {SPECIES_OPTIONS.map((species) => (
              <option key={species} value={species}>
                {translateSpecies(species, t)}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-group">
          <span className="visually-hidden">{t('list.filters.genderLabel')}</span>
          <select
            value={filters.gender}
            onChange={(event) => onGenderChange(event.target.value as GenderFilterValue)}
          >
            {GENDER_OPTIONS.map((option) => (
              <option key={option || 'all'} value={option}>
                {option ? translateGender(option, t) : t('list.filters.genderPlaceholder')}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-group">
          <span className="visually-hidden">{t('list.filters.statusLabel')}</span>
          <select
            value={filters.status}
            onChange={(event) => onStatusChange(event.target.value as StatusFilterValue)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option || 'all'} value={option}>
                {option ? translateStatus(option, t) : t('list.filters.statusPlaceholder')}
              </option>
            ))}
          </select>
        </label>

        <button
          className="ghost-button"
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters && filters.page === 1}
        >
          {t('common.clear')}
        </button>
      </div>

      <div className="filter-actions">
        <div className="filter-meta">
          <span className="meta-dot" aria-hidden="true" />
          <span>{isBusy ? t('common.loading') : t('common.syncedToUrl')}</span>
        </div>
      </div>
    </section>
  )
}
