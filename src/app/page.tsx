import Contours from '@/components/Contours'
import { Approach, Principles } from '@/components/Approach'
import { Closing } from '@/components/Closing'
import Facts from '@/components/Facts'
import SelectedWork from '@/components/SelectedWork'
import School from '@/components/School'
import Link from 'next/link'
import { Start } from '@/components/Brand'
import Preview from '@/components/Preview'
import Services from '@/components/Services'
import { serviceLinks } from '@/content/site'
import { metadataFor } from '@/lib/seo'
import Page from '@/components/Page'
export const metadata = metadataFor('/')
export default function Home() {
  return (
    <Page path="/">
      <section className="hero wrap frame">
        <Contours />
        <span className="cutout" aria-hidden="true" />
        <h1>
          Find out what customers need.
          <br />
          Build what they’ll use<span>.</span>
        </h1>
        <p>
          Arkon is a product design and software development studio in Musanze,
          Rwanda. We help founders launch MVPs, SaaS platforms and AI products.
        </p>
        <div className="actions">
          <Start />
          <Link className="button light" href="/work/">
            <i aria-hidden="true" />
            View our work
          </Link>
        </div>
      </section>
      <Preview services={serviceLinks} />
      <Facts />
      <SelectedWork />
      <Services links={serviceLinks} />
      <Approach />
      <Principles />
      <School />
      <Closing />
    </Page>
  )
}
