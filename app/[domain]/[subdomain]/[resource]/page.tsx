import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import Breadcrumbs from '@/components/domain/Breadcrumbs'
import { getResourceBySlug, getAllResourceSlugs, generateBreadcrumbs } from '@/lib/domainUtils'
import siteMetadata from '@/data/siteMetadata'
import { resourceFileExists } from '@/lib/resourceFiles'

interface Props {
  params: Promise<{ domain: string; subdomain: string; resource: string }>
}

export async function generateStaticParams() {
  return getAllResourceSlugs()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain: dSlug, subdomain: sdSlug, resource: rSlug } = await params
  const result = getResourceBySlug(dSlug, sdSlug, rSlug)
  if (!result) return {}

  const { domain, subDomain, resource } = result
  const title = `${resource.title} | ${subDomain.name} Prep`
  const description = resource.description.slice(0, 160)

  return {
    title,
    description,
    openGraph: {
      images: ['/static/images/og-interview-ready.png'],
      title,
      description,
      url: `${siteMetadata.siteUrl}/${domain.slug}/${subDomain.slug}/${resource.slug}`,
      type: 'article',
    },
    alternates: {
      canonical: `${siteMetadata.siteUrl}/${domain.slug}/${subDomain.slug}/${resource.slug}`,
    },
  }
}

export default async function ResourcePage({ params }: Props) {
  const { domain: dSlug, subdomain: sdSlug, resource: rSlug } = await params
  const result = getResourceBySlug(dSlug, sdSlug, rSlug)
  if (!result) notFound()

  const { domain, subDomain, resource } = result
  const breadcrumbs = generateBreadcrumbs(dSlug, sdSlug, rSlug)
  const relatedResources = subDomain.resources.filter((r) => r.slug !== resource.slug).slice(0, 3)
  // Only offer a download when the file is really in /public (Nov 2026: most PDFs were never uploaded).
  const hasFile = resourceFileExists(resource.fileUrl)

  // Schema.org
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: resource.title,
    description: resource.description,
    provider: {
      '@type': 'Organization',
      name: 'Auto Interview AI',
      url: siteMetadata.siteUrl,
    },
    educationalLevel: domain.name,
    about: subDomain.name,
    isAccessibleForFree: true,
  }

  return (
    <DomainLayout currentPath={`/${dSlug}/${sdSlug}/${rSlug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="min-h-screen bg-bg px-4 pb-8 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />

          {/* Resource Detail */}
          <article className="mb-12 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="rounded-full bg-sun-soft px-3 py-1 text-caption font-semibold uppercase tracking-[0.08em] text-sun-ink">
                {resource.fileType}
              </span>
              {hasFile && (
                <>
                  <span className="text-caption text-fg-3">{resource.fileSize}</span>
                  <span className="text-caption text-fg-3" aria-hidden="true">
                    •
                  </span>
                </>
              )}
              <span className="text-caption text-fg-3">
                {domain.name} → {subDomain.name}
              </span>
            </div>

            <h1 className="mb-4 text-h1 font-bold tracking-[-0.02em] text-fg">{resource.title}</h1>

            <p className="mb-8 max-w-prose text-body-lg text-fg-2">{resource.description}</p>

            {/* Download CTA */}
            <div className="flex flex-wrap items-center gap-3">
              {hasFile ? (
                <a
                  href={resource.fileUrl}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-6 text-small font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download {resource.fileType.toUpperCase()}
                </a>
              ) : (
                <p className="w-full rounded-2xl bg-sun-soft p-4 text-small text-fg">
                  The downloadable version of this guide is not available yet. Practise the
                  questions out loud with a{' '}
                  <Link
                    href="/free-mock-interview"
                    className="font-semibold text-fg underline underline-offset-4"
                  >
                    free AI mock interview
                  </Link>{' '}
                  in the meantime.
                </p>
              )}

              <Link
                href={`/${dSlug}/${sdSlug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-6 text-small font-semibold text-fg ring-1 ring-border-strong transition hover:bg-sun-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                ← Back to {subDomain.name}
              </Link>
            </div>
          </article>

          {/* Related Resources */}
          {relatedResources.length > 0 && (
            <section className="border-t border-border pt-10" aria-labelledby="related-t">
              <h2 id="related-t" className="mb-5 text-h3 font-bold tracking-[-0.01em] text-fg">
                More {subDomain.name} Resources
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedResources.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${dSlug}/${sdSlug}/${r.slug}`}
                    className="group rounded-3xl bg-surface p-5 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span className="rounded-full bg-bg px-2.5 py-0.5 text-kicker font-semibold uppercase tracking-[0.08em] text-fg-2 ring-1 ring-border">
                        {r.fileType}
                      </span>
                    </div>
                    <h3 className="mb-1 text-h4 font-bold text-fg group-hover:underline">
                      {r.title}
                    </h3>
                    <p className="line-clamp-2 text-small text-fg-2">{r.description}</p>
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
