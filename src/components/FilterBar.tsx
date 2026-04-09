import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect } from '@/components/ui/native-select'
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
  const nameId = useId()
  const speciesId = useId()
  const genderId = useId()
  const statusId = useId()
  const hasActiveFilters =
    Boolean(filters.name) ||
    Boolean(filters.species) ||
    Boolean(filters.status) ||
    Boolean(filters.gender)

  return (
    <section className="filters-card" aria-label={t('list.filters.sectionLabel')}>
      <div className="filters-row">
        <div className="filter-field">
          <Label htmlFor={nameId} className="filter-field-label">
            {t('list.filters.nameLabel')}
          </Label>
          <Input
            id={nameId}
            type="search"
            value={draftName}
            onChange={(event) => onDraftNameChange(event.target.value)}
            placeholder={t('list.filters.namePlaceholder')}
          />
        </div>

        <div className="filter-field">
          <Label htmlFor={speciesId} className="filter-field-label">
            {t('list.filters.speciesLabel')}
          </Label>
          <NativeSelect
            id={speciesId}
            value={filters.species}
            onChange={(event) => onSpeciesChange(event.target.value)}
          >
            <option value="">{t('list.filters.speciesPlaceholder')}</option>
            {SPECIES_OPTIONS.map((species) => (
              <option key={species} value={species}>
                {translateSpecies(species, t)}
              </option>
            ))}
          </NativeSelect>
        </div>

        <div className="filter-field">
          <Label htmlFor={genderId} className="filter-field-label">
            {t('list.filters.genderLabel')}
          </Label>
          <NativeSelect
            id={genderId}
            value={filters.gender}
            onChange={(event) => onGenderChange(event.target.value as GenderFilterValue)}
          >
            {GENDER_OPTIONS.map((option) => (
              <option key={option || 'all'} value={option}>
                {option ? translateGender(option, t) : t('list.filters.genderPlaceholder')}
              </option>
            ))}
          </NativeSelect>
        </div>

        <div className="filter-field">
          <Label htmlFor={statusId} className="filter-field-label">
            {t('list.filters.statusLabel')}
          </Label>
          <NativeSelect
            id={statusId}
            value={filters.status}
            onChange={(event) => onStatusChange(event.target.value as StatusFilterValue)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option || 'all'} value={option}>
                {option ? translateStatus(option, t) : t('list.filters.statusPlaceholder')}
              </option>
            ))}
          </NativeSelect>
        </div>

        <Button
          className="filter-reset-button"
          variant="outline"
          size="lg"
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters && filters.page === 1}
        >
          {t('common.clear')}
        </Button>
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
