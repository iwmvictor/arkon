import { email } from '@/content/navigation'
import Link from 'next/link'
import { url } from '@/lib/seo'

export function reviewMetadata(path: string, title: string) {
  return {
    title: title + ' | Arkon',
    description:
      title + ' is awaiting publication. Contact Arkon with questions.',
    robots: { index: false, follow: true },
    alternates: { canonical: url(path) },
  }
}
export default function LegalNotice({ title }: { title: string }) {
  return (
    <main id="main">
      <section className="wrap intro">
        <small>
          <Link href="/">Home</Link> / Pending review
        </small>
        <h1>{title}</h1>
        <p>
          This document is awaiting review. Arkon has not published an approved
          version here yet.
        </p>
        <a href={'mailto:' + email}>Contact {email}</a>
      </section>
    </main>
  )
}
