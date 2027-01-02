'use client'
import { useRef, useState, useEffect } from 'react'
import Capability from './Capability'
import type { serviceLinks } from '@/content/site'
import Link from 'next/link'

function Assembly() {
  return (
    <span className="mini build">
      <span className="window">
        <b>● ● ●　 / bookings</b>
        <span className="workspace">
          <span>
            Trips
            <br />
            Guests
            <br />
            Settings
          </span>
          <span className="pieces">
            <strong>Reservations</strong>
            <span>Lake trail　 09:00</span>
            <span>Ridge walk　11:00</span>
            <span>＋ Add a slot</span>
          </span>
        </span>
      </span>
      <span className="floatPanel">
        <b>Live preview</b>Lake trail
        <br />
        09:00　 ✓ Booked
      </span>
    </span>
  )
}
function Platform() {
  return (
    <span className="mini platform">
      <span className="window">
        <b>North　 /　 Projects　　　● AB　● JK</b>
        <span className="workspace">
          <span>
            Team
            <br />
            Tasks
            <br />
            Pro
          </span>
          <span>
            <strong>
              Completed　
              <span className="swap">
                <span>18 / 24</span>
                <span>19 / 24</span>
              </span>
            </strong>
            <span className="bars">
              {[38, 65, 32, 74, 64, 82, 100].map((h, i) => (
                <i key={i} style={{ height: h + '%' }} />
              ))}
            </span>
            <span className="task">✓　 Set up billing　　　 AB</span>
            <span className="task">
              <span className="swap">
                <span>○　 Review plans</span>
                <span>✓　 Review plans</span>
              </span>
              　 JK
            </span>
          </span>
        </span>
      </span>
      <span className="floatPanel">✓　Synced to both accounts</span>
    </span>
  )
}
function Canvas() {
  return (
    <span className="mini designBoard">
      <span className="layers">
        <b>Layers</b>◇ Card
        <br />
        　Title
        <br />
        　Image
        <br />◇ Button
      </span>
      {['Explore', 'Reserve'].map((title, i) => (
        <span key={title} className="phone">
          <b>{title}</b>
          <i />
          <strong>{i ? '2 guests' : 'Hill trail'}</strong>
          <span>{i ? 'Confirm' : 'See dates'}</span>
        </span>
      ))}
      <span className="palette">
        Aa　16　 <i />
        <i />
        <i />
      </span>
    </span>
  )
}
function Automation() {
  return (
    <span className="mini workflow">
      <svg viewBox="0 0 300 200" preserveAspectRatio="none">
        <path d="M50 100H150V45H251M150 100V155H251M150 100V30" />
      </svg>
      <span>
        Inbox
        <br />
        <b>Refund?</b>
      </span>
      <span>
        Policy
        <br />
        14 days
      </span>
      <span>
        AI triage
        <br />
        <b>Check order</b>
      </span>
      <span>
        Eligible
        <br />
        Draft reply
      </span>
      <span>
        Missing ID
        <br />
        <b>Review</b>
      </span>
    </span>
  )
}
const scenes = [Assembly, Platform, Canvas, Automation]
export default function Preview({
  services,
}: {
  services: typeof serviceLinks
}) {
  const [index, set] = useState<number | null>(null)
  const box = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = box.current
    if (!node || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) =>
      node.toggleAttribute('data-visible', entry.isIntersecting),
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (index !== null && matchMedia('(max-width:540px)').matches)
      document
        .getElementById('expandedDemo')
        ?.scrollIntoView({ block: 'nearest' })
  }, [index])
  return (
    <section
      className="show showcase wrap block"
      aria-label="Explore our capabilities"
      ref={box}
    >
      <div className="scene" aria-hidden="true" />
      <div className="studioGrid">
        {services.map(([id, name], i) => {
          const Visual = scenes[i]
          return (
            <button
              type="button"
              key={id}
              aria-expanded={index === i}
              aria-controls="expandedDemo"
              onClick={() => set(index === i ? null : i)}
            >
              <span aria-hidden="true">
                <Visual />
              </span>
              <span>{name}</span>
            </button>
          )
        })}
      </div>
      <div id="expandedDemo" hidden={index === null}>
        {index !== null && (
          <>
            <Capability index={index} />
            <Link
              className="accent"
              href={'/services/' + services[index][0] + '/'}
            >
              Explore {services[index][1]} →
            </Link>
          </>
        )}
      </div>
    </section>
  )
}
