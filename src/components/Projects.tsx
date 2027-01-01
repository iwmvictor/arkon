import Link from 'next/link'
import type { Project } from '@/content/projects'

export function Artwork({ project: p }: { project: Project }) {
  return (
    <div className={'art ' + p.slug} aria-hidden="true">
      {p.slug === 'ridge' ? (
        <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              fill="none"
              stroke="#d6e4c4"
              strokeOpacity=".5"
              d={
                'M-60 ' +
                (65 + i * 11) +
                ' Q50 ' +
                (-100 + i * 16) +
                ' 210 ' +
                (100 + i * 5) +
                ' T590 ' +
                (-50 + i * 16)
              }
            />
          ))}
          <path
            d="M32 290 Q100 190 220 214 T426 66"
            stroke="#f5ff79"
            strokeWidth="3"
            fill="none"
          />
          <circle cx="426" cy="66" r="8" fill="#f5ff79" />
        </svg>
      ) : null}
      {p.slug === 'folio' ? (
        <div className="sheets">
          <div>
            Folio / 03 <hr />
            Invoice summary <strong>$ 2,480.00</strong>
            <hr />
            Studio account · Due 24 May
          </div>
        </div>
      ) : null}
      {p.slug === 'relay' ? (
        <div className="waves">
          {Array.from({ length: 33 }, (_, i) => (
            <i
              key={i}
              style={{
                height:
                  Math.round(
                    16 +
                      60 * Math.abs(Math.sin(i * 0.32)) * Math.sin(i * 0.096),
                  ) + '%',
              }}
            />
          ))}
        </div>
      ) : null}
      <b>{p.name}</b>
    </div>
  )
}
export function ProjectCard({
  project: p,
  heading: Heading = 'h3',
}: {
  project: Project
  heading?: 'h2' | 'h3'
}) {
  return (
    <Link className="projectCard" href={'/work/' + p.slug + '/'}>
      <Artwork project={p} />
      <div>
        <small>Concept study · {p.category}</small>
        <Heading>
          {p.name} <span>↗</span>
        </Heading>
        <p>{p.summary}</p>
      </div>
    </Link>
  )
}
