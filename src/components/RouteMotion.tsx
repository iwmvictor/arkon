'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef } from 'react'

// Keep history, hash scrolling and focus under the App Router's control.
export default function RouteMotion() {
  const path = usePathname()
  const previous = useRef(path)
  useLayoutEffect(() => {
    const changed = previous.current !== path
    previous.current = path
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    if (
      !changed ||
      reduce.matches ||
      typeof document.startViewTransition === 'function' ||
      location.hash
    )
      return
    let cancelled = false
    let revert = () => {}
    const stop = () => {
      cancelled = true
      revert()
    }
    reduce.addEventListener('change', stop)
    const start = performance.now()
    import('gsap')
      .then(({ gsap }) => {
        if (cancelled || performance.now() - start > 100) return
        const ctx = gsap.context(() => {
          gsap.from('main h1, main .intro p, main .hero p', {
            y: 10,
            opacity: 0.5,
            duration: 0.32,
            delay: 0,
            stagger: 0.045,
            ease: 'power3.out',
          })
        })
        revert = () => ctx.revert()
      })
      .catch(() => {})
    return () => {
      stop()
      reduce.removeEventListener('change', stop)
    }
  }, [path])
  return null
}
