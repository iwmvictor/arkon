import Link from 'next/link'
import School from '@/components/School'
import { metadataFor } from '@/lib/seo'
import Page from '@/components/Page'
export const metadata = metadataFor('/process')
export default function Route() {
  return (
    <Page path="/process">
      <School full />
      <section className="wrap block pair">
        <h2>Try a studio critique</h2>
        <div>
          <p>
            Bring your sketch, flow or decision table to a peer. Give them the
            task without explaining your solution. Ask where they would start,
            what they expect next and which detail feels uncertain.
          </p>
          <p>
            Change one thing, repeat the exercise and compare what happened.
            Keep both versions as a record of your thinking.
          </p>
          <Link href="/insights/">Browse the reading library →</Link>
        </div>
      </section>
    </Page>
  )
}
