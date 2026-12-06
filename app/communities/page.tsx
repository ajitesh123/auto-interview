import { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'

export const metadata: Metadata = {
  title: 'Career Communities: CS, AI and Referrals (Coming Soon)',
  description:
    'Join role-specific peer communities for Computer Science, AI discussions, and job referrals. Connect with ambitious professionals preparing for top roles.',
  keywords:
    'career communities, CS community, AI discussions, tech referrals, job referral network, peer interview prep, Auto Interview AI communities',
  alternates: {
    canonical: 'https://www.autointerviewai.com/communities',
  },
  openGraph: {
    title: 'Career Communities — CS, AI & Referrals | Auto Interview AI',
    description:
      'Join role-specific peer communities for Computer Science, AI discussions, and job referrals.',
    url: 'https://www.autointerviewai.com/communities',
    siteName: 'Auto Interview AI',
    images: [
      {
        url: 'https://www.autointerviewai.com/static/images/og-interview-ready.png',
        width: 1200,
        height: 630,
        alt: 'Career Communities — Auto Interview AI',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Career Communities — CS, AI & Referrals',
    description: 'Role-specific peer networks for CS, AI engineering, and job referrals.',
    images: ['https://www.autointerviewai.com/static/images/og-interview-ready.png'],
    creator: '@ajiteshleo',
  },
}

const TONES = ['bg-sun-soft', 'bg-signal-tint', 'bg-leaf-soft', 'bg-surface']

export default function CommunitiesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Career Communities — Auto Interview AI',
    description: metadata.description,
    url: 'https://www.autointerviewai.com/communities',
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What role communities are launching on Auto Interview AI?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We are launching focused peer groups for Computer Science & Software Engineering (DSA, System Design), AI & Machine Learning Engineers (LLMs, GenAI), Job Referrals (verified employee loops), and MBA & Product Management candidate networks.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I join a role-specific community?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Communities will roll out in invite-only cohorts. You can access the platform tools (CV Templates, Resources, Mock Interviews) immediately while early access invitations are distributed.',
        },
      },
    ],
  }

  const communities = [
    {
      title: 'Computer Science & Software Engineering',
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      desc: 'System design deep-dives, coding interview problem teardowns, architecture reviews, and hiring trends.',
      tags: ['CS', 'SWE', 'DSA', 'System Design'],
    },
    {
      title: 'AI & Machine Learning Engineers',
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      desc: 'LLM agents, generative AI workflows, model deployment, ML research discussions, and AI engineering interviews.',
      tags: ['AI', 'LLMs', 'MLOps', 'GenAI'],
    },
    {
      title: 'Job Referrals & Internal Openings',
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      desc: 'Verified employee referrals, priority interview loops, warm introductions, and insider hiring tips.',
      tags: ['Referrals', 'Hiring', 'FAANG', 'Startups'],
    },
    {
      title: 'MBA & Product Management Network',
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      desc: 'Case interview practice partners, consulting frameworks, product sense mock loops, and placement prep.',
      tags: ['MBA', 'Consulting', 'Product Management', 'Strategy'],
    },
  ]

  const faqs = [
    {
      q: 'What role communities are launching on Auto Interview AI?',
      a: 'We are launching focused peer groups for Computer Science & Software Engineering (DSA, System Design), AI & Machine Learning Engineers (LLMs, GenAI), Job Referrals (verified employee loops), and MBA & Product Management candidate networks.',
    },
    {
      q: 'How do I join a role-specific community?',
      a: 'Communities will roll out in invite-only cohorts. You can access the platform tools (CV Templates, Resources, Mock Interviews) immediately while early access invitations are distributed.',
    },
  ]

  return (
    <DomainLayout currentPath="/communities">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-5xl px-6 py-20">
        {/* Header */}
        <header className="mb-16 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="text-small font-semibold text-signal-strong">Communities</span>
            <span className="coming-soon-pulse rounded-full bg-sun px-2.5 py-0.5 text-caption font-bold text-fg">
              Coming Soon
            </span>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Role-specific peer networks.
          </h1>
          <p className="text-lg leading-relaxed text-fg-2">
            Connect with ambitious candidates in your exact domain. Discuss interview problems,
            exchange direct company referrals, and prepare together.
          </p>
        </header>

        {/* Communities Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {communities.map((comm, i) => (
            <div
              key={comm.title}
              className={`flex flex-col rounded-3xl p-7 shadow-lift transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${TONES[i % TONES.length]}`}
            >
              <div className="mb-5 flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface text-fg">
                  {comm.icon}
                </div>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-caption font-semibold text-fg-2">
                  Soon
                </span>
              </div>
              <h2 className="mb-2 text-xl font-bold tracking-tight text-fg">{comm.title}</h2>
              <p className="mb-6 flex-grow text-sm leading-relaxed text-fg-2">{comm.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {comm.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface/70 px-2.5 py-1 text-caption text-fg-2"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Waitlist Box */}
        <div className="mt-16 rounded-3xl bg-surface p-8 text-center shadow-lift sm:p-12">
          <p className="mb-2 text-small font-semibold text-signal-strong">Early access</p>
          <h3 className="mb-3 text-2xl font-bold tracking-tight text-fg">
            Be first in line when role communities open.
          </h3>
          <p className="mx-auto mb-8 max-w-lg text-sm text-fg-2">
            While we finalize the invite-only community platform, explore our free CV templates and
            expert domain resources.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/cv-templates"
              className="inline-flex items-center justify-center rounded-full bg-signal px-6 py-3 text-sm font-semibold !text-white transition-colors hover:bg-signal-strong"
            >
              Explore CV Templates
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center justify-center rounded-full bg-surface px-6 py-3 text-sm font-semibold !text-fg ring-1 ring-border transition-colors hover:bg-muted"
            >
              Browse Domain Resources
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 border-t border-border pt-12">
          <div className="mb-8">
            <p className="mb-2 text-small font-semibold text-signal-strong">FAQ</p>
            <h3 className="text-2xl font-bold tracking-tight text-fg">Communities FAQs</h3>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-3xl bg-surface p-6 shadow-lift">
                <h4 className="mb-2 text-base font-bold text-fg">{faq.q}</h4>
                <p className="text-sm leading-relaxed text-fg-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DomainLayout>
  )
}
