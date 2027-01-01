'use client'
import { useEffect, useState } from 'react'

export function useRotation(count: number, label: string) {
  const [index, select] = useState(0)
  const [paused, pause] = useState(false)
  const [ready, enable] = useState(false)
  const [hidden, hide] = useState(false)
  const [focused, hold] = useState(false)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => enable(!media.matches)
    const visibility = () => hide(document.hidden)
    update()
    visibility()
    media.addEventListener('change', update)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      media.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  const running = ready && !paused && !hidden && !focused
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => select((index + 1) % count), 10000)
    return () => clearTimeout(timer)
  }, [count, index, running])
  const control = (
    <button
      type="button"
      className="rotation"
      onClick={() => pause(!paused)}
      aria-label={(paused ? 'Play ' : 'Pause ') + label}
    >
      <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
      {paused ? 'Play' : 'Pause'}
    </button>
  )
  return { index, set: select, control, running, hold }
}
