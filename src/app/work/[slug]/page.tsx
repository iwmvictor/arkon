import MediaViewer from '@/components/MediaViewer'
import Page from '@/components/Page'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { metadataFor } from '@/lib/seo'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/Projects'
import { Start } from '@/components/Brand'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
async function projectFor({ params }: Props) {
  const { slug } = await params
  return projects.find((p) => p.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  return metadataFor('/work/' + (await projectFor(props)).slug)
}
export default async function Case(props: Props) {
  const p = await projectFor(props)
  return (
    <Page path={'/work/' + p.slug}>
      <article className="wrap block study">
        <small>Fictional project · {p.category} · No client affiliation</small>
        <MediaViewer slug={p.slug} />
        {[
          ['Context', p.context],
          ['The problem', p.problem],
          ['Objective', p.objective],
          ['Strategy', p.strategy],
          ['Design', p.design],
          ['Engineering', p.engineering],
          ['Solution', p.solution],
          ['Prototype outcome', p.outcome],
        ].map(([title, copy]) => (
          <section className="split row" key={title}>
            <h2>{title}</h2>
            <p>{copy}</p>
          </section>
        ))}
        <div className="actions">
          <Start service={p.service} />
          <Link href={'/services/' + p.service + '/'}>Related service →</Link>
        </div>
      </article>
      <section className="wrap block">
        <h2>Related concepts</h2>
        <div className="gallery">
          {projects
            .filter((other) => other !== p)
            .map((other) => (
              <ProjectCard project={other} key={other.slug} />
            ))}
        </div>
      </section>
    </Page>
  )
}
