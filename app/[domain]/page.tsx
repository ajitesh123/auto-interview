import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import Breadcrumbs from '@/components/domain/Breadcrumbs'
import FAQSection from '@/components/domain/FAQSection'
import {
  getDomainBySlug,
  getAllDomainSlugs,
  generateBreadcrumbs,
  countDomainResources,
} from '@/lib/domainUtils'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  params: Promise<{ domain: string }>
}

export async function generateStaticParams() {
  return getAllDomainSlugs().map((slug) => ({ domain: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain: domainSlug } = await params
  const domain = getDomainBySlug(domainSlug)
  if (!domain) return {}

  const title = `${domain.name} Interview Prep Kit & Resources (Free)`
  const description = domain.aeoSummary

  return {
    title,
    description,
    openGraph: {
      images: ['/static/images/og-interview-ready.png'],
      title,
      description,
      url: `${siteMetadata.siteUrl}/${domain.slug}`,
      type: 'website',
    },
    alternates: {
      canonical: `${siteMetadata.siteUrl}/${domain.slug}`,
    },
  }
}

export default async function DomainPage({ params }: Props) {
  const { domain: domainSlug } = await params
  const domain = getDomainBySlug(domainSlug)
  if (!domain) notFound()

  const breadcrumbs = generateBreadcrumbs(domainSlug)
  const resourceCount = countDomainResources(domain)

  return (
    <DomainLayout currentPath={`/${domainSlug}`}>
      <div className="min-h-screen bg-bg px-4 pb-8 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs items={breadcrumbs} />

          {/* Hero */}
          <header className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sun-soft text-4xl"
                aria-hidden="true"
              >
                {domain.icon}
              </span>
              {domain.isPlaceholder && (
                <span className="rounded-full bg-sun-soft px-3 py-1 text-caption font-semibold text-sun-ink">
                  Coming Soon
                </span>
              )}
            </div>

            <h1 className="mb-4 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              {domain.name} Prep Kit
            </h1>

            {/* AEO direct-answer summary */}
            <p className="mb-3 max-w-3xl text-body-lg text-fg">{domain.aeoSummary}</p>
            <p className="max-w-3xl text-body text-fg-2">{domain.description}</p>

            {!domain.isPlaceholder && (
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-surface px-4 py-1.5 text-small font-semibold text-fg-2 ring-1 ring-border">
                  {domain.subDomains.length} specializations
                </span>
                <span className="rounded-full bg-surface px-4 py-1.5 text-small font-semibold text-fg-2 ring-1 ring-border">
                  {resourceCount} resources
                </span>
              </div>
            )}
          </header>

          {/* Sub-domain Grid */}
          <section aria-labelledby="specializations-t">
            <h2
              id="specializations-t"
              className="mb-6 text-h2 font-bold tracking-[-0.02em] text-fg"
            >
              Specializations
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {domain.subDomains.map((sd) => (
                <Link
                  key={sd.slug}
                  href={`/${domain.slug}/${sd.slug}`}
                  className="group block rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <div className="flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-border transition group-hover:-translate-y-0.5 group-hover:shadow-lift sm:p-6">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun-soft text-2xl"
                        aria-hidden="true"
                      >
                        {sd.icon}
                      </div>
                      <span className="rounded-full bg-leaf-soft px-3 py-1 text-caption font-semibold text-leaf-ink">
                        {sd.resources.length} resources
                      </span>
                    </div>
                    <h3 className="mb-2 text-h3 font-bold tracking-[-0.01em] text-fg group-hover:underline">
                      {sd.name}
                    </h3>
                    <p className="mb-5 line-clamp-3 flex-1 text-small text-fg-2">
                      {sd.description}
                    </p>
                    <div className="mt-auto flex items-center text-small font-semibold text-signal">
                      Explore Specialization
                      <svg
                        className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5"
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
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <FAQSection faqs={domain.faqs} />
        </div>
      </div>
    </DomainLayout>
  )
}
