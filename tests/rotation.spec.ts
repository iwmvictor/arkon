import { test, expect } from '@playwright/test'

test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })

test('homepage advances all three sections and respects pause and reduced motion', async ({
  page,
}) => {
  await page.clock.install()
  await page.goto('/')
  await expect(page.locator('.processFlow')).toHaveAttribute(
    'data-running',
    'true',
  )
  const active = () =>
    page
      .locator(
        '.choices button[aria-pressed=true],.processFlow button[aria-pressed=true]',
      )
      .allTextContents()
  const first = await active()
  expect(first).toHaveLength(3)
  await page.clock.fastForward(10000)
  const next = await active()
  next.forEach((value, i) => expect(value).not.toBe(first[i]))
  await page.getByRole('button', { name: 'Pause case studies' }).tap()
  await page.clock.fastForward(10000)
  expect((await active())[0]).toBe(next[0])
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.processFlow')).toHaveAttribute(
    'data-running',
    'false',
  )
  const stopped = await active()
  await page.clock.fastForward(10000)
  expect(await active()).toEqual(stopped)
})

test('touch menu opens and follows a full-width active link', async ({
  page,
}) => {
  await page.goto('/work/')
  await page.locator('.menu').tap()
  const current = page.locator('nav [aria-current]')
  await expect(current).toBeVisible()
  expect(
    await current.evaluate(
      (el) =>
        getComputedStyle(el, '::after').width === getComputedStyle(el).width,
    ),
  ).toBe(true)
  await page.locator('nav a[href="/studio/"]').tap()
  await expect(page).toHaveURL(/\/studio\/$/)
  await expect(page.locator('nav')).toBeHidden()
})
