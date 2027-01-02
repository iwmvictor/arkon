import { socials } from '../src/content/navigation'
import { expect, test } from '@playwright/test'
import { resolve } from 'node:path'
import type Axe from 'axe-core'
import { pages } from '../src/content/site'

const paths = [...Object.keys(pages), '/privacy', '/terms'].map((p) =>
  p === '/' ? p : p + '/',
)
test('production metadata, internal destinations and security headers', async ({
  page,
}) => {
  test.setTimeout(90000)
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  for (const path of paths) {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    const headers = response!.headers()
    expect(headers['strict-transport-security']).toContain('max-age=31536000')
    expect(headers['content-security-policy']).toContain(
      "frame-ancestors 'none'",
    )
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['x-powered-by']).toBeUndefined()
    expect(headers['set-cookie']).toBeUndefined()
    titles.add(await page.title())
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute('content')
    expect(description).toBeTruthy()
    descriptions.add(description!)
    const tags = await page.evaluate(() =>
      Object.fromEntries(
        Array.from(document.querySelectorAll('meta'), (node) => [
          node.getAttribute('property') || node.name,
          node.content,
        ]),
      ),
    )
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute('href')
    const image = new URL('/og-image.jpeg', canonical!).href
    expect(tags).toMatchObject({
      'og:url': canonical,
      'og:type':
        path.startsWith('/insights/') && path !== '/insights/'
          ? 'article'
          : 'website',
      'og:title': await page.title(),
      'og:description': description,
      'og:image': image,
      'og:image:width': '1403',
      'og:image:height': '736',
      'og:image:alt': expect.any(String),
      'twitter:card': 'summary_large_image',
      'twitter:image': image,
      'twitter:image:alt': tags['og:image:alt'],
      'twitter:title': await page.title(),
      'twitter:description': description,
    })
    for (const file of ['favicon.svg', 'favicon.png']) {
      await expect(
        page.locator('link[rel="icon"][href="/' + file + '"]'),
      ).toHaveCount(1)
    }
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      'href',
      '/favicon.png',
    )
    for (const anchor of await page
      .locator('a[href]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute('href')!),
      )) {
      if (anchor.startsWith('mailto:')) continue
      const target = new URL(anchor, page.url())
      if (target.origin !== new URL(page.url()).origin) {
        expect(socials.map(([, url]) => url)).toContain(anchor)
        continue
      }
      expect(paths, path + ' → ' + anchor).toContain(target.pathname)
    }
    if (['/privacy/', '/terms/'].includes(path)) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        /noindex/,
      )
      await expect(page.locator('main')).toContainText('awaiting review')
    } else {
      const schema = JSON.parse(
        await page.locator('script[type="application/ld+json"]').innerText(),
      )['@graph'][1]
      if (path !== '/')
        expect(schema.breadcrumb.itemListElement.at(-1).item).toBe(schema.url)
      if (path.startsWith('/insights/') && path !== '/insights/')
        expect(schema.mainEntity['@type']).toBe('Article')
      if (path.startsWith('/services/') && path !== '/services/')
        expect(schema.mainEntity['@type']).toBe('Service')
    }
  }
  expect(titles.size).toBe(paths.length)
  expect(descriptions.size).toBe(paths.length)
})
test('unhydrated enquiry cannot leak private fields to the URL', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false })
  await page.goto('/contact/')
  await expect(page.locator('form button')).toBeDisabled()
  await expect(page.locator('main a[href^="mailto:"]')).toBeVisible()
  await page.close()
})
test('automated accessibility scan', async ({ page }) => {
  test.setTimeout(120000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript({
    path: resolve('node_modules/axe-core/axe.min.js'),
  })
  for (const path of [...paths, '/missing/']) {
    await page.goto(path)
    const issues = await page.evaluate(async () => {
      const { axe } = window as Window & typeof globalThis & { axe: typeof Axe }
      const report = await axe.run({
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
        },
      })
      return report.violations.map((v) => ({
        rule: v.id,
        targets: v.nodes.map((n) => n.target),
      }))
    })
    expect.soft(issues, path).toEqual([])
  }
})

test('public verification documents are served unchanged', async ({
  request,
}) => {
  const { readdir, readFile } = await import('node:fs/promises')
  const files = await readdir('public')
  for (const file of files.filter((f) => /\.(html|txt|xml)$/.test(f))) {
    const result = await request.get('/' + file, { maxRedirects: 0 })
    expect(result.status()).toBe(200)
    expect(
      (await result.body()).equals(await readFile(resolve('public', file))),
    ).toBe(true)
  }
})
