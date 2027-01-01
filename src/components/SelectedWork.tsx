'use client'
import Link from 'next/link'
import { useRotation } from './useRotation'
import { projects } from '@/content/projects'
import { Artwork, ProjectCard } from './Projects'
export default function SelectedWork() {
  const { index, set, control, hold } = useRotation(
    projects.length,
    'case studies',
  )
  return (
    <section className="wrap block pair">
      <div className="projectIndex">
        <h2>
          Selected product
          <br />
          concepts
        </h2>
        <Link className="accent" href="/work/">
          All case studies →
        </Link>
        <div className="choices">
          {projects.map((p, i) => (
            <div className="previewRow" key={p.slug}>
              <button
                data-project={p.slug}
                aria-pressed={i === index}
                onClick={() => set(i)}
              >
                {p.name}
                <span>{p.summary}</span>
              </button>
              <div className="peek" aria-hidden="true">
                <Artwork project={p} />
              </div>
            </div>
          ))}
        </div>
        {control}
      </div>
      <div onFocus={() => hold(true)} onBlur={() => hold(false)}>
        <ProjectCard key={index} project={projects[index]} />
      </div>
    </section>
  )
}
