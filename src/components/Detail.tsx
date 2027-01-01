import Link from 'next/link'
import type { Service } from '@/content/site'
import { Start } from './Brand'
export default function Detail({ service }: { service: Service }) {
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
        <Link href="/studio/#approach">Our studio approach →</Link>
      </div>
    </section>
  )
}
