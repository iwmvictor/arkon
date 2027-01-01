'use client'
import { useState } from 'react'
import Link from 'next/link'
import { scopes } from '@/content/scope'
import type { serviceLinks } from '@/content/site'
export default function Services({ links }: { links: typeof serviceLinks }) {
  const [index, set] = useState(0)
  const [name, , description, items] = scopes[index]
  return (
    <section className="wrap block pair">
      <div>
        <small className="eyebrow">What we build</small>
        <h2>End-to-end product development for founders</h2>
        <div className="choices serviceMenu">
          {links.map(([id, label], i) => (
            <button key={id} aria-pressed={i === index} onClick={() => set(i)}>
              {label}
              <small>{scopes[i][1]}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="scope" aria-live="polite">
        <small>0{index + 1} / Capability</small>
        <h3>{name}</h3>
        <p>{description}</p>
        <small>Deliverables</small>
        <ul>
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Link href={'/services/' + links[index][0] + '/'}>
          Explore this service ↗
        </Link>
      </div>
    </section>
  )
}
