import AnalyticsChoice from './AnalyticsChoice'
import { gtm } from '@/lib/verification'
import SmokeText from './SmokeText'
import Image from 'next/image'
import Link from 'next/link'
import { Start } from './Brand'
import { navigation, email, socials } from '@/content/navigation'
import { serviceLinks } from '@/content/site'
export function Closing() {
  return (
    <section className="wrap block closing">
      <small className="eyebrow">Ready to build?</small>
      <h2>
        What should your customers
        <br /> be able to do next?
      </h2>
      <p>
        Tell us what you’re building. We’ll help you work out what to test
        first.
      </p>
      <div className="actions">
        <Start />
        <Link className="button light" href="/work/">
          View our work
        </Link>
      </div>
    </section>
  )
}
export function Footer() {
  const cyear = new Date().getFullYear()

  return (
    <footer className="wrap frame">
      <div>
        <div className="logo">
          <Image src="/arkon.svg" width={26} height={25} alt="" />
          <SmokeText />
        </div>
        <p>Product design and software development studio.</p>
        <small>Musanze, Rwanda</small>
      </div>
      <div>
        <strong>Arkon</strong>
        {navigation.map(([url, label]) => (
          <Link key={url} href={url + '/'}>
            {label}
          </Link>
        ))}
      </div>
      <div>
        <strong>Services</strong>
        {serviceLinks.map(([id, name]) => (
          <Link key={id} href={'/services/' + id + '/'}>
            {name}
          </Link>
        ))}
      </div>
      <div>
        <strong>Contact</strong>
        <Link href="/contact/">Start a project ↗</Link>
        <a href={'mailto:' + email}>{email}</a>
      </div>
      <section aria-label="Social profiles" className="socials">
        {socials.map(([name, url]) => (
          <a key={name} href={url}>
            {name} <span aria-hidden="true">&#8599;</span>
          </a>
        ))}
      </section>
      <small className="finePrint">
        <span>&copy; {cyear} arkonmade</span>
        <Link href="/privacy/">Privacy</Link>
        <Link href="/terms/">Terms</Link>
        <AnalyticsChoice id={gtm} ahrefs={process.env.AHREFS_ANALYTICS_KEY} />
      </small>
    </footer>
  )
}
