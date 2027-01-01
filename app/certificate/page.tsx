import type { Metadata } from 'next'
import DomainLayout from '@/components/domain/DomainLayout'
import CertificateTool from '@/components/CertificateTool'

const PAGE_URL = 'https://www.autointerviewai.com/certificate'
const TITLE = 'Free Certificate Generator: Download a Certificate (2026)'
const DESC =
  'Type your name and download a free Certificate of Recognition from Tough Tongue AI as a PDF or PNG. Live preview, no sign-up, ready to share in seconds.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ['/static/images/og-interview-ready.png'],
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: 'Auto Interview AI',
    type: 'website',
  },
  twitter: { card: 'summary', title: TITLE, description: DESC },
}

export default function CertificatePage() {
  return (
    <DomainLayout currentPath="/certificate">
      <CertificateTool />
    </DomainLayout>
  )
}
