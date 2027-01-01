import LegalNotice, { reviewMetadata } from '@/components/LegalNotice'
const title = 'Privacy policy'
export const metadata = reviewMetadata('/privacy', title)
export default function Privacy() {
  return <LegalNotice title={title} />
}
