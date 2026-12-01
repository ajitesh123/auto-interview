import { Figure, BarList, StatRow } from '@/components/viz'
import {
  VENDORS,
  BUILT_IN,
  FLAT,
  UNPUBLISHED,
  CHECKED,
  CRM_ENTRY,
  COACH_ENTRY,
  BOT_FREE_ONLY,
  BOTH,
  EXAMPLE,
  quoteAll,
  builtInYear,
  money,
  type Plan,
  type Vendor,
} from '@/data/paidMeetingAssistants'

const tableWrap = 'overflow-x-auto rounded-xl border border-border bg-surface'
const link =
  'text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
const kicker = 'font-mono text-caption uppercase tracking-[0.06em]'

const CAPTURE_LABEL: Record<Vendor['capture'], string> = {
  bot: 'Bot',
  botfree: 'No bot',
  both: 'Bot or no bot',
  unknown: 'Not stated',
}

const price = (p: Plan) => {
  const a = p.annual === null ? null : `${money(p.annual)} yearly`
  const m = p.monthly === null ? null : `${money(p.monthly)} monthly`
  if (p.unlabeled && p.annual === p.monthly)
    return `${money(p.annual as number)} (billing not stated)`
  return [a, m].filter(Boolean).join(' · ') + (p.minSeats ? ` · ${p.minSeats}-seat minimum` : '')
}

const crmLo = CRM_ENTRY[0]
const crmHi = CRM_ENTRY[CRM_ENTRY.length - 1]

/** Headline counts, computed from the data. */
export function PaidMeetingStats() {
  return (
    <StatRow
      stats={[
        {
          label: 'Paid AI meeting assistants priced on their own pages',
          value: String(VENDORS.length),
          sub: `${CHECKED}, plus 3 built into Zoom, Meet and Teams`,
        },
        {
          label: 'Cheapest seat with CRM sync, billed yearly',
          value: `${money(crmLo.price)}–${money(crmHi.price)}`,
          sub: `${crmLo.vendor.name} ${crmLo.plan.name} to ${crmHi.vendor.name} ${crmHi.plan.name}, per user a month`,
        },
        {
          label: 'Record without a bot joining the call',
          value: `${BOT_FREE_ONLY.length + BOTH.length} of ${VENDORS.length}`,
          sub: `${BOT_FREE_ONLY.length} never use a bot; ${BOTH.length} let you choose`,
        },
      ]}
    />
  )
}

/** Entry price per seat for CRM sync. */
export function CrmEntryFigure() {
  const ratio = Math.round((crmHi.price / crmLo.price) * 10) / 10
  return (
    <Figure
      label={`Cheapest plan with CRM sync · USD per user a month, billed yearly · read ${CHECKED}`}
      title={`Getting meeting notes into your CRM costs ${money(crmLo.price)} to ${money(crmHi.price)} a seat: a ${ratio}× spread for the same basic job`}
      sub={`List prices on each vendor’s own page. Not shown: ${VENDORS.filter(
        (v) => !CRM_ENTRY.some((c) => c.vendor.id === v.id)
      )
        .map((v) => v.name)
        .join(
          ', '
        )} (no CRM named on a published plan). Some cards do not label which price is yearly; see the table.`}
      source={CRM_ENTRY.map((c) => ({ label: c.vendor.name, url: c.vendor.url }))}
      updated={CHECKED}
      table={{
        head: ['Tool', 'Plan', 'USD a seat a month (yearly)', 'CRMs named'],
        rows: CRM_ENTRY.map((c) => [c.vendor.name, c.plan.name, money(c.price), c.vendor.crmNames]),
      }}
    >
      <BarList
        rows={CRM_ENTRY.map((c) => ({
          label: `${c.vendor.name} · ${c.plan.name}`,
          value: c.price,
          display: money(c.price),
          note: c.vendor.crmNames,
          href: c.vendor.url,
        }))}
        max={crmHi.price}
      />
    </Figure>
  )
}

/** Plans that score calls. */
export function CoachingFigure() {
  return (
    <Figure
      label={`Cheapest published plan with call scoring or coaching · USD per user a month, billed yearly · read ${CHECKED}`}
      title={`Only ${COACH_ENTRY.length} of ${VENDORS.length} publish a price for call coaching; it starts at ${money(COACH_ENTRY[0].price)} a seat`}
      sub="Coaching here means scorecards or call scoring the vendor names on that plan. Gong and Clari Copilot coach too but publish no price."
      source={COACH_ENTRY.map((c) => ({ label: c.vendor.name, url: c.vendor.url }))}
      updated={CHECKED}
      table={{
        head: ['Tool', 'Plan', 'USD a seat a month (yearly)'],
        rows: COACH_ENTRY.map((c) => [c.vendor.name, c.plan.name, money(c.price)]),
      }}
    >
      <BarList
        rows={COACH_ENTRY.map((c) => ({
          label: `${c.vendor.name} · ${c.plan.name}`,
          value: c.price,
          display: money(c.price),
          href: c.vendor.url,
        }))}
        max={COACH_ENTRY[COACH_ENTRY.length - 1].price}
      />
    </Figure>
  )
}

/** Every vendor, one row each. Cards under md, table above. */
export function PaidMeetingTable() {
  return (
    <figure className="not-prose my-8">
      <ul className="space-y-3 md:hidden">
        {VENDORS.map((v) => (
          <li key={v.id} className="rounded-xl border border-border bg-surface p-4 text-small">
            <a href={v.url} className={`text-body font-semibold ${link}`}>
              {v.name}
            </a>
            <p className={`${kicker} mt-1 text-fg-3`}>{CAPTURE_LABEL[v.capture]}</p>
            <dl className="mt-2 space-y-2">
              {v.plans.map((p) => (
                <div key={p.name}>
                  <dt className={`${kicker} text-signal-strong`}>{p.name}</dt>
                  <dd className="text-fg">
                    {price(p)}
                    {p.cap && <span className="block text-fg-3">{p.cap}</span>}
                  </dd>
                </div>
              ))}
              <div>
                <dt className={`${kicker} text-fg-3`}>CRM · security</dt>
                <dd className="text-fg-2">
                  {v.crmNames} · {v.security}
                </dd>
              </div>
              {v.watch && (
                <div>
                  <dt className={`${kicker} text-fg-3`}>Watch for</dt>
                  <dd className="text-fg-2">{v.watch}</dd>
                </div>
              )}
            </dl>
          </li>
        ))}
      </ul>
      <div
        role="region"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-label="Paid AI meeting assistants compared"
        className={`hidden md:block ${tableWrap}`}
      >
        <table className="w-full text-left text-small">
          <thead className="bg-muted text-fg-2">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                Tool
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Paid plans (USD per user a month)
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Capture
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                CRM
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Security
              </th>
            </tr>
          </thead>
          <tbody>
            {VENDORS.map((v) => (
              <tr key={v.id} className="border-t border-border align-top">
                <th scope="row" className="px-4 py-3 font-semibold text-fg">
                  <a href={v.url} className={link}>
                    {v.name}
                  </a>
                  {v.also?.map((a) => (
                    <a
                      key={a.url}
                      href={a.url}
                      className={`mt-1 block text-caption font-normal ${link}`}
                    >
                      {a.label}
                    </a>
                  ))}
                </th>
                <td className="px-4 py-3 text-fg">
                  <ul className="space-y-1">
                    {v.plans.map((p) => (
                      <li key={p.name}>
                        <span className="font-medium">{p.name}:</span> {price(p)}
                        {p.cap && <span className="block text-caption text-fg-3">{p.cap}</span>}
                      </li>
                    ))}
                  </ul>
                  {v.watch && <span className="mt-1 block text-caption text-fg-3">{v.watch}</span>}
                </td>
                <td className="px-4 py-3 text-fg-2">
                  <span className="font-medium text-fg">{CAPTURE_LABEL[v.capture]}</span>
                  <span className="block">{v.captureNote}</span>
                </td>
                <td className="px-4 py-3 text-fg-2">{v.crmNames}</td>
                <td className="px-4 py-3 text-fg-2">{v.security}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-caption text-fg-3">
        Read on each vendor&apos;s own pricing or help page on {CHECKED} and re-opened the same day;
        each name links to it. List prices in USD; promotions noted, not used. In no order of merit:
        this is not a ranking of note quality. Not per seat:{' '}
        <a href={FLAT.url} className={link}>
          {FLAT.name}
        </a>{' '}
        ({FLAT.text}) No public price:{' '}
        {UNPUBLISHED.map((u, i) => (
          <span key={u.name}>
            {i > 0 && '; '}
            <a href={u.url} className={link}>
              {u.name}
            </a>{' '}
            ({u.text})
          </span>
        ))}
        .
      </figcaption>
    </figure>
  )
}

/** Built into Zoom, Meet and Teams. */
export function BuiltInTable() {
  return (
    <figure className="not-prose my-8">
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {BUILT_IN.map((b) => (
          <li key={b.id} className="rounded-xl border border-border bg-surface p-4 text-small">
            <a href={b.url} className={`font-semibold ${link}`}>
              {b.name}
            </a>
            <p className={`${kicker} mt-2 text-signal-strong`}>{b.addOnNote}</p>
            <p className="mt-1 text-fg">{b.includedWith}</p>
            <p className="mt-2 text-fg-2">{b.extra}</p>
            {b.promo && <p className="mt-2 text-caption text-fg-3">{b.promo}</p>}
            {b.also?.map((a) => (
              <a key={a.url} href={a.url} className={`mt-1 block text-caption ${link}`}>
                {a.label}
              </a>
            ))}
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 text-caption text-fg-3">
        Read on Zoom, Google and Microsoft&apos;s own pages on {CHECKED}. USD list prices, per user
        a month.
      </figcaption>
    </figure>
  )
}

/** The worked example, computed on the server so the numbers are in the HTML. */
export function PaidMeetingExample() {
  const { fit } = quoteAll(EXAMPLE)
  const top = fit.slice(0, 5)
  const last = fit[fit.length - 1]
  return (
    <figure className="not-prose my-8 rounded-2xl border border-border bg-surface p-4 md:p-6">
      <p className={`${kicker} text-signal-strong`}>Worked example</p>
      <p className="mt-1 text-body font-semibold text-fg">
        A {EXAMPLE.seats}-person sales team, billed yearly, notes synced to the CRM, a bot is fine:{' '}
        {fit.length} tools fit, from {money(fit[0].year as number)} to {money(last.year as number)}{' '}
        a year
      </p>
      <div
        role="region"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-label="Worked example costs"
        className={`mt-4 ${tableWrap}`}
      >
        <table className="w-full text-left text-small">
          <thead className="bg-muted text-fg-2">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">
                Tool and plan
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Seat a month
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                × seats × 12
              </th>
            </tr>
          </thead>
          <tbody>
            {top.map((q) => (
              <tr key={q.vendor.id} className="border-t border-border">
                <th scope="row" className="px-3 py-2 font-medium text-fg">
                  {q.vendor.name} {q.plan?.name}
                  {q.plan?.cap && (
                    <span className="block text-caption font-normal text-fg-3">{q.plan.cap}</span>
                  )}
                </th>
                <td className="px-3 py-2 text-fg-2">{money(q.perSeat as number)}</td>
                <td className="px-3 py-2 font-semibold text-fg">{money(q.year as number)}</td>
              </tr>
            ))}
            {BUILT_IN.map((b) => (
              <tr key={b.id} className="border-t border-border bg-muted/40">
                <th scope="row" className="px-3 py-2 font-medium text-fg">
                  {b.name}
                  <span className="block text-caption font-normal text-fg-3">
                    if you already use{' '}
                    {b.id === 'zoom'
                      ? 'paid Zoom'
                      : b.id === 'meet'
                        ? 'Workspace Starter'
                        : 'Microsoft 365 with Teams'}
                  </span>
                </th>
                <td className="px-3 py-2 text-fg-2">{money(b.addOn)}</td>
                <td className="px-3 py-2 font-semibold text-fg">
                  {money(builtInYear(b, EXAMPLE.seats))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-caption text-fg-3">
        List prices read {CHECKED}. Built-in options do not sync notes to a CRM by themselves.
        Change the inputs in the cost tool below.
      </figcaption>
    </figure>
  )
}
