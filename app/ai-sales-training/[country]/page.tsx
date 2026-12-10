import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SalesTrainingMarketPage, salesDescription } from '@/components/markets/SalesTrainingMarket'
import { SALES_MARKETS, SALES_MARKET_BY_SLUG, salesMarketPath } from '@/data/markets/salesTraining'

const SITE = 'https://www.autointerviewai.com'
const image = `${SITE}/static/images/og-interview-ready.png`

export const dynamicParams = false

export function generateStaticParams() {
  return SALES_MARKETS.map((m) => ({ country: m.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>
}): Promise<Metadata> {
  const { country } = await params
  const m = SALES_MARKET_BY_SLUG[country]
  if (!m) return {}
  const url = `${SITE}${salesMarketPath(m.slug)}`
  const description = salesDescription(m)
  return {
    title: m.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: m.title,
      description,
      url,
      siteName: 'Auto Interview AI',
      type: 'article',
      images: [{ url: image, width: 1200, height: 630, alt: m.title }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description, images: [image] },
  }
}

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const m = SALES_MARKET_BY_SLUG[country]
  if (!m) notFound()
  return <SalesTrainingMarketPage m={m} />
}
