import type { Metadata } from 'next'
import { CallingHubPage, HUB_TITLE, HUB_DESCRIPTION } from '@/components/markets/CallingMarket'

const url = 'https://www.autointerviewai.com/ai-calling'
const image = 'https://www.autointerviewai.com/static/images/og-interview-ready.png'

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: url },
  openGraph: {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    url,
    siteName: 'Auto Interview AI',
    type: 'article',
    images: [{ url: image, width: 1200, height: 630, alt: HUB_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    images: [image],
  },
}

export default function Page() {
  return <CallingHubPage />
}
