'use client'
import { useEffect, useRef } from 'react'
const format = (n: number) => String(n).padStart(2, '0')
export default function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = ref.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    if (
      !node ||
      value <= 0 ||
      reduce.matches ||
      !('IntersectionObserver' in window)
    )
      return
    const timers: number[] = []
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const steps = Math.min(10, value)
        for (let i = 0; i <= steps; i++) {
          timers.push(
            window.setTimeout(() => {
              node.textContent = format(Math.round((value * i) / steps))
            }, i * 100),
          )
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    const stop = () => {
      observer.disconnect()
      timers.forEach(clearTimeout)
      node.textContent = format(value)
    }
    reduce.addEventListener('change', stop)
    return () => {
      stop()
      reduce.removeEventListener('change', stop)
    }
  }, [value])
  return (
    <strong className="count">
      <span className="srOnly">{format(value)}</span>
      <span aria-hidden="true" ref={ref}>
        {format(value)}
      </span>
    </strong>
  )
}
