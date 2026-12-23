import { test, expect } from '@playwright/test'

test.describe('Page frame', () => {
  test('should render the Footer', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('footer')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Quick Links' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible()
  })

  test('should render a home page with a single top-level heading', async ({ page }) => {
    await page.goto('/')

    // Whatever a fork puts on `/`, it must still be a well-formed page.
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.locator('main#main-content')).toBeVisible()
  })
})
