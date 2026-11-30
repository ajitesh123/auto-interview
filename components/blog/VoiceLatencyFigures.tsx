import { StatRow, Figure, BarList, RangeList, Flow } from '@/components/viz'
import {
  SOURCES,
  CHECKED,
  HUMAN,
  G114,
  PRESETS,
  STAGES,
  TURN_DEFAULTS,
  MEASURED,
  MEASURED_META,
  S2S,
  COUNTS,
  total,
  type SourceId,
} from '@/data/voiceLatency'

const box = 'not-prose relative my-8 overflow-x-auto rounded-xl border border-border bg-surface'
const th = 'px-3 py-3 text-left text-caption font-semibold uppercase tracking-[0.04em] text-fg-3'
const td = 'px-3 py-3 align-top text-small text-fg-2'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const link =
  'text-signal-strong underline decoration-border-strong underline-offset-2 hover:text-fg'
const n = (v: number) => v.toLocaleString('en-US')

function Src({ id, children }: { id: SourceId; children?: React.ReactNode }) {
  return (
    <a href={SOURCES[id].url} {...ext} className={link}>
      {children ?? SOURCES[id].label}
    </a>
  )
}

/** Headline numbers. */
export function VoiceLatencyStats() {
  const twilio = PRESETS.find((p) => p.id === 'twilio-target')!
  return (
    <StatRow
      stats={[
        {
          label: 'Average gap between human turns',
          value: `${HUMAN.meanGap} ms`,
          sub: `${HUMAN.languages} languages · Stivers et al., PNAS 2009`,
          href: SOURCES.stivers.url,
        },
        {
          label: 'Gap people avoid, and read as a “no”',
          value: `${HUMAN.longGap} ms`,
          sub: 'Roberts et al. 2015; Kendrick & Torreira 2015',
          href: SOURCES.roberts.url,
        },
        {
          label: 'Twilio’s target, caller’s mouth to ear',
          value: `${n(total(twilio.budget))} ms`,
          sub: 'Cascaded agent; upper limit 1,400 ms · Nov 2025',
          href: SOURCES.twilio.url,
        },
        {
          label: 'Measured medians, 5 hosted platforms',
          value: `${n(COUNTS.measuredMinP50)}–${n(COUNTS.measuredMaxP50)} ms`,
          sub: `${n(MEASURED_META.turns)} turns on ${MEASURED_META.calls} real phone calls · OpenBenchmarks, Aug 2026`,
          href: SOURCES.openbench.url,
        },
      ]}
    />
  )
}

/** How long people take to answer each other. */
export function VoiceLatencyHumanGaps() {
  const rows = [
    { label: `${HUMAN.fastest.lang} (fastest of ${HUMAN.languages})`, value: HUMAN.fastest.ms },
    { label: `All ${HUMAN.languages} languages, mean`, value: HUMAN.meanGap, highlight: true },
    { label: `${HUMAN.slowest.lang} (slowest of ${HUMAN.languages})`, value: HUMAN.slowest.ms },
  ]
  return (
    <Figure
      label={`Conversation research · ${HUMAN.languages} languages`}
      title={`People answer in about ${HUMAN.meanGap} ms; past ${HUMAN.longGap} ms a pause starts to mean something`}
      sub="Time from the end of one person’s turn to the start of the next person’s answer"
      source={[
        { label: SOURCES.stivers.label, url: SOURCES.stivers.url },
        { label: SOURCES.roberts.label, url: SOURCES.roberts.url },
        { label: SOURCES.kendrick.label, url: SOURCES.kendrick.url },
      ]}
      note={`Gaps over ${HUMAN.longGap} ms are generally avoided (Roberts et al.) and tend to come before a “no” (Kendrick & Torreira).`}
      updated="Checked Nov 2026"
      table={{
        head: ['Who', 'Gap (ms)'],
        rows: rows.map((r) => [r.label, r.value]),
      }}
    >
      <BarList rows={rows} emphasis sort={false} format={{ suffix: ' ms' }} />
    </Figure>
  )
}

/** Two published budgets, stage by stage. */
export function VoiceLatencyBudgetTable() {
  const tw = PRESETS.find((p) => p.id === 'twilio-target')!
  const p50 = PRESETS.find((p) => p.id === 'el-p50')!
  const p95 = PRESETS.find((p) => p.id === 'el-p95')!
  const cell = (v: number) => (v ? `${n(v)}` : '—')
  return (
    <figure className="not-prose my-8">
      <div className={box} role="region" aria-label="Published latency budgets by stage">
        <table className="w-full min-w-[560px] tabular-nums">
          <thead className="bg-muted">
            <tr>
              <th scope="col" className={th}>
                Stage
              </th>
              <th scope="col" className={th}>
                Twilio target
              </th>
              <th scope="col" className={th}>
                ElevenLabs median
              </th>
              <th scope="col" className={th}>
                ElevenLabs P95
              </th>
            </tr>
          </thead>
          <tbody>
            {STAGES.filter((s) => s.id !== 'tool').map((s) => (
              <tr key={s.id} className="border-t border-border">
                <th scope="row" className={`${td} font-medium text-fg`}>
                  {s.label}
                </th>
                <td className={td}>{cell(tw.budget[s.id])}</td>
                <td className={td}>{cell(p50.budget[s.id])}</td>
                <td className={td}>{cell(p95.budget[s.id])}</td>
              </tr>
            ))}
            <tr className="border-t border-border bg-muted">
              <th scope="row" className={`${td} font-semibold text-fg`}>
                Caller hears the reply after (ms)
              </th>
              <td className={`${td} font-semibold text-fg`}>{n(total(tw.budget))}</td>
              <td className={`${td} font-semibold text-fg`}>{n(total(p50.budget))}</td>
              <td className={`${td} font-semibold text-fg`}>{n(total(p95.budget))}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-caption text-fg-3">
        Milliseconds. <Src id="twilio">Twilio</Src> publishes STT 350, LLM first token 375, TTS
        first byte 100, a platform total of 885 and a mouth-to-ear total of 1,115; we show the gaps
        between those totals as network (230) and other (60). Twilio does not split the turn wait
        out of STT. <Src id="elevenlabs">ElevenLabs</Src> calls its numbers “illustrative ranges,
        not guarantees.” Checked {CHECKED}.<span className="md:hidden"> Swipe →</span>
      </figcaption>
    </figure>
  )
}

/** The silence waits that sit in front of every reply. */
export function VoiceLatencyTurnDefaults() {
  return (
    <figure className="not-prose my-8">
      <div className={box} role="region" aria-label="Default end-of-turn waits by platform">
        <table className="w-full min-w-[560px]">
          <thead className="bg-muted">
            <tr>
              <th scope="col" className={th}>
                Platform
              </th>
              <th scope="col" className={th}>
                Default wait
              </th>
              <th scope="col" className={th}>
                Setting and what it means
              </th>
            </tr>
          </thead>
          <tbody>
            {TURN_DEFAULTS.map((t) => (
              <tr key={t.id} className="border-t border-border">
                <th scope="row" className={`${td} font-medium text-fg`}>
                  <Src id={t.src}>{t.platform}</Src>
                </th>
                <td className={`${td} whitespace-nowrap font-semibold tabular-nums text-fg`}>
                  {t.value}
                </td>
                <td className={td}>
                  <code className="text-caption">
                    {t.setting.split('.').map((part, i, arr) => (
                      <span key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <>
                            .<wbr />
                          </>
                        )}
                      </span>
                    ))}
                  </code>
                  <span className="mt-1 block">{t.note}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-caption text-fg-3">
        Read on each platform’s documentation, {CHECKED}. Defaults change between releases; check
        your own agent’s settings.<span className="md:hidden"> Swipe →</span>
      </figcaption>
    </figure>
  )
}

/** Caller-side medians and P95 for five platforms. */
export function VoiceLatencyMeasured() {
  const rows = MEASURED.map((m) => ({
    label: m.name,
    min: m.p50,
    max: m.p95,
    mid: m.p50,
    display: `${n(m.p50)} · ${n(m.p95)}`,
    note: `Median ${n(m.p50)} ms, P95 ${n(m.p95)} ms`,
  }))
  return (
    <Figure
      label={`Measured from the caller’s phone · ${MEASURED_META.calls} calls · ${n(MEASURED_META.turns)} turns`}
      title={`No hosted platform’s median was under ${n(COUNTS.measuredMinP50)} ms, and no P95 under ${n(COUNTS.measuredMinP95)} ms`}
      sub="Dot = median turn, bar end = slowest 5% (P95). Time from the caller going quiet to the agent’s first audio, read from call recordings. Line = Twilio’s 1,400 ms upper limit."
      source={[{ label: SOURCES.openbench.label, url: SOURCES.openbench.url }]}
      updated="Aug 2026"
      table={{
        head: ['Platform', 'Median (ms)', 'P95 (ms)'],
        rows: MEASURED.map((m) => [m.name, m.p50, m.p95]),
      }}
    >
      <RangeList
        rows={rows}
        domain={[0, 3000]}
        rule={{ value: 1400, label: 'Twilio upper limit' }}
        format={{ suffix: ' ms' }}
      />
    </Figure>
  )
}

/** Speech-to-speech models: time to first audio. */
export function VoiceLatencyS2S() {
  const rows = S2S.map((m) => ({ label: m.name, value: m.s, display: `${m.s.toFixed(2)} s` }))
  return (
    <Figure
      label="Speech-to-speech models · average time to first audio"
      title={`Speech-to-speech is not automatically fast: ${S2S[0].s.toFixed(2)} s to ${S2S[S2S.length - 1].s.toFixed(2)} s`}
      sub="Model only, measured by Artificial Analysis through each vendor’s API. Thinking settings (High) add seconds."
      source={[{ label: SOURCES.aaS2S.label, url: SOURCES.aaS2S.url }]}
      updated="Jun 2026"
      table={{ head: ['Model', 'Seconds'], rows: S2S.map((m) => [m.name, m.s]) }}
    >
      <BarList rows={rows} sort={false} />
    </Figure>
  )
}

/** How to measure latency the way a caller feels it. */
export function VoiceLatencyMeasureFlow() {
  return (
    <Flow
      label="Measure it the way the caller hears it"
      steps={[
        {
          title: 'Call from a real phone',
          body: 'Use the same carrier and region as your callers, not the browser test pane.',
        },
        {
          title: 'Record both sides in stereo',
          body: 'Caller on one channel, agent on the other, so each voice can be timed alone.',
        },
        {
          title: 'Time the silence',
          body: 'From the caller’s last sound to the agent’s first sound, for every turn.',
        },
        {
          title: 'Report median and P95',
          body: '100+ turns for a median, 300+ for a P95; the slow 5% is what callers remember.',
        },
        {
          title: 'Split it by stage',
          body: 'Compare with your platform’s per-stage log to see which stage to fix.',
        },
      ]}
    />
  )
}

export const VOICE_LATENCY_G114 = G114
