import {
  GENDER_OPTIONS,
  SPECIES_OPTIONS,
  STATUS_OPTIONS,
} from '../lib/characterFilters'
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
  const hasActiveFilters =
    Boolean(filters.name) ||
    Boolean(filters.species) ||
    Boolean(filters.status) ||
    Boolean(filters.gender)

  return (
    <section className="filters-card" aria-label="Character filters">
      <div className="filters-row">
        <label className="filter-group">
          <span className="visually-hidden">Filter by name</span>
          <input
            type="search"
            value={draftName}
            onChange={(event) => onDraftNameChange(event.target.value)}
            placeholder="Filter by name..."
          />
        </label>

        <label className="filter-group">
          <span className="visually-hidden">Filter by species</span>
          <select
            value={filters.species}
            onChange={(event) => onSpeciesChange(event.target.value)}
          >
            <option value="">Species</option>
            {SPECIES_OPTIONS.map((species) => (
              <option key={species} value={species}>
                {species}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-group">
          <span className="visually-hidden">Filter by gender</span>
          <select
            value={filters.gender}
            onChange={(event) => onGenderChange(event.target.value as GenderFilterValue)}
          >
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-group">
          <span className="visually-hidden">Filter by status</span>
          <select
            value={filters.status}
            onChange={(event) => onStatusChange(event.target.value as StatusFilterValue)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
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
          Clear
        </button>
      </div>

      <div className="filter-actions">
        <div className="filter-meta">
          <span className="meta-dot" aria-hidden="true" />
          <span>{isBusy ? 'Warping through dimensions...' : 'Results are synced to the URL.'}</span>
        </div>
      </div>
    </section>
  )
}
