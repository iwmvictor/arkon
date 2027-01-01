'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export default function SmoothScroll() {
  const pathname = usePathname()
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = matchMedia('(min-width: 901px) and (pointer: fine)')
    let dispose = () => {}
    function mount() {
      dispose()
      if (reduced.matches) return
      const main = document.querySelector('main')
      if (!main) return
      const sections = Array.from(
        main.querySelectorAll<HTMLElement>('.block:not(.stack) > *, .screen'),
      ).filter((el) => el.getBoundingClientRect().top >= innerHeight * 0.8)
      if (!desktop.matches) {
        if (!('IntersectionObserver' in window)) return
        const observer = new IntersectionObserver(
          (entries) => {
            for (const { target, isIntersecting } of entries) {
              if (!isIntersecting) continue
              observer.unobserve(target)
              target.classList.add('entered')
            }
          },
          { rootMargin: '0px 0px -10% 0px' },
        )
        sections.forEach((el) => observer.observe(el))
        dispose = () => {
          observer.disconnect()
          sections.forEach((el) => el.classList.remove('entered'))
        }
        return
      }

      // Cancel a pending import as well as active animations on route changes.
      let active = true
      dispose = () => {
        active = false
      }
      import('@/lib/motion')
        .then(({ startMotion }) => {
          if (active && main.isConnected) dispose = startMotion(main, sections)
        })
        .catch(() => {
          /* Native scrolling and visible server HTML remain usable. */
        })
    }
    mount()
    reduced.addEventListener('change', mount)
    desktop.addEventListener('change', mount)
    return () => {
      reduced.removeEventListener('change', mount)
      desktop.removeEventListener('change', mount)
      dispose()
    }
  }, [pathname])
  return null
}
