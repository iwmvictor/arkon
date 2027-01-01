import { notFound } from 'next/navigation'
import { services } from '@/content/site'
import { metadataFor } from '@/lib/seo'
import Page from '@/components/Page'
import Detail from '@/components/Detail'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return services.map(([slug]) => ({ slug }))
}
function resolveService(slug: string) {
  return services.find(([id]) => id === slug) ?? notFound()
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  resolveService(slug)
  return metadataFor('/services/' + slug)
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = resolveService(slug)
  return (
    <Page path={'/services/' + slug} service={service}>
      <Detail service={service} />
    </Page>
  )
}
