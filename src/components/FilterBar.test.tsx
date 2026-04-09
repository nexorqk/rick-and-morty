import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { DEFAULT_FILTERS } from '../lib/characterFilters'
import { FilterBar } from './FilterBar'

describe('FilterBar', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en')
  })

  it('exposes labeled controls and disables reset when filters are already clear', () => {
    render(
      <FilterBar
        filters={DEFAULT_FILTERS}
        draftName=""
        isBusy={false}
        onDraftNameChange={vi.fn()}
        onSpeciesChange={vi.fn()}
        onGenderChange={vi.fn()}
        onStatusChange={vi.fn()}
        onReset={vi.fn()}
      />,
    )

    expect(screen.getByRole('searchbox', { name: /name/i })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /species/i })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /gender/i })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: /status/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /clear/i })).toBeDisabled()
  })
})
