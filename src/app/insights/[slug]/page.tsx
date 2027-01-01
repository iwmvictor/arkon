import Page from '@/components/Page'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { metadataFor } from '@/lib/seo'
import { articles } from '@/content/articles'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}
async function articleFor({ params }: Props) {
  const { slug } = await params
  return articles.find((a) => a.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  return metadataFor('/insights/' + (await articleFor(props)).slug)
}
export default async function ArticlePage(props: Props) {
  const a = await articleFor(props)
  return (
    <Page path={'/insights/' + a.slug}>
      <article className="wrap block reading">
        <div>
          <small>{a.category} / Field notes</small>
          {a.sections.map(([title, body]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          <Link href="/process/">Practise with Arkon School →</Link>
        </div>
      </article>
      <section className="wrap block">
        <h2>Read next</h2>
        {articles
          .filter((other) => other !== a)
          .map((other) => (
            <Link
              key={other.slug}
              className="row"
              href={'/insights/' + other.slug + '/'}
            >
              {other.title} ↗
            </Link>
          ))}
      </section>
    </Page>
  )
}
