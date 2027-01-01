import Page from '@/components/Page'
import { metadataFor } from '@/lib/seo'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/Projects'
export const metadata = metadataFor('/work')
export default function Work() {
  return (
    <Page path="/work">
      <section className="wrap block gallery stack">
        {projects.map((p) => (
          <ProjectCard heading="h2" key={p.slug} project={p} />
        ))}
      </section>
    </Page>
  )
}
