'use client'

import { useEffect, useRef } from 'react'

export default function ReadingProgress() {
  const progress = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = progress.current
    const reading = bar?.closest('main')?.querySelector('article')
    if (!bar || !reading) return
    let last = -1
    function update() {
      if (!bar || !reading) return
      const end =
        reading.getBoundingClientRect().bottom +
        window.scrollY -
        window.innerHeight
      const value =
        end <= 0
          ? 100
          : Math.min(100, Math.max(0, Math.round((100 * window.scrollY) / end)))
      if (last === value) return
      last = value
      bar.style.setProperty('--read', String(value / 100))
      bar.setAttribute('aria-valuenow', String(value))
    }
    const observer = new ResizeObserver(update)
    observer.observe(reading)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <div
      className="readingProgress"
      ref={progress}
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    />
  )
}
