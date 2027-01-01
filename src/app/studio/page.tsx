import { metadataFor } from '@/lib/seo'
import Page from '@/components/Page'
import { Approach, Principles } from '@/components/Approach'
import { Closing } from '@/components/Closing'
export const metadata = metadataFor('/studio')
export default function Route() {
  return (
    <Page path="/studio">
      <section className="wrap block pair">
        <div>
          <small className="eyebrow">Musanze, Rwanda</small>
          <h2>One team from sketch to release</h2>
        </div>
        <div>
          <p>
            Arkon also goes by Arkonmade. Founders often come to us with a
            problem and several ways to solve it. We bring design and
            engineering into the first conversation so the cost of a decision is
            visible while it’s still easy to change.
          </p>
          <p className="scrollCopy">
            For us, craft shows up in the details someone relies on. A form
            keeps a draft when a connection drops. An invitation explains what a
            new teammate can access. Those decisions belong in a prototype as
            much as in the code.
          </p>
          <p>
            We like to put a working version in front of the people it’s meant
            for. Watching someone try to use it tells us what to question in the
            next studio review.
          </p>
        </div>
      </section>
      <Principles />
      <Approach />
      <Closing />
    </Page>
  )
}
