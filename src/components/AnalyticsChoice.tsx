'use client'
import { useState } from 'react'
import Script from 'next/script'

export default function AnalyticsChoice({ id }: { id: string }) {
  const [enabled, setEnabled] = useState(false)
  const [failed, setFailed] = useState(false)
  if (failed) return <span role="status">Analytics unavailable</span>
  if (!enabled)
    return (
      <button
        type="button"
        onClick={() => {
          const w = window as Window & { dataLayer?: unknown[] }
          w.dataLayer ??= []
          w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
          setEnabled(true)
        }}
      >
        Allow Google Tag Manager until reload
      </button>
    )
  return (
    <>
      <Script
        src={
          'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id)
        }
        onError={() => setFailed(true)}
      />
      <button type="button" onClick={() => window.location.reload()}>
        Stop analytics and reload
      </button>
    </>
  )
}
