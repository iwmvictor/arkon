import Link from 'next/link'
import type { Service } from '@/content/site'
import { Start } from './Brand'
export default function Detail({ service }: { service: Service }) {
  const reading = {
    mvp: ['first-release', 'How to scope your first MVP'],
    design: ['interrupted-forms', 'Designing forms that save progress'],
    saas: ['one-invitation', 'How SaaS invitations and permissions work'],
    ai: ['review-queue', 'When AI support replies need human review'],
  } as const
  const [id, , , problem, example, delivery, q, a] = service
  return (
    <section className="wrap split block">
      <div>
        <h2>How it works</h2>
        <Start service={id} />
      </div>
      <div>
        <p>{problem}</p>
        <p>{example}</p>
        <h3>What you take away</h3>
        <p>{delivery}</p>
        <details>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
        <p>
          <Link href={'/insights/' + reading[id][0] + '/'}>
            {reading[id][1]} &#8594;
          </Link>
        </p>
        <Link href="/studio/#approach">Our studio approach →</Link>
      </div>
    </section>
  )
}
