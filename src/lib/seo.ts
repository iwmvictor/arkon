import type { Metadata } from 'next'
import { pages } from '@/content/site'
import { email, socials } from '@/content/navigation'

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
  '/services': 'Product Design and Software Development Services',
  '/services/design': 'UI and UX Design for Startups',
  '/services/saas': 'SaaS Development and Subscription Billing',
  '/services/ai': 'AI Integration and Workflow Automation',
  '/contact': 'Start a Project in Musanze, Rwanda',
  '/insights': 'Product, Design and Engineering Insights',
  '/studio': 'Product Studio in Musanze, Rwanda',
  '/process': 'Arkon School for Product Builders',
  '/work': 'Work and Concept Case Studies',
  '/services/mvp': 'MVP Development for Startups',
}
const image = {
  url: origin + '/og-image.jpeg',
  width: 1403,
  height: 736,
  type: 'image/jpeg',
  alt: 'The Arkon logo surrounded by portraits and product icons with the words “People. Products. Possibilities.”',
}

export function pageMetadata(
  title: string,
  description: string,
  path?: string,
): Metadata {
  const canonical = path ? url(path) : undefined
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title,
      description,
      siteName: 'Arkon',
      url: canonical,
      type: path?.startsWith('/insights/') ? 'article' : 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  }
}
export function metadataFor(path: string): Metadata {
  const [name, description] = pages[path]
  return pageMetadata((titles[path] || name) + ' | Arkon', description, path)
}
export function schemaFor(path: string) {
  const [name, description] = pages[path]
  const org = {
    '@type': 'Organization',
    '@id': origin + '/#studio',
    name: 'Arkon',
    alternateName: 'Arkonmade',
    logo: origin + '/arkon.svg',
    sameAs: socials.map(([, href]) => href),
    description: pages['/'][1],
    url: url('/'),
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
    ? {
        '@type': 'Service',
        name,
        description,
        url: url(path),
        provider: publisher,
      }
    : undefined
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebPage',
        image: image.url,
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
              image: image.url,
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
