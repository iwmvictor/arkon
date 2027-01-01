'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo, Start } from './Brand'
import { navigation } from '@/content/navigation'

export default function Header() {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  return <Menu key={path} path={path} />
}

function Menu({ path }: { path: string }) {
  const [open, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    const wide = matchMedia('(min-width: 801px)')
    const close = () => toggle(false)
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    wide.addEventListener('change', close)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      wide.removeEventListener('change', close)
    }
  }, [open])
  return (
    <header
      ref={header}
      className="wrap frame"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          toggle(false)
          trigger.current?.focus()
        }
      }}
    >
      <Logo />
      <button
        className="menu"
        ref={trigger}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => toggle(!open)}
      >
        {open ? 'Close' : 'Menu'}
        <span aria-hidden="true" />
      </button>
      <nav
        data-lenis-prevent=""
        id="nav"
        aria-label="Main"
        className={open ? 'open' : ''}
      >
        {navigation.map(([url, label]) => (
          <Link
            key={url}
            href={url + '/'}
            onClick={() => toggle(false)}
            aria-current={
              path === url
                ? 'page'
                : path.startsWith(url + '/')
                  ? 'location'
                  : undefined
            }
          >
            {label}
          </Link>
        ))}
      </nav>
      <Start />
    </header>
  )
}
