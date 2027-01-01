import type { Metadata } from 'next'
import { CallingHubPage } from '@/components/markets/CallingMarket'
import { MARKETS } from '@/data/markets/aiCalling'

const TITLE = `AI Calling Rules in ${MARKETS.length} Countries: Consent and Languages`
const DESCRIPTION = `Compare AI calling rules in ${MARKETS.length} countries: who must consent, do-not-call registers and the languages a voice agent can speak, with each source linked.`

const url = 'https://www.autointerviewai.com/ai-calling'
const image = 'https://www.autointerviewai.com/static/images/og-interview-ready.png'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: url },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url,
    siteName: 'Auto Interview AI',
    type: 'article',
    images: [{ url: image, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [image],
  },
}

export default function Page() {
  return <CallingHubPage />
}
