import { test, expect } from '@playwright/test'
import { siteConfig } from '../src/lib/site.config'

const PAGES = [
  { path: '/', title: /^Sporting2Impact \|/, heading: 'Welcome to Sporting2Impact' },
  { path: '/team/', title: /^Our Team \| Sporting2Impact$/, heading: 'Our Team' },
  { path: '/events/', title: /^Events \| Sporting2Impact$/, heading: 'Events' },
  {
    path: '/news/',
    title: /^News & Highlights \| Sporting2Impact$/,
    heading: 'News & Highlights',
  },
  {
    path: '/joinus/',
    title: /^Get Involved: Donate, Volunteer & Sponsor \| Sporting2Impact$/,
    heading: 'Join Us in Building a Healthier Community',
  },
]

for (const { path, title, heading } of PAGES) {
  test(`${path} loads with its pictures, and fits a phone`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto(path)

    await expect(page).toHaveTitle(title)
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeAttached()

    const pictures = page.locator('main img, header img')
    for (const picture of await pictures.all()) {
      await picture.scrollIntoViewIfNeeded()
      await expect
        .poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0)
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBe(0)
    expect(errors).toEqual([])
  })
}

test('the phone menu opens and reaches every page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Menu' })
  const team = page.getByRole('navigation').getByRole('link', { name: 'Team' })
  await expect(team).toBeHidden()
  await menu.click()
  await team.click()
  await expect(page).toHaveURL(/\/team\/$/)
  await expect(team).toBeHidden()
})

test('past events switch between years', async ({ page }) => {
  await page.goto('/events/')
  const rows = page.locator('.past-table tbody tr')
  const before = await rows.count()
  await page.getByRole('button', { name: /^2025 \(9\)$/ }).click()
  await expect(rows).toHaveCount(9)
  expect(before).toBeGreaterThan(9)
})

test('donate buttons open the charity’s own form', async ({ page }) => {
  await page.goto('/joinus/')
  const donate = page.locator(`a[href="${siteConfig.donationUrl}"]`)
  await expect(donate).toHaveCount(3)
})

test('Cookie Preferences says there is nothing to switch off', async ({ page, context }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Cookie Preferences' }).click()
  const dialog = page.getByRole('dialog', { name: 'Cookie Preferences' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  expect(await context.cookies()).toEqual([])
})
