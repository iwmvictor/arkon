import { test, expect } from '@playwright/test'
import { existsSync } from 'node:fs'
import { pages } from '../src/content/site'

if (existsSync('.env')) process.loadEnvFile('.env')

test('public verification and discovery without JS', async ({
  browser,
  baseURL,
  request,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  await page.goto('/')
  await expect(page.locator('main')).toContainText('Musanze, Rwanda')
  const env = process.env
  for (const [name, tokens] of Object.entries({
    'google-site-verification': [env.GSC_ID, env.SITE_VERIFICATION_ID],
    'msvalidate.01': [env.BING_SITE_VERIFICATION_ID],
    'ahrefs-site-verification': [env.AHREF_SITE_VERIFICATION_ID],
  })) {
    const expected = [...new Set(tokens.filter(Boolean))]
    const values = await page
      .locator('meta[name="' + name + '"]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('content')))
    expect(values.sort()).toEqual(expected.sort())
  }
  const canonical = await page
    .locator('link[rel=canonical]')
    .getAttribute('href')
  const index = await request.get('/llms.txt')
  expect(index.status()).toBe(200)
  const body = await index.text()
  for (const path of Object.keys(pages))
    expect(body).toContain(
      '(' + new URL(path === '/' ? path : path + '/', canonical!).href + ')',
    )
  if (env.IDXNOW_ID) {
    const key = await request.get('/' + env.IDXNOW_ID + '.txt', {
      maxRedirects: 0,
    })
    expect(key.status()).toBe(200)
    expect((await key.text()).trim()).toBe(env.IDXNOW_ID)
  }
  if (env.AHREF_SITE_VERIFICATION_ID)
    expect(
      (
        await request.get('/ahrefs_' + env.AHREF_SITE_VERIFICATION_ID, {
          maxRedirects: 0,
        })
      ).status(),
    ).toBe(200)
  await page.close()
})
test('textarea stays fixed and GTM requires opt-in', async ({ page }) => {
  let loads = 0
  await page.route(
    /https:\/\/(www.googletagmanager.com|analytics.ahrefs.com)\//,
    async (route) => {
      loads++
      await route.fulfill({
        contentType: 'application/javascript',
        body: 'void 0',
      })
    },
  )
  await page.goto('/contact/')
  const count =
    Number(!!process.env.GTM_ID) + Number(!!process.env.AHREFS_ANALYTICS_KEY)
  if (!count) {
    await expect(page.locator('.consent')).toHaveCount(0)
    return
  }
  await page.getByRole('button', { name: 'Decline analytics' }).click()
  await page.reload()
  const next = page.getByRole('button', { name: 'Continue' })
  await expect(next).toBeEnabled()
  await expect(page.locator('.consent')).toHaveCount(0)
  await page.getByText('Ask a question', { exact: true }).click()
  await next.click()
  await expect(page.locator('textarea')).toHaveCSS('resize', 'none')
  await expect(page.locator('select')).toHaveCount(0)
  expect(loads).toBe(0)
  await page.getByRole('button', { name: 'Cookie preferences' }).click()
  await page.getByRole('button', { name: 'Accept analytics' }).click()

  await expect.poll(() => loads).toBe(count)
  await page.reload()
  await expect.poll(() => loads).toBe(2 * count)
  await page.getByRole('button', { name: 'Cookie preferences' }).click()
  await Promise.all([
    page.waitForEvent('load'),
    page.getByRole('button', { name: 'Decline analytics' }).click(),
  ])
  await expect(next).toBeEnabled()
  expect(loads).toBe(2 * count)
})

test('canonical slash rules preserve file URLs', async ({ request }) => {
  for (const path of ['/services', '/work/folio', '/studio']) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status()).toBe(308)
    expect(response.headers().location).toBe(path + '/')
  }
})
