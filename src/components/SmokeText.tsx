'use client'
import { useRef } from 'react'
import type { CSSProperties } from 'react'
export default function SmokeText() {
  const ref = useRef<HTMLButtonElement>(null)
  function play() {
    const node = ref.current
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    node.classList.add('playing')
  }
  return (
    <button
      className="smoke"
      ref={ref}
      aria-label="Animate Arkon wordmark"
      onMouseEnter={play}
      onClick={play}
      onAnimationEnd={(e) => {
        if (e.target === ref.current?.lastElementChild)
          ref.current.classList.remove('playing')
      }}
    >
      {Array.from('arkon').map((letter, i) => (
        <span aria-hidden="true" key={i} style={{ '--i': i } as CSSProperties}>
          {letter}
        </span>
      ))}
    </button>
  )
}
