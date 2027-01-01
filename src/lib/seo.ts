import type { Metadata } from 'next'
import { pages } from '@/content/site'
import { email } from '@/content/navigation'

const configuredOrigin = new URL(
  process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://arkonmade.com',
)
if (
  configuredOrigin.protocol !== 'https:' ||
  configuredOrigin.username ||
  configuredOrigin.password ||
  configuredOrigin.pathname !== '/' ||
  configuredOrigin.search ||
  configuredOrigin.hash
)
  throw new Error(
    'SITE_URL must be a public HTTPS origin without credentials, path, query or fragment.',
  )
export const origin = configuredOrigin.origin
export const url = (path: string) => origin + path + (path === '/' ? '' : '/')
const titles: Record<string, string> = {
  '/services': 'Product Design and Engineering Services',
  '/insights': 'Product, Design and Engineering Insights',
  '/studio': 'Product Studio in Musanze, Rwanda',
  '/process': 'Arkon School for Product Builders',
  '/work': 'Work and Concept Case Studies',
  '/services/mvp': 'MVP Development for Startups',
}
export function metadataFor(path: string): Metadata {
  const [name, description] = pages[path]
  const title = (titles[path] || name) + ' | Arkon'
  const images = [origin + '/control.jpg']
  return {
    title,
    description,
    alternates: { canonical: url(path) },
    openGraph: { title, description, url: url(path), type: 'website', images },
    twitter: { card: 'summary', title, description, images },
  }
}
export function schemaFor(path: string) {
  const [name, description] = pages[path]
  const org = {
    '@type': 'Organization',
    '@id': origin + '/#studio',
    name: 'Arkon',
    url: origin,
    email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Musanze',
      addressCountry: 'RW',
    },
  }
  const publisher = { '@id': org['@id'] }
  const website = {
    '@type': 'WebSite',
    '@id': origin + '/#website',
    name: 'Arkon',
    url: url('/'),
    publisher,
  }
  const parent = path.slice(0, path.lastIndexOf('/'))
  const trail = path === '/' ? [] : ['/', ...(parent ? [parent] : []), path]
  const breadcrumb = trail.length
    ? {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((route, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: i ? pages[route][0] : 'Home',
          item: url(route),
        })),
      }
    : undefined
  const mainEntity = path.startsWith('/services/')
    ? { '@type': 'Service', name, provider: publisher }
    : undefined
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebPage',
        '@id': url(path) + '#page',
        isPartOf: { '@id': website['@id'] },
        breadcrumb,
        name: metadataFor(path).title,
        description,
        url: url(path),
        publisher,
        mainEntity: path.startsWith('/insights/')
          ? {
              '@type': 'Article',
              headline: name,
              description,
              url: url(path),
              publisher,
              mainEntityOfPage: { '@id': url(path) + '#page' },
            }
          : mainEntity,
      },
      website,
    ],
  }
}
