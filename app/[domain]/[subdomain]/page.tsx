import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import Breadcrumbs from '@/components/domain/Breadcrumbs'
import ContentHubTabs from '@/components/domain/ContentHubTabs'
import FAQSection from '@/components/domain/FAQSection'
import {
  getAllDomains,
  getSubDomainBySlug,
  getAllSubDomainSlugs,
  generateBreadcrumbs,
  getSiblingSubDomains,
} from '@/lib/domainUtils'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  params: Promise<{ domain: string; subdomain: string }>
}

export async function generateStaticParams() {
  return getAllSubDomainSlugs()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain: domainSlug, subdomain: subDomainSlug } = await params
  const result = getSubDomainBySlug(domainSlug, subDomainSlug)
  if (!result) return {}

  const { domain, subDomain } = result
  // Two sections can share a name (CA and B.Com both have "Taxation"): name the section then, so
  // no two pages carry the same title.
  const shared = getAllDomains().some(
    (d) => d.slug !== domain.slug && d.subDomains.some((sd) => sd.name === subDomain.name)
  )
  const title = shared
    ? `${subDomain.name} (${domain.name}) Interview Questions & Prep Kit`
    : `${subDomain.name} Interview Questions & Prep Kit`
  const description = subDomain.aeoSummary

  return {
    title,
    description,
    openGraph: {
      images: ['/static/images/og-interview-ready.png'],
      title,
      description,
      url: `${siteMetadata.siteUrl}/${domain.slug}/${subDomain.slug}`,
      type: 'website',
    },
    alternates: {
      canonical: `${siteMetadata.siteUrl}/${domain.slug}/${subDomain.slug}`,
    },
  }
}

export default async function SubDomainPage({ params }: Props) {
  const { domain: domainSlug, subdomain: subDomainSlug } = await params
  const result = getSubDomainBySlug(domainSlug, subDomainSlug)
  if (!result) notFound()

  const { domain, subDomain } = result
  const breadcrumbs = generateBreadcrumbs(domainSlug, subDomainSlug)
  const siblings = getSiblingSubDomains(domainSlug, subDomainSlug)

  return (
    <DomainLayout currentPath={`/${domainSlug}/${subDomainSlug}`}>
      <div className="min-h-screen bg-bg px-4 pb-8 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs items={breadcrumbs} />

          {/* Header */}
          <header className="mb-10">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sun-soft text-3xl"
                aria-hidden="true"
              >
                {subDomain.icon}
              </span>
              <span className="rounded-full bg-surface px-3 py-1 text-caption font-semibold text-fg-2 ring-1 ring-border">
                {domain.name}
              </span>
            </div>

            <h1 className="mb-4 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              {subDomain.name} Interview Prep
            </h1>

            {/* AEO summary */}
            <p className="mb-3 max-w-3xl text-body-lg text-fg">{subDomain.aeoSummary}</p>
            <p className="max-w-3xl text-body text-fg-2">{subDomain.description}</p>
          </header>

          {/* 3-Tab Content Hub */}
          <ContentHubTabs subDomain={subDomain} domainSlug={domainSlug} />

          {/* FAQ */}
          <FAQSection faqs={subDomain.faqs} />

          {/* Sibling Sub-domains (internal linking) */}
          {siblings.length > 0 && (
            <section className="border-t border-border py-10" aria-labelledby="siblings-t">
              <h2 id="siblings-t" className="mb-5 text-h3 font-bold tracking-[-0.01em] text-fg">
                Other {domain.name} Specializations
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((sd) => (
                  <Link
                    key={sd.slug}
                    href={`/${domain.slug}/${sd.slug}`}
                    className="group flex min-h-11 items-center gap-4 rounded-3xl bg-surface p-4 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <div
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-sun-soft text-2xl"
                      aria-hidden="true"
                    >
                      {sd.icon}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-small font-bold text-fg group-hover:underline">
                        {sd.name}
                      </span>
                      <span className="block text-caption text-fg-3">
                        {sd.resources.length} resources
                      </span>
                    </div>
                    <svg
                      className="ml-auto h-4 w-4 flex-shrink-0 text-fg-3 transition-transform group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </DomainLayout>
  )
}
