import { Figure, BarList, StatRow, Flow } from '@/components/viz'
import {
  ADVICE,
  LATENCY_CLAIMS,
  HUMAN_GAP_MS,
  TOOLS,
  SCENARIOS,
  KIND_LABEL,
  TAU_VOICE,
  RETELL_EXAMPLE,
  WORKED,
  COUNTS,
  CHECKED,
  SOURCES,
  TARGETS,
  upperBound,
  cleanRunsNeeded,
  plan,
  pct,
  usd,
} from '@/data/voiceAgentTesting'

const tableWrap = 'overflow-x-auto rounded-xl border border-border bg-surface relative'
const link =
  'text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
const kicker = 'font-mono text-caption uppercase tracking-[0.06em]'

const counted = ADVICE.filter((a) => a.calls > 0)

/** Headline numbers, all computed. */
export function VoiceTestStats() {
  const forty = upperBound(40, 0)
  return (
    <StatRow
      stats={[
        {
          label: 'Clean test runs needed to show a failure rate is 5% or less',
          value: String(cleanRunsNeeded(0.05)),
          sub: 'per scenario, every run passing, one-sided 95% confidence (exact binomial; the “rule of three” gives 60)',
          href: SOURCES.ruleOfThree.url,
        },
        {
          label: '40 clean test calls only rule out failure rates above',
          value: pct(forty),
          sub: 'the top of the most common “25 to 40 calls” advice',
        },
        {
          label: 'Task success voice agents keep versus text agents (authors’ figure)',
          value: `${Math.round(TAU_VOICE.kept[0] * 100)}–${pct(TAU_VOICE.kept[1], 0)}`,
          sub: `τ-Voice, ${TAU_VOICE.tasks} tasks, Mar 2026: text ${pct(TAU_VOICE.text, 0)}; voice ${pct(
            TAU_VOICE.voiceClean[0],
            0
          )}–${pct(TAU_VOICE.voiceClean[1], 0)} clean, ${pct(TAU_VOICE.voiceNoisy[0], 0)}–${pct(
            TAU_VOICE.voiceNoisy[1],
            0
          )} with noise and accents`,
          href: SOURCES.tauVoice.url,
        },
      ]}
    />
  )
}

/** What the call counts in other guides actually prove. */
export function CallCountFigure() {
  return (
    <Figure
      label="If every test call passes · what you can rule out · one-sided 95% confidence"
      title={`The usual advice of 20–40 test calls cannot rule out an agent that fails 1 call in ${Math.round(
        1 / upperBound(40, 0)
      )}`}
      sub="Each bar is the highest failure rate still consistent with a perfect run of that many test calls. Lower is better."
      source={[
        ...counted.map((a) => ({ label: a.who, url: a.url })),
        { label: 'Maths: exact binomial bound', url: SOURCES.ruleOfThree.url },
      ]}
      updated={CHECKED}
      table={{
        head: ['Advice', 'What they said', 'Test calls', 'Failure rate still possible'],
        rows: counted.map((a) => [a.who, a.said, a.calls, pct(upperBound(a.calls, 0))]),
      }}
    >
      <BarList
        rows={counted.map((a) => ({
          label: `${a.calls} calls · ${a.who.replace(/ \(.*\)$/, '')}`,
          value: Math.round(upperBound(a.calls, 0) * 1000) / 10,
          display: pct(upperBound(a.calls, 0)),
          note: a.said,
        }))}
        format={{ suffix: '%' }}
        sort={false}
      />
    </Figure>
  )
}

/** Runs needed per target. */
export function RunsNeededTable() {
  return (
    <div className={`not-prose my-6 ${tableWrap}`}>
      <table className="w-full text-left text-small">
        <caption className="sr-only">
          Clean runs needed per failure-rate target, one-sided 95% confidence
        </caption>
        <thead className="bg-muted text-fg-2">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              You want to show failures are at most
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Clean runs needed
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              If you ship with 1 unfixed failure
            </th>
          </tr>
        </thead>
        <tbody>
          {TARGETS.map((t) => {
            let n1 = 2
            while (upperBound(n1, 1) > t) n1++
            return (
              <tr key={t} className="border-t border-border">
                <th scope="row" className="px-4 py-3 font-semibold text-fg">
                  1 in {Math.round(1 / t)} ({pct(t, 0)})
                </th>
                <td className="px-4 py-3 tabular-nums text-fg">{cleanRunsNeeded(t)}</td>
                <td className="px-4 py-3 tabular-nums text-fg-2">{n1} runs</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Vendors' "good latency" numbers next to the human gap. */
export function LatencyClaimsFigure() {
  const rows = [
    {
      label: 'People in conversation (mean gap)',
      value: HUMAN_GAP_MS,
      display: `${HUMAN_GAP_MS} ms`,
      note: 'Stivers et al. 2009, 10 languages',
      highlight: true,
    },
    ...LATENCY_CLAIMS.map((c) => ({
      label: `${c.who} · ${c.metric}`,
      value: c.ms,
      display: c.ms >= 1000 ? `${c.ms / 1000} s` : `${c.ms} ms`,
      note: c.quote,
    })),
  ]
  return (
    <Figure
      label={`What counts as “good” latency · ms · read ${CHECKED}`}
      title={`Vendors’ pass lines run from 400 ms to 2 s. People answer in about ${HUMAN_GAP_MS} ms.`}
      sub="The vendors measure different things (first audio, P95 turn, a load-test turn), so write down which number your test reports before you pick a line."
      source={[
        { label: SOURCES.stivers.label, url: SOURCES.stivers.url },
        ...LATENCY_CLAIMS.map((c) => ({ label: c.who, url: c.url })),
      ]}
      updated={CHECKED}
      table={{
        head: ['Who', 'Metric', 'Pass line', 'As written'],
        rows: [
          [
            'People (Stivers 2009)',
            'mean response gap',
            `${HUMAN_GAP_MS} ms`,
            '“The mean response offset for the full dataset is +208 ms”',
          ],
          ...LATENCY_CLAIMS.map((c) => [c.who, c.metric, `${c.ms} ms`, c.quote]),
        ],
      }}
    >
      <BarList rows={rows} format={{ suffix: ' ms' }} sort={false} emphasis />
    </Figure>
  )
}

/** The order to run tests in. */
export function TestStagesFlow() {
  return (
    <Flow
      label="Where each test runs"
      steps={[
        {
          title: 'Text simulations',
          body: 'On every prompt or tool change. Cheap, fast, catches logic and policy breaks.',
        },
        {
          title: 'Audio simulations',
          body: 'Nightly or before release. Real STT and TTS: catches barge-in, names, numbers, noise.',
        },
        {
          title: 'Real phone calls',
          body: 'Your team on real phones and networks, your callers’ accents. Catches the line itself.',
        },
        {
          title: 'Staged rollout',
          body: 'A slice of live traffic first (Retell’s example: 10% → 50% → 100%), humans reviewing.',
        },
        {
          title: 'Monitor every call',
          body: 'Score live calls on the same checks; turn each failure into a new test.',
        },
      ]}
    />
  )
}

/** The scenario checklist. */
export function ScenarioChecklist() {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-3">
        <span className={`${kicker} text-signal-strong`}>
          {COUNTS.scenarios} scenarios · {COUNTS.must} in every plan
        </span>
        <span className="mt-1 block text-small text-fg-3">
          Pass rules are our suggestions; tighten them for your use case.
        </span>
      </figcaption>
      <ol className="space-y-3">
        {SCENARIOS.map((s, i) => (
          <li key={s.id} className="rounded-xl border border-border bg-surface p-4 text-small">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-caption tabular-nums text-fg-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-body font-semibold text-fg">{s.name}</span>
              <span className={`${kicker} ${s.must ? 'text-signal-strong' : 'text-fg-3'}`}>
                {s.must ? 'Every plan' : 'If it applies'}
              </span>
            </div>
            <p className="mt-2 text-fg-2">
              <span className="font-medium text-fg">Try: </span>
              {s.how}
            </p>
            <p className="mt-1 text-fg-2">
              <span className="font-medium text-fg">Passes if: </span>
              {s.pass}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  )
}

/** All testing tools, priced as written. */
export function VoiceTestToolsTable() {
  return (
    <figure className="not-prose my-8">
      <ul className="space-y-3 md:hidden">
        {TOOLS.map((t) => (
          <li key={t.id} className="rounded-xl border border-border bg-surface p-4 text-small">
            <a href={t.url} className={`text-body font-semibold ${link}`}>
              {t.name}
            </a>
            <p className={`${kicker} mt-1 text-fg-3`}>{KIND_LABEL[t.kind]}</p>
            <dl className="mt-2 space-y-2">
              <div>
                <dt className={`${kicker} text-signal-strong`}>Price as written</dt>
                <dd className="text-fg">{t.price}</dd>
              </div>
              <div>
                <dt className={`${kicker} text-fg-3`}>Free start</dt>
                <dd className="text-fg-2">{t.start}</dd>
              </div>
              <div>
                <dt className={`${kicker} text-fg-3`}>How tests run</dt>
                <dd className="text-fg-2">{t.runs}</dd>
              </div>
              <div>
                <dt className={`${kicker} text-fg-3`}>What it tests</dt>
                <dd className="text-fg-2">{t.does}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div
        role="region"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-label="Voice agent testing tools compared"
        className={`hidden md:block ${tableWrap}`}
      >
        <table className="w-full text-left text-small">
          <thead className="bg-muted text-fg-2">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                Tool
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Price as written
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                How tests run
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                What it tests
              </th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map((t) => (
              <tr key={t.id} className="border-t border-border align-top">
                <th scope="row" className="px-4 py-3 font-semibold text-fg">
                  <a href={t.url} className={link}>
                    {t.name}
                  </a>
                  <span className={`${kicker} mt-1 block font-normal text-fg-3`}>
                    {KIND_LABEL[t.kind]}
                  </span>
                </th>
                <td className="px-4 py-3 text-fg">
                  {t.price}
                  <span className="mt-1 block text-fg-3">Free start: {t.start}</span>
                </td>
                <td className="px-4 py-3 text-fg-2">{t.runs}</td>
                <td className="px-4 py-3 text-fg-2">{t.does}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-caption text-fg-3">
        Read on each tool’s own pricing or docs page, {CHECKED}. “Not stated” means the page we read
        did not say. {COUNTS.dedicated} testing platforms, {COUNTS.builtIn} built into voice
        platforms, {COUNTS.open} open-source frameworks.
      </figcaption>
    </figure>
  )
}

/** The worked budget, computed. */
export function WorkedTestBudget() {
  const p = plan(WORKED)
  const r = RETELL_EXAMPLE
  return (
    <div className="not-prose my-6 rounded-xl border border-border bg-surface p-4 text-small md:p-5">
      <p className={`${kicker} text-signal-strong`}>Worked example</p>
      <ul className="mt-2 space-y-1 text-fg-2">
        <li>
          {WORKED.scenarios} critical scenarios × {p.perScenario} clean runs each (target: at most{' '}
          {pct(WORKED.target, 0)} failures) ={' '}
          <span className="font-semibold text-fg">{p.calls} test calls</span>
        </li>
        <li>
          × {WORKED.minutes} minutes a call = {p.minutes.toLocaleString('en-US')} minutes
        </li>
        <li>
          Testing tool at {usd(WORKED.toolPerMin)}/min (Roark pay-as-you-go simulation, before its
          per-metric and transcription fees) = {usd(p.costTool)}; your agent’s own minutes at{' '}
          {usd(WORKED.agentPerMin)}/min (an example rate) = {usd(p.costAgent)}
        </li>
        <li>
          <span className="font-semibold text-fg">Total ≈ {usd(p.cost)}</span> or more for a
          pre-launch run you can defend with a number.
        </li>
      </ul>
      <p className="mt-3 text-fg-3">
        Repeat runs matter: in Retell’s own example, {r.runsPassed} of {r.scenarios * r.runs} runs
        passed ({pct(r.runsPassed / (r.scenarios * r.runs))}) but only {r.scenariosPassedAll} of{' '}
        {r.scenarios} scenarios passed all {r.runs} times ({pct(r.scenariosPassedAll / r.scenarios)}
        ).
      </p>
    </div>
  )
}
