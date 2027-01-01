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
  type Inputs,
  inr,
  SAMPLE,
  SOURCES as S,
  wages,
} from '@/data/gratuity/engine'

const PAGE_URL = 'https://www.autointerviewai.com/gratuity-calculator'
const UPDATED = '2026-11-30'
const TITLE = 'Gratuity Calculator 2026: New Labour Code Wages, Tax'
const DESC =
  'Gratuity under India’s Labour Codes: last wages ÷ 26 × 15 × years, on the new 50% wage rule. See old vs new, fixed-term pay after 1 year, the tax-free part and your claim email.'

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

// The tool sits right under the hero: a short heading, the tool, then how it works.
function ToolSection({
  id,
  meta,
  title,
  intro,
  children,
}: {
  id: string
  meta: string
  title: string
  intro: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28">
      <h2 id={`${id}-t`} className="text-h3 font-bold tracking-[-0.01em] text-fg">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
      <p className="mt-4 max-w-3xl text-small text-fg-2">
        <span className="font-semibold text-fg">{meta}.</span> {intro}
      </p>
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
  { id: 'changed', label: 'What changed' },
  { id: 'how-much', label: 'How much more' },
  { id: 'eligibility', label: 'Who qualifies' },
  { id: 'tax', label: 'Tax' },
  { id: 'claim', label: 'How to claim' },
  { id: 'faq', label: 'FAQ' },
]

export default function GratuityCalculatorPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Gratuity Calculator (India Labour Codes)',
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

        {/* ---------- Hero: one promise, three chips, then the tool ---------- */}
        <div className={`${container} pb-6 pt-8 md:pt-12`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">Gratuity calculator</span>
          </nav>

          <header className="mt-3 max-w-3xl">
            <p className={`${kicker} text-signal`}>
              Labour Codes in force 21 Nov 2025 · Updated 30 Nov 2026
            </p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Gratuity calculator
            </h1>
            <p className="mt-3 text-body-lg text-fg-2">
              Enter your pay and dates. See your gratuity under the new Labour Codes.
            </p>
            <Promises items={['Free tool', 'Saved on your device', 'No AI']} />
          </header>
        </div>

        {/* ---------- The tool ---------- */}
        <div className={container}>
          <ToolSection
            id="calculator"
            meta="The calculator · about 1 minute"
            title="Your gratuity, old rule vs Labour Code"
            intro="An example loads first. Put in your dates and your payslip; the result, the working and the tax-free part update as you type, and are saved on this device."
          >
            <GratuityCalculator />
          </ToolSection>
        </div>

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
          {/* ---------- In short ---------- */}
          <section aria-label="In short" className="grid items-start gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="lc-rules-wrap">
                <div className={`${kicker} text-signal-ink`}>In short</div>
                <p className="mt-3 max-w-prose text-body text-fg-2">
                  Gratuity is your last monthly wages ÷ 26 × 15 for every year of service, and a
                  final part-year over six months counts as a full year. Since 21 Nov 2025 the
                  Labour Codes count far more of your pay as “wages” (at least half of it), so most
                  calculators that use basic + DA show too little.
                </p>
                <ul className="lc-rules mt-3">
                  <li>
                    <strong className="font-semibold">Formula:</strong> wages ÷ 26 × 15 × years; a
                    part-year over 6 months counts as a year. Ceiling ₹20 lakh.
                  </li>
                  <li>
                    <strong className="font-semibold">Wages since 21 Nov 2025:</strong> basic + DA +
                    non-excluded allowances, and never less than half your total pay (employer PF
                    included in the total, gratuity and ESI left out).
                  </li>
                  <li>
                    <strong className="font-semibold">Who qualifies:</strong> 5 years’ service;
                    fixed-term staff after 1 year; no minimum on death or disablement.
                  </li>
                  <li>
                    <strong className="font-semibold">Tax:</strong> until CBDT aligns the rule, only
                    the basic + DA amount is surely tax-free; in our example {inr(R.taxable)} of{' '}
                    {inr(R.amount)} may be taxed.
                  </li>
                </ul>
              </div>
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
          </section>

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

          <Section
            id="eligibility"
            meta="Eligibility · s.53(1) and s.54"
            title="Five years, one year, or none at all"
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
          </Section>

          <Section
            id="tax"
            meta="Income-tax Act, 2025 · s.19 · from 1 Apr 2026"
            title={`In our example, ${inr(R.taxable)} of the gratuity may be taxed`}
            intro="The tax law did not move with the Labour Codes. Its exemption still points at the old Act’s basic + DA formula."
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
            title="How to claim, and what to do if they don’t pay"
            intro="The deadlines are short on both sides. Keep everything in writing."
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
