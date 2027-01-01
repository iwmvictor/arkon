import Link from 'next/link'
import Image from 'next/image'
export function Logo() {
  return (
    <Link className="logo" href="/">
      <Image height={29} src="/arkon.svg" alt="" width={31} />
      arkon
    </Link>
  )
}
export function Start({ service = '' }) {
  return (
    <Link
      className="button"
      href={'/contact/' + (service ? '?service=' + service : '')}
    >
      Start a project <span aria-hidden="true">↗</span>
    </Link>
  )
}
