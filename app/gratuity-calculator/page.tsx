import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import GratuityCalculator from '@/components/gratuity/GratuityCalculator'
import { ColumnChart, CompareTable, Figure, Flow, Insight, SERIES } from '@/components/viz'
import {
  compute,
  fmtDate,
  fmtService,
  gratuityFor,
  type Inputs,
  inr,
  SAMPLE,
  SOURCES as S,
  uncoveredTaxFree,
  wages,
} from '@/data/gratuity/engine'

const PAGE_URL = 'https://www.autointerviewai.com/gratuity-calculator'
const UPDATED = '2027-01-01'
const TITLE = 'Gratuity Calculator India 2026: Formula, Table and Tax'
const DESC =
  'Enter last basic + DA and years of service to see your gratuity at once. Formula, 5-year rule, tax-free limit and a salary table for India, 2026.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ['/static/images/og-interview-ready.png'],
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: 'Auto Interview AI',
    type: 'website',
  },
  twitter: { card: 'summary', title: TITLE, description: DESC },
}

const container = 'mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
type Src = { label: string; url: string }

function A({ s, children }: { s: Src; children: ReactNode }) {
  return (
    <a href={s.url} target="_blank" rel="noopener" className={link}>
      {children}
    </a>
  )
}

/* ---------- worked numbers, all from the calculator's engine ---------- */
const R = compute(SAMPLE)
const W = wages(SAMPLE)

/** ₹1 lakh a month all-in, HRA at half of basic, employer PF ₹1,800, 8 counted years. */
const PAY = 100000
const PF = 1800
const SCEN = [25, 35, 50].map((pct) => {
  const basic = (PAY * pct) / 100
  const hra = basic / 2
  const special = PAY - basic - hra - PF
  const base: Inputs = {
    ...SAMPLE,
    basic,
    da: 0,
    special,
    excluded: hra,
    employerPf: PF,
  }
  const floor = compute({ ...base, specialAsWages: false })
  const full = compute({ ...base, specialAsWages: true })
  return {
    pct,
    basic,
    hra,
    special,
    old: full.oldAmount,
    floor: floor.amount,
    full: full.amount,
    floorWage: floor.wage,
    fullWage: full.wage,
  }
})
const FLOOR_MIN = SCEN[0].floor

/* the quick example and the salary table, same engine */
const EX_WAGE = 50000
const EX_YEARS = 10
const EX = gratuityFor(EX_WAGE, EX_YEARS)
const TABLE_YEARS = [5, 7, 10, 15, 20, 25, 30]
const TABLE_WAGES = [15000, 20000, 25000, 30000, 40000, 50000, 60000, 75000, 100000]
const EX_UNCOVERED = uncoveredTaxFree(EX_WAGE, 7)

/* eligibility examples, computed */
const FT = compute({ ...SAMPLE, kind: 'fixed', joined: '2025-08-01', lwd: '2026-10-31' })
const FT7 = compute({ ...SAMPLE, kind: 'fixed', joined: '2025-04-01', lwd: '2026-11-30' })
const NEAR = compute({ ...SAMPLE, joined: '2022-01-05', lwd: '2026-12-20' })

const COURTS: { court: string; date: string; service: string; held: string; src: Src }[] = [
  {
    court: 'Madras High Court, Mettur Beardsell',
    date: '12 Jun 1996',
    service: '4 years 10 months 18 days',
    held: 'Counts as 5 years (240+ days in the last year)',
    src: S.mettur,
  },
  {
    court: 'Delhi High Court, TV Today v. Ankita Sodhi',
    date: '20 Feb 2024',
    service: '4 years 11 months 20 days',
    held: 'Counts; “continuous services” read liberally',
    src: S.tvtoday,
  },
  {
    court: 'Karnataka High Court, Alvas Institute',
    date: '28 Jun 2022',
    service: '4 years 10 months 15 days',
    held: 'Does not count after a resignation',
    src: S.alvas,
  },
  {
    court: 'Karnataka High Court, BEML',
    date: '29 Jun 2022',
    service: 'Under 5 years',
    held: 'Does not count; same view as Alvas',
    src: S.beml,
  },
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is the gratuity formula?',
    a: `Gratuity = 15 × last monthly wages × years of service ÷ 26. If your wages are only basic + DA of ${inr(EX_WAGE)}, you get ${inr(gratuityFor(EX_WAGE, 1))} for each year: ${inr(gratuityFor(EX_WAGE, 5))} after 5 years and ${inr(EX)} after ${EX_YEARS}.`,
  },
  {
    q: 'How is gratuity calculated in 2026?',
    a: `Last-drawn monthly wages ÷ 26 × 15 × years of service, where a final part-year over six months counts as a full year (Code on Social Security, s.53). Since 21 Nov 2025, “wages” means basic + DA + any allowance not on the Code’s exclusion list, and at least half of your total pay. Example: ${inr(R.wage)} × 15/26 × ${R.yearsCounted} = ${inr(R.amount)}.`,
  },
  {
    q: 'Is gratuity calculated on basic or CTC?',
    a: 'Neither, exactly. It is calculated on “wages” as the Code defines them: basic, DA and retaining allowance plus other pay not on the exclusion list. If HRA, conveyance, overtime, commission, bonus and employer PF together are more than half of your pay, the excess is added back. Gratuity, ESI and other retirement benefits are left out of the test (Ministry of Labour FAQ, 16 Mar 2026).',
  },
  {
    q: 'I worked 4 years 7 months. Will I get gratuity?',
    a: 'Not by law if you resign: the five years must be completed, and the 6-month round-up only adds a year once you qualify. Courts have accepted 4 years plus 240 days worked in the fifth year (190 in a five-day-week office), but the Karnataka High Court refused it in 2022, so expect a fight. Check whether your notice period pushes you past the 5-year date.',
  },
  {
    q: 'Does the notice period count for gratuity?',
    a: 'Yes. Service runs to your last working day, so notice you serve counts. If your employer releases you early or you buy out the notice, service ends earlier. Leave set off against notice ends it earlier too, unless HR agrees to keep the original last day.',
  },
  {
    q: 'Do fixed-term employees get gratuity after 1 year?',
    a: `Yes, since 21 Nov 2025. Rule 33 of the Social Security (Central) Rules, 2026 says a fixed-term employee is eligible after “at least one year” under the contract, and a further part-year over six months is rounded off to one more year. Example: 1 year 3 months = 1 year = ${inr(FT.amount)} on ${inr(FT.wage)} wages. So an 11-month contract does not qualify.`,
  },
  {
    q: 'What is the maximum gratuity?',
    a: '₹20 lakh under the Code (Ministry of Labour FAQ: “currently ₹ 20 lakhs”). Your contract can promise more (s.53(5)). Central government staff have a separate ₹25 lakh ceiling from 1 Jan 2024 under their own rules.',
  },
  {
    q: 'Is gratuity taxable?',
    a: 'Partly, sometimes. For private employees covered by the law, the tax-free part is the least of the gratuity paid, ₹20 lakh across your working life, and basic + DA × 15/26 × years. Because the Income-tax Act, 2025 still points to the old Act’s formula, a Labour Code gratuity above the basic + DA figure may be taxable until CBDT says otherwise.',
  },
  {
    q: 'How long does the employer take to pay gratuity?',
    a: 'Apply in Form IV, ordinarily within 30 days of it becoming payable. The employer must reply within 15 days with a payment date no later than 30 days after your application, and pay within 30 days of the gratuity becoming payable; after that, simple interest is due (s.56). If they refuse, apply to the controlling authority in Form VI within 180 days.',
  },
  {
    q: 'My employer shows gratuity in my CTC. Do I get it if I leave before 5 years?',
    a: 'Not under the law: the CTC line is the employer’s estimate of a future liability, about 4.81% of wages a year (15 ÷ 26 ÷ 12). Unless your appointment letter promises to pay it on exit, you get gratuity only once you qualify. Ask HR in writing before you sign.',
  },
  {
    q: 'Is service before 21 November 2025 counted on the new wages?',
    a: 'Yes, if you leave on or after 21 Nov 2025. The Ministry of Labour’s FAQ (16 Mar 2026) says the employee is paid on the wages last drawn “on and after 21.11.2025 as per the provisions of Code on Social Security, 2020”. Because s.53(2) applies last-drawn wages to every counted year, that covers service before the date too.',
  },
]

function Section({
  id,
  meta,
  title,
  intro,
  children,
}: {
  id: string
  meta: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-32">
      <header className="max-w-2xl">
        <p className={`${kicker} text-signal`}>{meta}</p>
        <h2 id={`${id}-t`} className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        {intro && <p className="mt-3 text-body text-fg-2">{intro}</p>}
      </header>
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  )
}

function Promises({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="What you get">
      {items.map((p, i) => (
        <li
          key={p}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-small font-semibold text-fg ring-1 ring-border ${
            i === 0 ? 'bg-sun-soft' : i === 1 ? 'bg-surface' : 'bg-leaf-soft'
          }`}
        >
          <span aria-hidden="true" className="text-leaf-ink">
            ✓
          </span>
          {p}
        </li>
      ))}
    </ul>
  )
}

function P({ children }: { children: ReactNode }) {
  return <p className="max-w-prose text-body text-fg-2 md:text-prose">{children}</p>
}

const SECTIONS = [
  { id: 'calculator', label: 'Calculator' },
  { id: 'formula', label: 'Formula' },
  { id: 'table', label: 'Salary table' },
  { id: 'eligibility', label: 'Who qualifies' },
  { id: 'tax', label: 'Tax-free limit' },
  { id: 'claim', label: 'When it is paid' },
  { id: 'changed', label: 'What changed' },
  { id: 'how-much', label: 'How much more' },
  { id: 'faq', label: 'FAQ' },
]

export default function GratuityCalculatorPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Gratuity Calculator India',
      url: PAGE_URL,
      description: DESC,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any (runs in the browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      dateModified: UPDATED,
      publisher: {
        '@type': 'Organization',
        name: 'Auto Interview AI',
        url: 'https://www.autointerviewai.com',
        parentOrganization: {
          '@type': 'Organization',
          name: 'Tough Tongue AI',
          url: 'https://www.toughtongueai.com',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autointerviewai.com' },
        { '@type': 'ListItem', position: 2, name: 'Gratuity calculator', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/gratuity-calculator">
      <div className="bg-bg text-fg">
        {schema.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}

        {/* ---------- Hero: kept short so the answer shows without scrolling on a phone ---------- */}
        <div className={`${container} pb-3 pt-2 md:pb-6 md:pt-10`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">Gratuity calculator</span>
          </nav>
          <h1 className="text-h1 font-bold tracking-[-0.02em] text-fg md:mt-2 md:text-display">
            Gratuity calculator
          </h1>
          <p className="mt-1 text-small text-fg-2 md:mt-3 md:text-body-lg">
            Type your pay and years. See your gratuity.
          </p>
        </div>

        {/* ---------- The tool ---------- */}
        <section
          id="calculator"
          aria-label="Gratuity calculator"
          className={`${container} scroll-mt-20`}
        >
          <GratuityCalculator>
            <div className="max-w-3xl">
              <h2 className="text-h3 font-bold tracking-[-0.01em] text-fg">
                How is gratuity calculated?
              </h2>
              <p className="mt-2 text-body text-fg-2">
                <strong className="font-semibold text-fg">
                  Gratuity = 15 × last monthly wages × years of service ÷ 26.
                </strong>{' '}
                For example, {inr(EX_WAGE)} basic + DA and {EX_YEARS} years gives 15 ×{' '}
                {inr(EX_WAGE)} × {EX_YEARS} ÷ 26 = {inr(EX)}. You normally need 5 years with the
                employer, a last part-year over six months counts as a full year, and the legal
                ceiling is ₹20 lakh (<A s={S.code}>s.53</A>; <A s={S.faq}>Ministry of Labour</A>).
              </p>
            </div>
          </GratuityCalculator>
          <Promises items={['Free tool', 'Saved on your device', 'No AI']} />
          <p className="mt-3 text-caption text-fg-3">
            For private-sector jobs in India · Updated {fmtDate(UPDATED)}
          </p>
        </section>

        {/* ---------- In-page nav ---------- */}
        <nav
          aria-label="On this page"
          className="sticky top-16 z-40 mt-10 border-y border-border bg-bg"
        >
          <div className={`${container} flex gap-1 overflow-x-auto py-1.5`}>
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-small font-medium text-fg-2 hover:bg-sun-soft hover:text-fg"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>

        <div className={`${container} space-y-16 py-12 md:space-y-20 md:py-16`}>
          <Section
            id="formula"
            meta="Gratuity formula · s.53"
            title="Gratuity formula: 15 × wages × years ÷ 26"
            intro="Fifteen days’ pay for every year, with a month counted as 26 working days. The sum is easy. What counts as wages and years is where people go wrong."
          >
            <div className="grid items-start gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <ul className="lc-rules">
                  <li>
                    <strong className="font-semibold">Wages</strong> Your last month’s basic + DA,
                    plus allowances not on the law’s exclusion list. Since 21 Nov 2025 this can
                    never be less than half of your total pay.
                  </li>
                  <li>
                    <strong className="font-semibold">Years</strong> Completed years. A last
                    part-year over 6 months counts as one more; 6 months or less is dropped.
                  </li>
                  <li>
                    <strong className="font-semibold">15 ÷ 26</strong> 15 days’ pay out of 26
                    working days, so about 58% of a month’s wages for each year.
                  </li>
                  <li>
                    <strong className="font-semibold">Ceiling</strong> ₹20 lakh. Your contract can
                    promise more.
                  </li>
                </ul>
              </div>
              <aside
                aria-label="Example result"
                className="min-w-0 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8 lg:col-span-5"
              >
                <div className={`${kicker} text-signal`}>
                  Example · {fmtService(R.service)} · ₹1 lakh a month all-in
                </div>
                <dl className="mt-4 space-y-4">
                  {[
                    ['On basic + DA (old calculators)', R.oldAmount, false],
                    ['On Labour Code wages', R.amount, true],
                  ].map(([t, v, hi]) => (
                    <div key={String(t)}>
                      <dt className="flex items-baseline justify-between gap-3 text-small text-fg-2">
                        {t}
                        <span className="font-semibold tabular-nums text-fg">{inr(Number(v))}</span>
                      </dt>
                      <dd className="mt-1.5 h-3 overflow-hidden rounded-full bg-muted">
                        <span
                          className={`block h-full rounded-full ${hi ? 'bg-signal' : 'bg-fg-3/50'}`}
                          style={{ width: `${(Number(v) / R.amount) * 100}%` }}
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-small text-fg-2">
                  Same person, same {R.yearsCounted} counted years: {inr(R.amount - R.oldAmount)}{' '}
                  more, because the {inr(SAMPLE.special)} special allowance is wages under the Code.
                  Tax-free part: {inr(R.exempt)}.
                </p>
              </aside>
            </div>
          </Section>

          <Section
            id="table"
            meta="Worked out by the calculator above"
            title="Gratuity table by salary and years of service"
            intro="Find your monthly wages on the left and your counted years on top. If basic + DA is under half of your total pay, use half of your total pay as the wage."
          >
            <figure>
              <div
                role="region"
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                aria-label="Gratuity by monthly wages and years of service"
                className="overflow-x-auto rounded-2xl bg-surface ring-1 ring-border"
              >
                <table className="w-full min-w-[760px] text-left text-small tabular-nums">
                  <thead className="bg-muted text-fg-2">
                    <tr>
                      <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                        Basic + DA a month
                      </th>
                      {TABLE_YEARS.map((y) => (
                        <th key={y} scope="col" className="px-4 py-3 font-medium">
                          {y} years
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {TABLE_WAGES.map((w) => (
                      <tr key={w}>
                        <th
                          scope="row"
                          className="sticky left-0 bg-surface px-4 py-3 font-medium text-fg"
                        >
                          {inr(w)}
                        </th>
                        {TABLE_YEARS.map((y) => (
                          <td key={y} className="px-4 py-3 text-fg-2">
                            {inr(gratuityFor(w, y))}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption className="mt-2 text-caption text-fg-3">
                15 × wages × years ÷ 26, rounded to the rupee. The most the law requires is ₹20
                lakh. <span className="md:hidden">Swipe →</span>
              </figcaption>
            </figure>
          </Section>

          <Section
            id="eligibility"
            meta="Eligibility · s.53(1) and s.54"
            title="Gratuity eligibility: 5 years, 1 year or none"
            intro="How your job ends decides the minimum. The notice period counts as service, so check where your last working day lands."
          >
            <CompareTable
              label="Minimum service for gratuity"
              corner="How the job ends"
              columns={[{ name: 'Minimum service' }, { name: 'Worked example' }]}
              rows={[
                {
                  label: 'Resign, retire, retrenched',
                  cells: [
                    '5 years continuous',
                    `${fmtService(R.service)} → ${R.yearsCounted} years → ${inr(R.amount)}`,
                  ],
                },
                {
                  label: 'Fixed-term contract',
                  cells: [
                    '1 year under the contract',
                    `1 year 3 months → 1 year → ${inr(FT.amount)}; 1 year 8 months → ${FT7.yearsCounted} years → ${inr(FT7.amount)}`,
                  ],
                },
                {
                  label: 'Death or disablement',
                  cells: ['None', 'Paid for the service done, pro rata'],
                },
                {
                  label: 'Working journalist',
                  cells: ['3 years', 'Same formula'],
                },
                {
                  label: 'Shop or office, never 10 staff',
                  cells: ['Not covered', 'Only if your contract promises it'],
                },
              ]}
              caption={
                <>
                  Sources: <A s={S.code}>Code on Social Security, s.53(1) and First Schedule</A>;{' '}
                  <A s={S.rules}>Rule 33(1)(a)</A>; <A s={S.pib}>PIB, 21 Nov 2025</A>. Wages{' '}
                  {inr(R.wage)} a month in every example.
                </>
              }
            />
            <h3 id="five-years" className="scroll-mt-32 text-h3 font-bold text-fg">
              Gratuity eligibility after 5 years
            </h3>
            <P>
              If you resign, retire or are retrenched, you need five years of continuous service
              with the same employer (<A s={S.code}>s.53(1)</A>). Four years and seven months does
              not round up to five: the six-month rule only adds a year once you already qualify.
              The notice you serve counts, so check your last working day first.
            </P>
            <h3 id="fixed-term" className="scroll-mt-32 text-h3 font-bold text-fg">
              Gratuity after 1 year for fixed-term staff
            </h3>
            <P>
              The fixed-term rule is written into Rule 33: an employee “shall be eligible for
              gratuity, if he renders service under the contract for a period of at least one year
              and for subsequent period in excess of six months and more, but less than one year,
              shall be rounded off to one additional year” (
              <A s={S.rules}>G.S.R. 344(E), 8 May 2026</A>). The Ministry’s FAQ repeats “a period of
              one year”, so an 11-month contract does not qualify.
            </P>
            <Insight title="Edge cases the calculator does not model">
              Gratuity can be forfeited up to the loss caused, or wholly for violent conduct or a
              crime of moral turpitude at work (s.53(6)). Seasonal workers get 7 days’ wages per
              season; piece-rated workers are paid on the average of the last three months, without
              overtime (s.53(2)). An employer that once had 10 employees stays covered even if
              headcount falls (s.1(8)). Paid leave, maternity leave up to 26 weeks and accident
              absence count as days worked for the 240/190-day test (s.54).
            </Insight>
            <h3 id="four-years" className="scroll-mt-32 text-h3 font-bold text-fg">
              4 years 240 days: do you get gratuity?
            </h3>
            <P>
              Maybe. Two High Courts said yes and one said no, so treat it as a claim you may have
              to argue, not as money you can count on.
            </P>
            <figure>
              <div
                role="region"
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                aria-label="High Court rulings on 4 years and 240 days"
                className="overflow-x-auto rounded-2xl bg-surface ring-1 ring-border"
              >
                <table className="w-full min-w-[640px] text-left text-small tabular-nums">
                  <thead className="bg-muted text-fg-2">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Court and case
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Date
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Service
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Held
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COURTS.map((c) => (
                      <tr key={c.court} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-medium text-fg">
                          <A s={c.src}>{c.court}</A>
                        </th>
                        <td className="px-4 py-3 text-fg-2">{c.date}</td>
                        <td className="px-4 py-3 text-fg-2">{c.service}</td>
                        <td className="px-4 py-3 text-fg">{c.held}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption className="mt-2 text-caption text-fg-3">
                The 4-years-240-days question: High Courts disagree, and we found no Supreme Court
                ruling on it. Judgments opened on Indian Kanoon and CaseMine, 30 Nov 2026.{' '}
                <span className="md:hidden">Swipe →</span>
              </figcaption>
            </figure>
            <P>
              Section 54 of the Code keeps the old deeming rule: you are in continuous service for a
              year if you actually worked 240 days in it, or 190 days “in an establishment which
              works for less than six days in a week”. So in a Monday-to-Friday office, the fifth
              year’s line is 190 days, about 38 weeks. Someone who joined {fmtDate('2022-01-05')}{' '}
              and leaves {fmtDate('2026-12-20')} has {NEAR.deemed?.worked} working days in year 5;
              the calculator marks that “arguable” and shows the {inr(NEAR.amount)} they would
              claim.
            </P>
            <h3 id="not-covered" className="scroll-mt-32 text-h3 font-bold text-fg">
              Private employees not covered by the law
            </h3>
            <P>
              A shop or office that never had 10 staff does not have to pay gratuity. If yours pays
              anyway, the amount is whatever your contract says. The tax-free part is half a month’s
              average salary for each completed year: on {inr(EX_WAGE)} and 7 years, up to{' '}
              {inr(EX_UNCOVERED)} (<A s={S.itax2025}>Income-tax Act, 2025, s.19 Table, Sl.6</A>).
            </P>
          </Section>

          <Section
            id="tax"
            meta="Income-tax Act, 2025 · s.19 · from 1 Apr 2026"
            title="Gratuity tax-free limit: ₹20 lakh, or less"
            intro={`The tax-free part is the least of three: what you were paid, ₹20 lakh across your working life, and the basic + DA formula. In this example, ${inr(R.taxable)} may be taxed.`}
          >
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ['Gratuity paid', inr(R.amount), `${inr(R.wage)} × 15/26 × ${R.yearsCounted}`],
                [
                  'Tax-free (cautious)',
                  inr(R.exempt),
                  `${inr(R.oldWage)} × 15/26 × ${R.yearsCounted}`,
                ],
                ['Taxable as salary', inr(R.taxable), 'Taxed at your slab rate'],
              ].map(([t, v, s]) => (
                <div key={t} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                  <div className="text-small text-fg-2">{t}</div>
                  <div className="mt-1 text-h2 font-bold tabular-nums text-fg">{v}</div>
                  <div className="mt-1 text-caption text-fg-3">{s}</div>
                </div>
              ))}
            </div>
            <P>
              For private employees covered by the law, the Income-tax Act, 2025 exempts the “Amount
              received, as restricted to the amount calculated as per the provisions of section 4(2)
              and (3)” of the Payment of Gratuity Act, 1972, which uses basic + DA (
              <A s={S.itax2025}>s.19 Table, Sl.5</A>; <A s={S.itd}>Income Tax Department</A>). The
              ₹20 lakh limit is for your whole working life, across employers. Business Today
              flagged the same gap on 16 Apr 2026 (<A s={S.bt}>report</A>). If CBDT aligns the rule
              with the Code, more of the gratuity becomes tax-free; until then, plan for the
              cautious figure.
            </P>
            <P>
              If your employer is not covered and pays gratuity anyway, the tax-free part is half a
              month’s average salary (last 10 months, basic + DA) for each completed year, within
              the same ₹20 lakh (<A s={S.itax2025}>s.19 Table, Sl.6</A>). Central and state
              government staff are fully exempt.
            </P>
          </Section>

          <Section
            id="claim"
            meta="Rule 33, Social Security (Central) Rules 2026 · s.56"
            title="When is gratuity paid, and how do you claim it?"
            intro="Within 30 days of it becoming payable. Apply in writing, and keep every reply."
          >
            <Flow
              label="From last day to money in the bank"
              steps={[
                {
                  title: 'Apply in Form IV',
                  body: 'Ordinarily within 30 days of gratuity becoming payable. You can apply up to 30 days before a known retirement date.',
                },
                {
                  title: 'Employer replies in 15 days',
                  body: 'With a payment date no later than the 30th day after your application, or the reasons it is refused.',
                },
                {
                  title: 'Paid in 30 days',
                  body: 'By bank transfer or demand draft. Late payment carries simple interest from the date it became payable (s.56).',
                },
                {
                  title: 'Refused? Form VI',
                  body: 'Apply to the controlling authority within 180 days. It must decide within six months.',
                },
              ]}
            />
            <P>
              Two habits help. File your nomination (Form III) after your first year, and when you
              resign, put the gratuity request in the same email as your resignation acceptance. The
              calculator writes that email for you, with the working. The rule text is in{' '}
              <A s={S.rules}>Rule 33</A>; interest and the 30-day limit are in{' '}
              <A s={S.code}>s.56 of the Code</A>.
            </P>
          </Section>

          <Section
            id="changed"
            meta="Payment of Gratuity Act 1972 → Code on Social Security 2020 · in force 21 Nov 2025"
            title="Three things changed; the formula did not"
            intro="The 15/26 formula, the 5-year rule and the ₹20 lakh ceiling carried over. What changed is what counts as wages, who else qualifies, and the claim rules."
          >
            <CompareTable
              label="Gratuity rules before and after 21 Nov 2025"
              corner="Rule"
              columns={[
                { name: 'Before', sub: 'Payment of Gratuity Act, 1972' },
                { name: 'Now', sub: 'Code on Social Security, 2020', featured: true },
              ]}
              rows={[
                {
                  label: 'Wages used',
                  cells: [
                    'Basic + DA',
                    {
                      v: 'All pay except the listed exclusions, and at least half of total pay',
                      best: true,
                    },
                  ],
                },
                {
                  label: 'Fixed-term staff',
                  cells: ['5 years, like everyone', { v: 'After 1 year, pro rata', best: true }],
                },
                {
                  label: 'Formula',
                  cells: ['Wages ÷ 26 × 15 × years', 'Same (s.53(2), Explanation 3)'],
                },
                {
                  label: 'Part-year',
                  cells: ['Over 6 months = 1 year', 'Same; Rule 33 applies it to fixed-term too'],
                },
                {
                  label: 'Ceiling',
                  cells: ['₹20 lakh (from 29 Mar 2018)', '₹20 lakh, as notified'],
                },
                {
                  label: 'Minimum service',
                  cells: [
                    '5 years (none on death or disablement)',
                    'Same; 3 years for working journalists, as before',
                  ],
                },
                {
                  label: 'Claim',
                  cells: ['Form I to the employer', 'Form IV, ordinarily within 30 days'],
                },
              ]}
              caption={
                <>
                  Sources: <A s={S.code}>Code on Social Security, ss.2(88), 53, 54</A>;{' '}
                  <A s={S.rules}>Social Security (Central) Rules, 2026, Rule 33</A>;{' '}
                  <A s={S.faq}>Ministry of Labour FAQ</A>;{' '}
                  <A s={S.ceiling2018}>S.O. 1420(E), 2018</A>. Opened 30 Nov 2026.
                </>
              }
            />
            <P>
              The wage rule is the one that moves money. Section 2(88) says that if the excluded
              items “exceeds one-half … of the all remuneration”, the excess “shall be deemed as
              remuneration and shall be accordingly added in wages”. The Ministry of Labour then
              confirmed, in its FAQ of 16 Mar 2026: “Gratuity, based on revised definition of wages
              will be applicable w.e.f. 21.11.2025” (<A s={S.faq2026}>MoLE Additional FAQs</A>).
            </P>
            <Insight title="What counts inside “total pay” for the half test">
              Employer PF and pension contributions and statutory bonus are in; “Gratuity, ESI and
              other retirement benefits are not included” (<A s={S.faq2026}>MoLE, 16 Mar 2026</A>).
              So a CTC that lists gratuity and insurance is not the number to halve. Use your
              monthly payslip plus employer PF, as the calculator does.
            </Insight>
          </Section>

          <Section
            id="how-much"
            meta="Worked example · ₹1 lakh a month all-in · 8 counted years"
            title={`On ₹1 lakh a month, gratuity is at least ${inr(FLOOR_MIN)} for 8 years, however low your basic`}
            intro="Three payslips with the same total pay and a different basic. HRA is half of basic, employer PF ₹1,800, the rest a special allowance. Each run through the calculator above."
          >
            <Figure
              label="Gratuity for 8 counted years · ₹ lakh"
              title={`A 25% basic gave ${inr(SCEN[0].old)}; the Code’s half-of-pay floor alone lifts it to ${inr(SCEN[0].floor)}`}
              source="Auto Interview AI gratuity calculator on the payslips described; s.2(88) and s.53 of the Code on Social Security, 2020"
              updated="Nov 2026"
              legend={[
                { label: 'Basic + DA only', color: SERIES[0] },
                { label: 'Code: half-of-pay floor', color: SERIES[1] },
                { label: 'Code: special allowance as wages', color: SERIES[2] },
              ]}
              table={{
                head: [
                  'Basic share',
                  'Basic / HRA / special',
                  'Basic + DA only',
                  'Code, floor only',
                  'Code, special as wages',
                ],
                rows: SCEN.map((s) => [
                  `${s.pct}%`,
                  `${inr(s.basic)} / ${inr(s.hra)} / ${inr(s.special)}`,
                  inr(s.old),
                  `${inr(s.floor)} (wages ${inr(s.floorWage)})`,
                  `${inr(s.full)} (wages ${inr(s.fullWage)})`,
                ]),
              }}
            >
              <ColumnChart
                showValues={false}
                format={{ prefix: '₹', suffix: 'L' }}
                groups={SCEN.map((s) => ({
                  label: `Basic ${s.pct}%`,
                  values: [s.old, s.floor, s.full].map((v) => Math.round(v / 10000) / 10),
                }))}
              />
            </Figure>
            <P>
              The middle bar is the least the Code allows: half of all pay. The right bar is the
              plain reading of s.2(88), where a special allowance is wages because it is not on the
              exclusion list. Employers differ on this, so the calculator lets you switch it and
              shows both numbers in the working. Ask payroll which one they use before you rely on
              the higher figure.
            </P>
          </Section>

          <Section id="faq" meta={`FAQ · ${FAQ.length} questions people ask`} title="Quick answers">
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface ring-1 ring-border"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
                    <h3 className="text-body font-semibold">{f.q}</h3>
                    <span
                      aria-hidden="true"
                      className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <p className="max-w-prose px-5 pb-5 text-body text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['/notice-period-calculator', 'Before you resign', 'Find your last working day'],
                ['/resignation-letter', 'Ready to resign', 'Resignation letter maker'],
                ['/salary-negotiation', 'Before you accept', 'Script your salary ask'],
              ].map(([href, k, t]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-3xl bg-surface p-5 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`block ${kicker} text-signal`}>Up next · {k}</span>
                  <span className="mt-1 block text-h4 font-bold text-fg">{t}</span>
                </Link>
              ))}
            </div>
            <p className="max-w-prose text-caption text-fg-3">
              Sources (opened 30 Nov 2026):{' '}
              {Object.values(S).map((s, i) => (
                <span key={s.url}>
                  {i > 0 && '; '}
                  <a href={s.url} target="_blank" rel="noopener" className={link}>
                    {s.label}
                  </a>
                </span>
              ))}
              . PRS India, Indian Kanoon and CaseMine host copies of official texts. This tool is
              for private-sector employees; it is not legal or tax advice.
            </p>
          </Section>
        </div>

        <MockInterviewCTA
          title="Leaving with your gratuity? Get the next offer sooner."
          body="A voice interviewer asks the questions, follows up on your answers, and tells you what was strong and what was thin."
          questions={[
            'Why are you leaving your current job?',
            'What is your notice period, and can you join earlier?',
            'Walk me through your current CTC.',
            'Tell me about yourself.',
          ]}
        />
      </div>
    </DomainLayout>
  )
}
