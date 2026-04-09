import { expect, test } from '@playwright/test'
import { mockRickAndMortyApi } from './helpers/mockRickAndMortyApi'

test.describe('Rick and Morty Explorer', () => {
  test.beforeEach(async ({ page }) => {
    await mockRickAndMortyApi(page)
  })

  test('loads the list, filters characters, and syncs filter state to the URL', async ({
    page,
  }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Character roster' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible()
    await expect(page.getByText('3 results')).toBeVisible()

    await page.getByPlaceholder('Filter by name...').fill('Summer')

    await expect
      .poll(() => new URL(page.url()).searchParams.get('name'))
      .toBe('Summer')

    await expect(page.getByRole('heading', { name: 'Summer Smith' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toHaveCount(0)
    await expect(page.getByText('1 result')).toBeVisible()
  })

  test('opens character details from the list and supports direct deep links', async ({
    page,
  }) => {
    await page.goto('/')

    await page.getByRole('link', { name: 'Open details for Rick Sanchez' }).click()
    await expect(page).toHaveURL(/\/character\/1$/)
    await expect(page.getByRole('heading', { name: 'Character details' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible()

    await page.goto('/character/47')
    await expect(page.getByRole('heading', { name: 'Birdperson' })).toBeVisible()
    await expect(page.getByText('API snapshot')).toBeVisible()
  })

  test('keeps localized detail labels separated from their values in Russian', async ({
    page,
  }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Switch language to Russian' }).click()
    await page.getByRole('link', { name: 'Открыть детали для Rick Sanchez' }).click()

    const originLabel = page.locator('.detail-stat-row').first().locator('dt')
    await expect(originLabel).toHaveText('Происхождение')

    const originLabelFits = await originLabel.evaluate(
      (element) => element.scrollWidth <= element.clientWidth,
    )

    expect(originLabelFits).toBe(true)
  })

  test('persists theme and language selection across reloads', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('switch', { name: 'Switch to dark theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    await page.getByRole('button', { name: 'Switch language to Russian' }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
    await expect(page.getByRole('heading', { name: 'Список персонажей' })).toBeVisible()

    await page.reload()

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
    await expect(page.getByRole('heading', { name: 'Список персонажей' })).toBeVisible()
  })

  test('renders the not-found route', async ({ page }) => {
    await page.goto('/portal/unknown')

    await expect(page.getByText('This portal is empty.')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Go back home' })).toBeVisible()
  })
})

test.describe('Failure handling', () => {
  test('shows a user-safe error state when the API is unavailable', async ({ page }) => {
    await mockRickAndMortyApi(page, { failAllRequests: true })
    await page.goto('/')

    await expect(page.getByRole('alert')).toContainText('The portal connection broke.')
    await expect(page.getByRole('alert')).toContainText('Upstream unavailable')
  })
})
