'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const path = usePathname()
  const cursor = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = cursor.current
    if (!element) return
    const enabled = matchMedia(
      '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)',
    )
    let dispose = () => {}
    function mount() {
      dispose()
      if (!element || !enabled.matches) return
      let active = true
      dispose = () => {
        active = false
      }
      import('@/lib/pointer')
        .then(({ bindPointer }) => {
          if (active) dispose = bindPointer(element)
        })
        .catch(() => {})
    }
    mount()
    enabled.addEventListener('change', mount)
    return () => {
      enabled.removeEventListener('change', mount)
      dispose()
    }
  }, [path])
  return (
    <div aria-hidden="true" className="customCursor" ref={cursor}>
      <i />
      <span />
    </div>
  )
}
