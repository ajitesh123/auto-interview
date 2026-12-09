import type { Metadata } from 'next'
import CasesPage from '@/components/roleCases/CasesPage'
import { ROLE_HUBS } from '@/data/roleHubs'
import { ROLE_CASES, casesPath } from '@/data/roleCases'

const hub = ROLE_HUBS['aipm']
const data = ROLE_CASES['aipm']
const url = `https://www.autointerviewai.com${casesPath(hub.slug)}`
const image = `https://www.autointerviewai.com${hub.visuals?.og ?? '/static/images/og-interview-ready.png'}`

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: { canonical: url },
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
    url,
    siteName: 'Auto Interview AI',
    type: 'article',
    images: [{ url: image, width: 1200, height: 630, alt: data.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: data.metaTitle,
    description: data.metaDescription,
    images: [image],
  },
}

export default function Page() {
  return <CasesPage hub={hub} data={data} />
}
