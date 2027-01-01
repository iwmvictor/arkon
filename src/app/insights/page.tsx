import { metadataFor } from '@/lib/seo'
import Page from '@/components/Page'
import ArticleList from '@/components/ArticleList'
export const metadata = metadataFor('/insights')
export default function Insights() {
  return (
    <Page path="/insights">
      <ArticleList />
    </Page>
  )
}
