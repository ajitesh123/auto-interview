import type { Metadata } from 'next'
import { NOINDEX_CALLING_COUNTRIES } from '@/data/noindex'
import { notFound } from 'next/navigation'
import {
  CallingMarketPage,
  marketTitle,
  marketDescription,
} from '@/components/markets/CallingMarket'
import { MARKETS, MARKET_BY_SLUG, marketPath } from '@/data/markets/aiCalling'

const SITE = 'https://www.autointerviewai.com'
const image = `${SITE}/static/images/og-interview-ready.png`

export const dynamicParams = false

export function generateStaticParams() {
  return MARKETS.map((m) => ({ country: m.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>
}): Promise<Metadata> {
  const { country } = await params
  const m = MARKET_BY_SLUG[country]
  if (!m) return {}
  const url = `${SITE}${marketPath(m.slug)}`
  const title = marketTitle(m)
  const description = marketDescription(m)
  return {
    title,
    description,
    alternates: { canonical: url, types: { 'text/markdown': `${url}/llm.txt` } },
    // Hidden from Google only; other engines may index them (Rahul, 28 Dec).
    ...(NOINDEX_CALLING_COUNTRIES
      ? { robots: { index: true, follow: true, googleBot: { index: false, follow: true } } }
      : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: 'Auto Interview AI',
      type: 'article',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const m = MARKET_BY_SLUG[country]
  if (!m) notFound()
  return <CallingMarketPage m={m} />
}
