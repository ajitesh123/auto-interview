import { Metadata } from 'next'
import { CV_FAQ } from '@/components/CVTemplatesPage'
import CvTemplatesIndex from '@/components/roleKits/CvTemplatesIndex'
import DomainLayout from '@/components/domain/DomainLayout'
import { CV_WORD_FILES } from '@/components/roleKits/cvWordFiles'

const URL = 'https://www.autointerviewai.com/cv-templates'
const TITLE = 'Resume Format in Word: Free Templates by Role (2027)'
// The count comes from the data, so the description never disagrees with the page.
const DESC = `Free resume format in Word (.docx): one-page CV templates for ${CV_WORD_FILES.length} roles, freshers included. See the section order, font and margins. No sign-up.`
const IMG = 'https://www.autointerviewai.com/static/images/og-interview-ready.png'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords:
    'resume format, resume format in word, cv format, cv template word, resume templates free download, resume format for freshers, ATS friendly resume template',
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    siteName: 'Auto Interview AI',
    images: [{ url: IMG, width: 1200, height: 630, alt: 'Free resume format in Word' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
    images: [IMG],
    creator: '@ajiteshleo',
  },
}

export default function Page() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free resume (CV) templates in Word',
    url: URL,
    numberOfItems: CV_WORD_FILES.length + 1,
    itemListElement: [
      ...CV_WORD_FILES.map((f, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'DigitalDocument',
          name: `${f.name} resume (CV) template (Word)`,
          fileFormat: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          isAccessibleForFree: true,
          url: `https://www.autointerviewai.com${f.docx}`,
          author: { '@type': 'Organization', name: 'Auto Interview AI' },
        },
      })),
      {
        '@type': 'ListItem',
        position: CV_WORD_FILES.length + 1,
        item: {
          '@type': 'DigitalDocument',
          name: 'Harvard College bullet point resume template (Word)',
          fileFormat: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          isAccessibleForFree: true,
          author: {
            '@type': 'Organization',
            name: 'Harvard FAS Mignone Center for Career Success',
          },
          url: 'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
        },
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CV_FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <DomainLayout currentPath="/cv-templates">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CvTemplatesIndex />
    </DomainLayout>
  )
}
