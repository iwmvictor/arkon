import { test, expect } from '@playwright/test'

test('mobile menu reserves space, closes outside and returns keyboard focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const trigger = page.locator('.menu')
  const bounds = () =>
    page
      .locator('header .logo,header .button,.hero')
      .evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().toJSON()),
      )
  const before = await bounds()
  await trigger.click()
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('nav')).toBeVisible()
  expect(await bounds()).toEqual(before)
  await page.keyboard.press('Tab')
  await expect(page.locator('nav a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await page.mouse.click(8, 520)
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  expect(await bounds()).toEqual(before)
  await expect(page.locator('html')).not.toHaveClass(/lenis/)
})

test('smooth wheel, parallax, route cleanup and motion preferences', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const root = page.locator('html')
  const scene = page.locator('.scene')
  await expect(root).toHaveClass(/lenis/)
  await expect(scene).not.toHaveCSS('transform', 'none')
  const initial = await scene.evaluate((el) => getComputedStyle(el).transform)
  await page.mouse.wheel(0, 560)
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(500)
  await expect(scene).not.toHaveCSS('transform', initial)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(root).not.toHaveClass(/lenis/)
  await expect(scene).toHaveCSS('transform', 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(root).toHaveClass(/lenis/)
  await page.locator('header nav a[href="/studio/"]').click()
  await expect(page.locator('main')).toHaveClass('studio')
  await expect(root).toHaveClass(/lenis/)
  await page.goBack()
  await expect(scene).toBeVisible()
  await page.setViewportSize({ width: 375, height: 812 })
  await expect(root).not.toHaveClass(/lenis/)
  await expect(scene).toHaveCSS('transform', 'none')
  expect(errors).toEqual([])
})

test('reduced motion keeps content visible and controls accessible', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const primary = page.locator('.hero .button').first()
  await expect(primary).toHaveCSS('background-color', 'rgb(198, 59, 37)')
  await expect(primary).toHaveCSS('color', 'rgb(255, 255, 255)')
  await primary.hover()
  await expect(primary).toHaveCSS('transform', 'none')
  await expect(primary).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('.hero .light')).toHaveCSS(
    'color',
    'rgb(28, 28, 30)',
  )
  await page.locator('footer').scrollIntoViewIfNeeded()
  await expect(page.locator('html')).not.toHaveClass(/lenis/)
  await expect(page.locator('.closing h2')).toHaveCSS('opacity', '1')
})
