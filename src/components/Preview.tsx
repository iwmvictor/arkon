'use client'
import { useState } from 'react'
import Capability from './Capability'
import type { serviceLinks } from '@/content/site'
import Link from 'next/link'
const labels = ['MVP Dev', 'SaaS Eng.', 'Design', 'AI Products']
export default function Preview({
  services,
}: {
  services: typeof serviceLinks
}) {
  const [index, setIndex] = useState(0)
  return (
    <section className="show" aria-label="Explore our capabilities">
      <div className="scene" aria-hidden="true" />
      <div className="switch">
        {services.map(([id, name], i) => (
          <button
            key={id}
            aria-pressed={i === index}
            title={name}
            onClick={() => setIndex(i)}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      <Capability index={index} />
      <Link
        className="previewLink"
        href={'/services/' + services[index][0] + '/'}
      >
        Explore {services[index][1]} →
      </Link>
    </section>
  )
}
