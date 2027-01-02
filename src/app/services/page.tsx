import Link from 'next/link'
import { metadataFor } from '@/lib/seo'
import { services } from '@/content/site'
import { scopes } from '@/content/scope'
import Page from '@/components/Page'
import Capability from '@/components/Capability'
export const metadata = metadataFor('/services')
export default function Route() {
  return (
    <Page path="/services">
      {services.map(([id, name, , problem, example], i) => (
        <section className="wrap block serviceSection" key={id}>
          <small className="eyebrow">
            0{i + 1} / {scopes[i][1]}
          </small>
          <h2>
            <Link href={'/services/' + id + '/'}>{name} ↗</Link>
          </h2>
          <p>{scopes[i][2]}</p>
          <div className="demo">
            <Capability index={i} />
          </div>
          <div className="pair">
            <div>
              <h3>How we approach it</h3>
              <p>{problem}</p>
              <p>{example}</p>
            </div>
            <div>
              <h3>Deliverables</h3>
              <ul>
                {scopes[i][3].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Link className="accent" href={'/contact/?service=' + id}>
                Discuss this service →
              </Link>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap block split">
        <div>
          <h2>Planning your first product</h2>
          <p>
            <Link href="/insights/web-designer-rwanda/">
              Do you need a web designer, graphic designer or developer? →
            </Link>
          </p>
        </div>
        <div>
          <h3>Can I start without a technical cofounder?</h3>
          <p>
            Yes. Bring a customer problem and an example of how someone handles
            it today. For a booking tool, that might be a calendar and a message
            thread. We turn that example into a user flow you can test before
            committing to a build.
          </p>
          <h3>Do I need a prototype or a working MVP?</h3>
          <p>
            A prototype lets you watch someone choose a date and request a
            booking. A working MVP lets you find out whether they follow through
            when a real slot is available.{' '}
            <Link href="/insights/first-release/">
              See how to choose the first features.
            </Link>
          </p>
          <h3>What affects software development cost and timing?</h3>
          <p>
            A simple booking request might need one form and an email. Live
            availability adds calendar integration and a way to handle competing
            requests. We agree on those requirements, the budget and the release
            plan together before development starts.
          </p>
          <Link className="accent" href="/contact/">
            Discuss your project &#8594;
          </Link>
        </div>
      </section>
    </Page>
  )
}
