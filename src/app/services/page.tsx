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
    </Page>
  )
}
