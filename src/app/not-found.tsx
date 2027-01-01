import Link from 'next/link'
export const metadata = {
  title: 'Page missing | Arkon',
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
