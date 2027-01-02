import { test, expect } from '@playwright/test'

test('route crossfade, article progress and history position', async ({
  page,
}) => {
  await page.goto('/insights/')
  await expect(page.locator('html')).toHaveClass(/lenis/)
  await page.evaluate(() =>
    document.addEventListener('animationstart', (e) => {
      if (e.animationName === 'page-enter')
        document.documentElement.dataset.wipe = 'true'
    }),
  )
  const card = page.locator('.story').last()
  await card.scrollIntoViewIfNeeded()
  await card.evaluate((el) =>
    el.addEventListener(
      'click',
      () => {
        sessionStorage.setItem('beforeNavigation', String(scrollY))
      },
      { once: true },
    ),
  )
  await card.click()
  const position = await page.evaluate(() =>
    Number(sessionStorage.getItem('beforeNavigation')),
  )
  expect(position).toBeGreaterThan(0)
  const progress = page.getByRole('progressbar')
  await expect(progress).toHaveAttribute('aria-valuenow', '0')
  await expect(page.locator('html')).toHaveAttribute('data-wipe', 'true')
  await page.mouse.wheel(0, 420)
  await expect
    .poll(() => progress.evaluate((el) => Number(el.ariaValueNow)))
    .toBeGreaterThan(0)
  // Keep scrolling through Lenis so its in-flight wheel animation cannot
  // overwrite a native scrollIntoView call.
  await page.mouse.wheel(
    0,
    await page.evaluate(() => document.body.scrollHeight),
  )
  await expect(progress).toHaveAttribute('aria-valuenow', '100')
  await page.goBack()
  await expect(card).toBeVisible()
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(position, 0)
  await page.goForward()
  await expect(progress).toBeVisible()
})

test('pointer follows context, bounds magnets and disables on preference change', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/lenis/)
  const cursor = page.locator('.customCursor')
  const button = page.locator('.hero .button').first()
  await button.hover({ position: { x: 12, y: 12 } })
  await expect(cursor).toHaveAttribute('data-mode', 'link')
  const distance = await button.evaluate((el) =>
    Math.hypot(
      ...['--mx', '--my'].map((k) =>
        parseFloat(getComputedStyle(el).getPropertyValue(k)),
      ),
    ),
  )
  expect(distance).toBeGreaterThan(0)
  expect(distance).toBeLessThanOrEqual(6.01)
  await page.locator('.previewRow button').first().hover()
  await expect(page.locator('.peek').first()).toHaveAttribute('data-show', '')
  await page.locator('.projectCard .art').hover()
  await expect(cursor).toHaveText('View')
  await expect(page.locator('.projectCard .art')).toHaveAttribute(
    'data-lit',
    '',
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(cursor).toBeHidden()
  await expect(page.locator('html')).not.toHaveAttribute('data-pointer', '')
  await expect(page.locator('.outcomes .quarters a')).toHaveCount(4)
})

test('form fields retain the system cursor and anchors land on the correct section', async ({
  page,
}) => {
  await page.goto('/contact/')
  await expect(page.locator('html')).toHaveClass(/lenis/)
  await page.locator('header .button').hover()
  await expect(page.locator('.customCursor span')).toBeVisible()
  await page.locator('input').first().hover()
  await expect(page.locator('.customCursor span')).toBeHidden()
  await page.goto('/services/mvp/')
  await page.locator('main a[href="/studio/#approach"]').click()
  await expect(page.locator('#approach')).toBeInViewport()
})

test('touch devices never activate pointer decoration', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 },
  })
  await page.goto('/')
  if (await page.locator('.finePrint button').count())
    await page.getByText('Decline analytics').tap()
  await page.locator('.studioGrid button').last().tap()
  await expect(page.locator('.bar')).toContainText('Review queue')
  await expect(page.locator('.customCursor span')).toBeHidden()
  await expect(page.locator('html')).not.toHaveClass(/lenis/)
  await page.close()
})
