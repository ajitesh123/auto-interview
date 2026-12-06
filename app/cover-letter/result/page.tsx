import { Metadata } from 'next'
import DomainLayout from '@/components/domain/DomainLayout'
import RelatedTools from '@/components/RelatedTools'
import CoverLetterResultClient from '@/features/cover-letter/CoverLetterResultClient'

export const metadata: Metadata = {
  title: 'Cover Letter Result | Auto Interview AI',
  description:
    'Review, copy, and download your AI-generated cover letter from a dedicated completion page with its own URL.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://www.autointerviewai.com/cover-letter/result',
  },
}

export default function CoverLetterResultPage() {
  return (
    <DomainLayout currentPath="/cover-letter/result">
      <CoverLetterResultClient />
      <RelatedTools currentPage="/cover-letter/result" />
    </DomainLayout>
  )
}
