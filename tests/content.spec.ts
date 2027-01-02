import { test, expect } from '@playwright/test'
test('capabilities, project selection and gallery keyboard controls', async ({
  page,
}) => {
  await page.goto('/')
  for (const [i, heading] of [
    'Deployments',
    'Subscriptions',
    'Components',
    'Review queue',
  ].entries()) {
    await page.locator('.studioGrid button').nth(i).click()
    await expect(page.locator('.bar')).toContainText(heading)
  }
  await page.locator('.serviceMenu button').last().click()
  await expect(page.locator('.scope a')).toHaveAttribute(
    'href',
    '/services/ai/',
  )
  await page
    .locator('.choices')
    .first()
    .getByRole('button', { name: /Folio/ })
    .click()
  await page.locator('.projectCard').click()
  await expect(page.locator('h1')).toContainText('Folio')
  await page.locator('.enlarge').click()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog')).toContainText('Relay')
  await page.keyboard.press('Escape')
  await expect(page.locator('.enlarge')).toBeFocused()
})
test('school, reading and category filter', async ({ page }) => {
  await page.goto('/process/')
  await expect(page.locator('h1')).toHaveText('Arkon School')
  await page.locator('.school .gallery a').first().click()
  await expect(page.locator('.reading section')).toHaveCount(4)
  await page.locator('nav').getByText('Insights').click()
  await page.locator('.filters').getByText('Engineering').click()
  await expect(page.locator('.story')).toHaveCount(1)
  await page.locator('.story').click()
  await expect(page.locator('h1')).toContainText('invitation')
})
