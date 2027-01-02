'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Script from 'next/script'
const key = 'arkon.analytics.v1'
type Choice = 'yes' | 'no'
export default function AnalyticsChoice({
  id,
  ahrefs,
}: {
  id?: string
  ahrefs?: string
}) {
  const [choice, set] = useState<Choice>()
  const [open, show] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const started = useRef(false)
  function apply(value: string | null) {
    if (value === 'yes' || value === 'no') set(value)
    show(value !== 'yes' && value !== 'no')
    if (value !== 'yes' && started.current) location.reload()
  }
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        apply(localStorage.getItem(key))
      } catch {
        show(true)
      }
    })
    function sync(e: StorageEvent) {
      if (e.key === key || e.key === null) apply(e.newValue)
    }
    window.addEventListener('storage', sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('storage', sync)
    }
  }, [])
  function save(value: Choice) {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* Current document only when storage is disabled. */
    }
    if (
      button.current &&
      button.current.getBoundingClientRect().top < innerHeight
    )
      button.current?.focus({ preventScroll: true })
    apply(value)
  }
  useEffect(() => {
    if (choice === 'yes') started.current = true
  }, [choice])
  if (!id && !ahrefs) return null
  return (
    <>
      <button
        type="button"
        ref={button}
        aria-expanded={open}
        onClick={() => {
          show(true)
          requestAnimationFrame(() => panel.current?.focus())
        }}
      >
        Cookie preferences
      </button>
      {open &&
        createPortal(
          <section
            ref={panel}
            tabIndex={-1}
            aria-label="Cookie preferences"
            className="consent"
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                show(false)
                button.current?.focus({ preventScroll: true })
              }
            }}
          >
            <strong>Help improve this site?</strong>
            <p>
              Essential storage remembers your choice. With permission, we load
              {[ahrefs && 'Ahrefs', id && 'Google Tag Manager']
                .filter(Boolean)
                .join(' and ')}{' '}
              to measure how people use this site. Change your choice in the
              footer.
            </p>
            <div>
              <button onClick={() => save('yes')}>Accept analytics</button>
              <button onClick={() => save('no')}>Decline analytics</button>
            </div>
          </section>,
          document.body,
        )}
      {choice === 'yes' && (
        <>
          {id && (
            <Script id="arkon-gtm">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtm.js?id=${id}';document.head.appendChild(tag)`}</Script>
          )}
          {ahrefs && (
            <Script
              src="https://analytics.ahrefs.com/analytics.js"
              data-key={ahrefs}
            />
          )}
        </>
      )}
    </>
  )
}
