import { createServer, loadEnv } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { pages } from './src/content.js'

const origin = new URL(
  loadEnv('production', process.cwd()).VITE_SITE_URL || 'https://arkonmade.com',
).origin
const template = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  configFile: false,
})
const url = (path) => origin + path + (path === '/' ? '' : '/')
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  for (const [path, [name, description]] of Object.entries({
    ...pages,
    '/404': ['Page missing', 'Return to Arkon.'],
  })) {
    const titles = {
      '/services': 'Product Design and Engineering Services',
      '/insights': 'How to Scope an MVP for Your First Release',
      '/studio': 'Product Studio in Musanze, Rwanda',
      '/process': 'Our Product Development Process',
      '/work': 'Digital Product Interface Studies',
      '/services/mvp': 'MVP Development for Startups',
    }
    const title = (titles[path] || name) + ' | Arkon'
    const org = {
      '@type': 'Organization',
      '@id': origin + '/#studio',
      name: 'Arkon',
      url: origin,
      email: 'hello@arkonmade.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Musanze',
        addressCountry: 'RW',
      },
    }
    const page = {
      '@type': 'WebPage',
      name: title,
      description,
      url: url(path),
      publisher: { '@id': org['@id'] },
    }
    if (path.startsWith('/services/'))
      page.mainEntity = { '@type': 'Service', name, provider: page.publisher }
    const schema = { '@context': 'https://schema.org', '@graph': [org, page] }
    const head =
      path === '/404'
        ? '<meta name="robots" content="noindex">'
        : `
<link rel="canonical" href="${url(path)}">
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url(path)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${origin}/control.jpg">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(schema)}</script>`
    const html = template
      .replace('<title>Arkon</title>', '<title>' + title + '</title>' + head)
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root">' +
          renderToString(createElement(App, { path })) +
          '</div>',
      )
    if (path !== '/404') await mkdir('dist' + path, { recursive: true })
    await writeFile(
      path === '/404'
        ? 'dist/404.html'
        : 'dist' + url(path).slice(origin.length) + 'index.html',
      html,
    )
  }
} finally {
  await vite.close()
}
await writeFile(
  'dist/sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.keys(pages)
      .map((p) => '<url><loc>' + url(p) + '</loc></url>')
      .join('') +
    '</urlset>',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
)
