import { metadataFor } from '@/lib/seo'
import Page from '@/components/Page'
import Contact from '@/components/Contact'
import { serviceLinks } from '@/content/site'
export const metadata = metadataFor('/contact')
export default function Route() {
  return (
    <Page path="/contact">
      <Contact services={serviceLinks} />
    </Page>
  )
}
