import { test, expect } from '@playwright/test'
import { pages } from '../src/content/site'

for (const path of Object.keys(pages)) {
  test('static page ' + path, async ({ page }) => {
    const issues: string[] = []
    page.on('pageerror', (e) => issues.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') issues.push(m.text())
    })
    page.on('response', (r) => {
      if (r.status() >= 400) issues.push(r.url())
    })
    const route = path === '/' ? path : path + '/'
    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    expect(await response!.text()).toContain('<h1')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page).toHaveTitle(/\| Arkon$/)
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute('href')
    expect(new URL(canonical!).pathname).toBe(route)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      canonical!,
    )
    const data = JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    )
    expect(data['@graph'][1].url).toBe(canonical)
    await page.evaluate(() => document.fonts.ready.then(() => true))
    for (const width of [320, 375, 768, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + ' at ' + width,
      ).toBeLessThanOrEqual(width)
    }
    expect(issues).toEqual([])
  })
}
test('menu, product switcher and service enquiry', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 })
  await page.goto('/')
  if (await page.locator('.finePrint button').count())
    await page.getByText('Decline analytics').click()
  await page.locator('.studioGrid button').nth(1).click()
  await expect(page.locator('.bar')).toContainText('Subscriptions')
  const menu = page.locator('.menu')
  await menu.click()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.locator('nav').getByText('Services').click()
  await expect(page).toHaveURL(/\/services\/$/)
  await page.locator('main [href="/services/saas/"]').click()
  await page.locator('main .button').click()
  const next = page.getByRole('button', { name: 'Continue' })
  await next.click()
  await expect(
    page.getByRole('combobox', { name: 'Service', exact: true }),
  ).toHaveValue('SaaS engineering')
  await expect(page.locator('form')).toHaveJSProperty('noValidate', false)
  await next.click()
  await expect(page.locator('textarea')).toBeVisible()
  await page.fill('textarea', 'A project brief')
  await next.click()
  await page.getByRole('button', { name: 'Back' }).click()
  await expect(page.locator('textarea')).toHaveValue('A project brief')
  await next.click()
  await next.click()
  await page.fill('input', 'Example')
  await expect(page.locator('.draft')).toContainText('A project brief')
  expect(
    await page
      .locator('form')
      .evaluate((form: HTMLFormElement) => form.checkValidity()),
  ).toBe(true)
  await page.goBack()
  await expect(page.locator('h1')).toHaveText('SaaS engineering')
  await page.goForward()
  await next.click()
  await expect(
    page.getByRole('combobox', { name: 'Service', exact: true }),
  ).toHaveValue('SaaS engineering')
})
test('crawler endpoints and missing routes', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  expect(xml.match(/<loc>/g)).toHaveLength(Object.keys(pages).length)
  expect(await (await request.get('/robots.txt')).text()).toContain(
    '/sitemap.xml',
  )
  for (const route of ['/unknown/', '/services/unknown/']) {
    expect((await request.get(route)).status()).toBe(404)
  }
})
