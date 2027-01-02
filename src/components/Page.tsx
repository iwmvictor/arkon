import Contours from '@/components/Contours'
import { ViewTransition } from 'react'
import ReadingProgress from './ReadingProgress'
import Link from 'next/link'
import { pages, type Service } from '@/content/site'
import { schemaFor } from '@/lib/seo'
import type { ReactNode } from 'react'
const headlines: Record<string, string> = {
  '/work': 'Selected work',
  '/services': 'Design and development',
  '/process': 'Arkon School',
  '/studio': 'Know what to build before you commit.',
  '/insights': 'Decisions behind better products',
  '/contact': 'What would you like to change?',
}
export default function Page({
  path,
  service,
  children,
}: {
  path: string
  service?: Service
  children: ReactNode
}) {
  const info = pages[path]
  const parent = path.slice(0, path.lastIndexOf('/'))
  return (
    <ViewTransition name="arkon-page">
      <main id="main" className={path.split('/')[1]}>
        {(parent === '/insights' || parent === '/work') && <ReadingProgress />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaFor(path)).replace(/</g, '\\u003c'),
          }}
        />
        {path !== '/' && (
          <section className="wrap intro">
            <Contours />
            <span className="cutout" aria-hidden="true" />
            <small>
              <Link href="/">Home</Link> /{' '}
              {parent && <Link href={parent + '/'}>{pages[parent][0]} / </Link>}
              {info[0]}
            </small>
            <h1>{service?.[1] || headlines[path] || info[0]}</h1>
            <p>{service?.[2] || info[1]}</p>
          </section>
        )}
        {children}
      </main>
    </ViewTransition>
  )
}
