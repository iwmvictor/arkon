'use client'
import { useRef, useState } from 'react'
import { projects } from '@/content/projects'
import { Artwork } from './Projects'
export default function MediaViewer({ slug }: { slug: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef(0)
  const initial = projects.findIndex((p) => p.slug === slug)
  const [index, set] = useState(initial)
  function move(by: number) {
    set((i) => (i + by + projects.length) % projects.length)
  }
  return (
    <>
      <div className="artFrame">
        <Artwork project={projects[initial]} />
        <button
          className="enlarge"
          aria-label={'Enlarge ' + projects[initial].name + ' artwork'}
          onClick={() => {
            set(initial)
            dialog.current?.showModal()
          }}
        >
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <dialog
        data-lenis-prevent=""
        ref={dialog}
        aria-label="Concept artwork"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - start.current
          if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1)
        }}
      >
        <div className="viewerBar">
          <span aria-live="polite">
            {projects[index].name} · {index + 1} / {projects.length}
          </span>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <Artwork project={projects[index]} />
        <div className="viewerBar">
          <button onClick={() => move(-1)}>← Previous</button>
          <button onClick={() => move(1)}>Next →</button>
        </div>
      </dialog>
    </>
  )
}
