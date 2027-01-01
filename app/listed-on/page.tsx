import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import { LISTINGS } from '@/data/listings'

const PAGE_URL = 'https://www.autointerviewai.com/listed-on'
const TITLE = 'Where Auto Interview AI Is Listed'
const DESC =
  'Directories and tool lists that include Auto Interview AI, with their badges. Kept on one page so the tools stay clear.'

// Out of search on purpose: this page is for directories that check for a badge, not for readers.
export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  robots: { index: false, follow: true },
}

export default function ListedOnPage() {
  return (
    <DomainLayout>
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-h1 font-bold text-fg">Where Auto Interview AI is listed</h1>
        <p className="mt-3 max-w-[60ch] text-body-lg text-fg-2">
          Auto Interview AI is a set of free tools for resumes, interviews and changing jobs, made
          by Tough Tongue AI. These directories include it.
        </p>
        {LISTINGS.length > 0 ? (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LISTINGS.map((l) => (
              <li key={l.url} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                <a href={l.url} rel="nofollow noopener" target="_blank" className="block min-h-11">
                  {l.badge ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={l.badge.src}
                      width={l.badge.width}
                      height={l.badge.height}
                      alt={`Auto Interview AI on ${l.name}`}
                      loading="lazy"
                      className="h-auto max-w-full"
                    />
                  ) : (
                    <span className="text-h4 font-bold text-fg underline underline-offset-2">
                      {l.name}
                    </span>
                  )}
                </a>
                <p className="mt-2 text-small text-fg-2">{l.kind}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-3xl bg-surface p-5 text-body text-fg-2 ring-1 ring-border">
            New listings appear here once they are live.
          </p>
        )}
        <p className="mt-8 text-body text-fg-2">
          Here for the tools?{' '}
          <Link
            href="/free-resources"
            className="font-semibold text-signal-strong underline underline-offset-2"
          >
            See all the free resources
          </Link>
        </p>
      </div>
    </DomainLayout>
  )
}
