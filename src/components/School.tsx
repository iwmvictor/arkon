import Image from 'next/image'
import Link from 'next/link'
import { articles } from '@/content/articles'
const areas = [
  [
    'Product thinking',
    'Choose a first release and decide what would count as evidence.',
    'List each step of a booking and mark which ones a person could handle manually.',
  ],
  [
    'Design for builders',
    'Turn a rough journey into an interface people can test.',
    'Sketch three states of a form. Include an interrupted connection and a safe return.',
  ],
  [
    'Software engineering',
    'Connect decisions in the interface to rules in the backend.',
    'Draw a workspace invitation from issue to acceptance. What changes if the role is revoked?',
  ],
  [
    'AI product engineering',
    'Evaluate a workflow and decide where a person should intervene.',
    'Write three support questions. Remove one key detail from each and draft a useful follow-up.',
  ],
]
export default function School({ full = false }: { full?: boolean }) {
  return (
    <section className="wrap block school">
      <div className="pair">
        <Image
          src="/school.svg"
          width={483}
          height={259}
          alt="A laptop, connected devices and a model of a studio"
        />
        <div>
          <h2>
            Practise on a problem
            <br />
            you can solve today.
          </h2>
          <p>
            Arkon School is a space to practise product decisions. Take one
            problem from a first sketch to a working system, one exercise at a
            time.
          </p>
          <p>
            <Link href="/insights/tech-school-rwanda/">
              Choosing a tech school in Rwanda? Try a project first. →
            </Link>
          </p>
          {!full && (
            <Link className="accent" href="/process/">
              Explore Arkon School →
            </Link>
          )}
        </div>
      </div>
      <div className={full ? 'gallery' : 'quarters'}>
        {areas.map(([title, line, exercise], i) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{line}</p>
            {full && (
              <>
                <small className="eyebrow">Exercise 0{i + 1}</small>
                <p>{exercise}</p>
                <Link href={'/insights/' + articles[i].slug + '/'}>
                  {articles[i].title} →
                </Link>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
