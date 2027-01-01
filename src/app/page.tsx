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
        <h1>
          Ideas become products.
          <br />
          Products become companies<span>.</span>
        </h1>
        <p>
          We’re a product design and software development studio
          <br className="wide" /> in Musanze, Rwanda. We help founders build and
          launch.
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
