import { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { ROLE_SALARIES } from '@/data/roleSalary'
import { LESSONS } from '@/data/learnAi'
import { PG_LESSONS } from '@/data/pgCourse'
import { FREE_RESOURCE_COUNT } from '@/data/freeResources'
import {
  SITE_URL,
  TTAI_URL,
  ORG_ID,
  CONTACT_EMAIL,
  FOUNDER_ID,
  parentOrgRef,
} from '@/lib/siteEntities'

/* Every count is computed from the site's own data files at build time. */
const HUBS = ROLE_HUB_LIST.length
const QUESTIONS = ROLE_HUB_LIST.reduce(
  (n, h) => n + h.questionGroups.reduce((m, g) => m + g.questions.length, 0),
  0
)
const SALARY_PAGES = Object.keys(ROLE_SALARIES).length

const DESCRIPTION = `Free interview prep by the team behind Tough Tongue AI: ${HUBS} role guides, ${QUESTIONS} questions, sourced salary data and free tools. How we check every page.`

export const metadata: Metadata = {
  title: 'About Auto Interview AI: Who Makes It and How We Check It',
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.autointerviewai.com/about' },
  openGraph: {
    images: ['/static/images/og-interview-ready.png'],
    title: 'About Auto Interview AI',
    description: DESCRIPTION,
    url: 'https://www.autointerviewai.com/about',
    siteName: 'Auto Interview AI',
    locale: 'en_US',
    type: 'website',
  },
}

const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em] text-signal'

const STATS = [
  { v: HUBS, l: 'role guides', href: '/#roles' },
  { v: QUESTIONS, l: 'interview questions with model answers', href: '/#roles' },
  { v: SALARY_PAGES, l: 'salary pages with sources', href: '/product-manager/salary' },
  {
    v: LESSONS.length + PG_LESSONS.length,
    l: 'free lessons (Learn AI, Paul Graham)',
    href: '/learn-ai',
  },
]

const RULES = [
  {
    title: 'Every number comes from a page we opened',
    body: 'Pay, prices, laws and statistics carry their source and the date we checked it. If we cannot trace a number to where it was first published, we leave it out.',
  },
  {
    title: 'Pay is what people in the role report',
    body: 'Salary pages lead with pay reported by people already in the job, with how many reports and when, then ranges from real job posts.',
  },
  {
    title: 'Questions say where they came from',
    body: 'When a role guide says candidates were asked a question, it names where that was reported. Questions we wrote ourselves are not passed off as reported.',
  },
  {
    title: 'No fake proof',
    body: 'No invented reviews, ratings, testimonials, user counts or success rates. When something is our own product, we say so.',
  },
  {
    title: 'Tools run in your browser',
    body: 'The resume keyword checker, LinkedIn headline checker, answer builders and salary calculators work without an account and check what you paste inside your browser.',
  },
  {
    title: 'We link to the original',
    body: `Outside material (casebooks, templates, guides) links to its publisher. Our free resources page lists ${FREE_RESOURCE_COUNT} links, each opened and checked.`,
  },
]

/* Who runs the site. Only people already named in the repo (data/authors, app/layout.tsx), with
   the profile links from their author files. Do not add people here without Rahul's OK. */
const PEOPLE = [
  {
    name: 'Ajitesh Abhishek',
    role: 'Founder, Auto Interview AI and Tough Tongue AI',
    body: 'Studied engineering at IIT Delhi and an MBA at the Kellogg School of Management; earlier a product manager at Google Cloud.',
    linkedin: 'https://www.linkedin.com/in/ajiteshnandan/',
  },
  {
    name: 'Rahul Umare',
    role: 'Growth, Tough Tongue AI',
    body: 'Works on growth at Tough Tongue AI, the team behind Auto Interview AI. Studied at VNIT and IIT Delhi; based in Bengaluru.',
    linkedin: 'https://www.linkedin.com/in/rahul-umare/',
  },
]

const POLICIES = [
  { href: '/contact-policy', title: 'Contact us', body: 'Email and support hours' },
  { href: '/privacy-policy', title: 'Privacy policy', body: 'What we collect and why' },
  { href: '/terms-conditions', title: 'Terms & conditions', body: 'The rules for using the site' },
  { href: '/refund-policy', title: 'Refund policy', body: 'How refund requests work' },
]

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Auto Interview AI',
    description: DESCRIPTION,
    url: 'https://www.autointerviewai.com/about',
    about: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Auto Interview AI',
      url: `${SITE_URL}/`,
      parentOrganization: parentOrgRef,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: CONTACT_EMAIL,
        url: `${SITE_URL}/contact-policy`,
      },
      member: PEOPLE.map((p) => ({
        '@type': 'Person',
        ...(p.name === 'Ajitesh Abhishek' ? { '@id': FOUNDER_ID } : {}),
        name: p.name,
        jobTitle: p.role,
        sameAs: [p.linkedin],
      })),
    },
  }

  return (
    <DomainLayout currentPath="/about">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-bg">
        <div className={`${container} grid gap-10 py-10 md:py-16 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <p className={kicker}>About · Updated Dec 2026</p>
            <h1 className="mt-4 max-w-[20ch] text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
              Free interview prep you can check.
            </h1>
            <p className="mt-5 max-w-[60ch] text-body-lg text-fg-2">
              Auto Interview AI helps people get ready for a job interview: learn the role, fix the
              resume (CV), prepare answers, practise out loud and judge the offer. It is free to
              read with no sign-up, and it is made by the team behind{' '}
              <a
                href="https://www.toughtongueai.com/?utm_source=autointerviewai&utm_medium=about&utm_campaign=about"
                className="font-semibold text-signal-strong underline underline-offset-2"
              >
                Tough Tongue AI
              </a>
              , which runs the voice mock interviews.
            </p>
          </div>

          <section aria-labelledby="where-title" className="lg:col-span-6">
            <div className="rounded-3xl bg-sun-soft p-5 sm:p-8">
              <p className={kicker}>Start here</p>
              <h2 id="where-title" className="mt-2 text-h3 font-bold tracking-[-0.01em] text-fg">
                New to the site?
              </h2>
              <p className="mt-2 text-small text-fg-2">
                The resources page puts every guide and tool in the order you need them, from job
                post to offer.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                {[
                  {
                    href: '/resources',
                    t: 'All resources, step by step',
                    b: 'Five stages, each with the free tool for it',
                  },
                  {
                    href: '/#roles',
                    t: `Pick your role (${HUBS} guides)`,
                    b: 'Questions, model answers, pay and the full kit',
                  },
                  {
                    href: '/resume-keyword-checker',
                    t: 'Check your resume against a job post',
                    b: 'See the skills the post asks for that you never mention',
                  },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="group flex min-h-11 items-center justify-between gap-4 rounded-2xl bg-surface p-4 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span>
                      <span className="block text-h4 font-bold text-fg group-hover:underline">
                        {l.t}
                      </span>
                      <span className="mt-1 block text-small text-fg-2">{l.b}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-signal transition-transform duration-base group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className={`${container} pb-4`}>
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                <dd className="text-h2 font-bold tabular-nums tracking-[-0.02em] text-fg">
                  <Link
                    href={s.href}
                    className="inline-flex min-h-11 items-center rounded-lg hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    {s.v}
                  </Link>
                </dd>
                <dt className="text-caption text-fg-2">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="who-title" className="pt-14 md:pt-20">
        <div className={container}>
          <div className="max-w-2xl">
            <p className={kicker}>Who runs this site</p>
            <h2 id="who-title" className="mt-3 text-h2 font-bold tracking-[-0.02em] text-fg">
              Made by Tough Tongue AI
            </h2>
            <p className="mt-3 text-body text-fg-2">
              Auto Interview AI is the free interview-prep site of Tough Tongue AI, which makes AI
              voice agents for calls and meetings and AI roleplays for interview and sales practice.
              These are the people behind it and how to reach us.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <li className="flex flex-col rounded-3xl bg-sun-soft p-5 sm:p-6">
              <span className="text-caption font-semibold text-sun-ink">Company</span>
              <h3 className="mt-2 text-h4 font-bold text-fg">Tough Tongue AI</h3>
              <p className="mt-2 text-small text-fg-2">
                Owns and runs Auto Interview AI, and runs the voice mock interviews on it.
              </p>
              <a
                href={`${TTAI_URL}/?utm_source=autointerviewai&utm_medium=about&utm_campaign=about`}
                className="mt-auto inline-flex min-h-11 items-center pt-3 text-small font-semibold text-signal-strong underline underline-offset-2"
              >
                toughtongueai.com →
              </a>
            </li>
            {PEOPLE.map((p) => (
              <li
                key={p.name}
                className="flex flex-col rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6"
              >
                <span className="text-caption font-semibold text-fg-2">{p.role}</span>
                <h3 className="mt-2 text-h4 font-bold text-fg">{p.name}</h3>
                <p className="mt-2 text-small text-fg-2">{p.body}</p>
                <a
                  href={p.linkedin}
                  target="_blank"
                  rel="noopener noreferrer author"
                  className="mt-auto inline-flex min-h-11 items-center pt-3 text-small font-semibold text-signal-strong underline underline-offset-2"
                >
                  LinkedIn →
                </a>
              </li>
            ))}
            <li className="flex flex-col rounded-3xl bg-leaf-soft p-5 sm:p-6">
              <span className="text-caption font-semibold text-leaf-ink">Contact</span>
              <h3 className="mt-2 text-h4 font-bold text-fg">Email us</h3>
              <p className="mt-2 text-small text-fg-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-fg underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <Link
                href="/contact-policy"
                className="mt-auto inline-flex min-h-11 items-center pt-3 text-small font-semibold text-signal-strong underline underline-offset-2"
              >
                Contact page →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="rules-title" className="py-14 md:py-20">
        <div className={container}>
          <div className="max-w-2xl">
            <p className={kicker}>How we make pages · {RULES.length} rules</p>
            <h2 id="rules-title" className="mt-3 text-h2 font-bold tracking-[-0.02em] text-fg">
              What you can rely on here
            </h2>
            <p className="mt-3 text-body text-fg-2">
              Interview advice online is full of made-up statistics. These are the rules every page
              on this site is held to, and what we fix when a page breaks them.
            </p>
          </div>
          <ol className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {RULES.map((r, i) => (
              <li
                key={r.title}
                className={`rounded-3xl p-5 sm:p-6 ${i === 0 ? 'bg-leaf-soft' : 'bg-surface ring-1 ring-border'}`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-h4 font-bold text-fg">{r.title}</h3>
                <p className="mt-2 text-small text-fg-2">{r.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[68ch] text-small text-fg-2">
            Found a wrong number, a dead link or a claim you cannot check?{' '}
            <Link
              href="/contact-policy"
              className="font-semibold text-signal-strong underline underline-offset-2"
            >
              Tell us
            </Link>{' '}
            and we will fix or remove it.
          </p>
        </div>
      </section>

      <section aria-labelledby="policies-title" className="border-t border-border py-14 md:py-16">
        <div className={container}>
          <h2 id="policies-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            Policies and contact
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {POLICIES.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="group flex h-full min-h-11 flex-col rounded-3xl bg-surface p-5 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span className="text-small font-semibold text-fg group-hover:underline">
                    {p.title} →
                  </span>
                  <span className="mt-1 text-caption text-fg-2">{p.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <MockInterviewCTA />
    </DomainLayout>
  )
}
