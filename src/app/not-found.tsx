import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
export const metadata = {
  ...pageMetadata(
    'Page missing | Arkon',
    'This page could not be found. Visit Arkon’s homepage to explore services, work and insights.',
  ),
  robots: { index: false },
}
export default function Missing() {
  return (
    <main id="main" className="wrap intro">
      <small>404</small>
      <h1>Page missing</h1>
      <p>
        <Link href="/">Return home</Link>
      </p>
    </main>
  )
}
