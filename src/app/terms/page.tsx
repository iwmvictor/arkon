import LegalNotice, { reviewMetadata } from '@/components/LegalNotice'
const title = 'Terms of use'
export const metadata = reviewMetadata('/terms', title)
export default function Terms() {
  return <LegalNotice title={title} />
}
