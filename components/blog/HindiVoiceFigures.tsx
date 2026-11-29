import { StatRow, Figure, BarList, RangeList, Flow } from '@/components/viz'
import {
  SOURCES,
  CHECKED,
  FX_DEFAULT,
  LANGS,
  PLATFORMS,
  ENGINES,
  VOI_HINDI,
  BRIDGE_ALL,
  PHONE_GAP,
  FACTS,
  COUNTS,
  WORKED_MINUTES,
  inr,
  inrRange,
  type Platform,
  type Tri,
} from '@/data/hindiVoiceAi'

const box = 'not-prose relative my-8 overflow-x-auto rounded-xl border border-border bg-surface'
const th = 'px-3 py-3 text-left text-caption font-semibold uppercase tracking-[0.04em] text-fg-3'
const td = 'px-3 py-3 align-top text-small text-fg-2'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const link =
  'text-signal-strong underline decoration-border-strong underline-offset-2 hover:text-fg'

const TRI: Record<Tri, string> = {
  yes: 'Yes',
  partial: 'Partly',
  no: 'No',
  'not stated': 'Not stated',
}

function Src({ id, children }: { id: keyof typeof SOURCES; children?: React.ReactNode }) {
  return (
    <a href={SOURCES[id].url} {...ext} className={link}>
      {children ?? SOURCES[id].label}
    </a>
  )
}

const SCOPE: Record<Platform['langScope'], string> = {
  agent: 'Agents',
  voices: 'Voices only',
  speech: 'Speech models',
}

const coversText = (p: Platform) =>
  p.covers === 'all'
    ? 'Speech + LLM + platform'
    : p.covers === 'speech'
      ? 'Speech + platform; LLM billed by usage'
      : p.covers === 'fee'
        ? 'Platform fee only; speech and LLM extra'
        : 'Quote only'

/** Headline numbers. */
export function HindiVoiceStats() {
  return (
    <StatRow
      stats={[
        {
          label: 'Platforms checked on their own pages',
          value: String(COUNTS.platforms),
          sub: `Languages, prices and hosting, read ${CHECKED}`,
        },
        {
          label: 'Publish a price you can compute from',
          value: `${COUNTS.published} of ${COUNTS.platforms}`,
          sub: `${COUNTS.allIn} include speech and the LLM; the rest are quote-only or contracts`,
        },
        {
          label: 'Best Hindi phone-call error rate',
          value: `${VOI_HINDI[0].value}%`,
          sub: `${VOI_HINDI[0].label}; worst of ${VOI_HINDI.length}: ${VOI_HINDI[VOI_HINDI.length - 1].value}% · Voice of India, Aug 2026`,
          href: SOURCES.voiceOfIndia.url,
        },
        {
          label: 'Indians outside the Hindi language group',
          value: `${(100 - FACTS.hindiMotherTonguePct).toFixed(1)}%`,
          sub: `Hindi group (incl. Bhojpuri, Rajasthani): ${FACTS.hindiMotherTonguePct}% · Census 2011`,
          href: SOURCES.census.url,
        },
      ]}
    />
  )
}

/** Platforms × Indian languages the vendor names. */
export function HindiVoiceLangMatrix() {
  return (
    <div className={box}>
      <table className="w-full min-w-[66rem] border-collapse">
        <caption className="px-4 pt-4 text-left text-small text-fg-2">
          Indian languages each platform names on its own pages ({CHECKED}). ✓ = named. A blank
          means not named, which is not the same as &quot;does not work&quot;: test it. &quot;Voices
          only&quot; means the list is for the vendor&apos;s text-to-speech voices, not its full
          agent.
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th className={`${th} sticky left-0 z-10 bg-surface`}>Platform</th>
            <th className={th}>List covers</th>
            {LANGS.map((l) => (
              <th key={l.id} className={`${th} text-center`}>
                {l.name}
              </th>
            ))}
            <th className={th}>Notes</th>
          </tr>
        </thead>
        <tbody>
          {PLATFORMS.map((p) => (
            <tr key={p.id} className={`border-b border-border ${p.ours ? 'bg-muted' : ''}`}>
              <td
                className={`${td} sticky left-0 z-10 font-medium text-fg ${p.ours ? 'bg-muted' : 'bg-surface'}`}
              >
                <a href={SOURCES[p.langSrc].url} {...ext} className={link}>
                  {p.name}
                </a>
              </td>
              <td className={`${td} text-caption`}>{SCOPE[p.langScope]}</td>
              {LANGS.map((l) => (
                <td key={l.id} className={`${td} text-center`}>
                  {p.langs.includes(l.id) ? (
                    <>
                      <span aria-hidden="true" className="font-semibold text-signal-strong">
                        ✓
                      </span>
                      <span className="sr-only">named</span>
                    </>
                  ) : (
                    <span className="sr-only">not named</span>
                  )}
                </td>
              ))}
              <td className={`${td} min-w-[16rem] text-caption`}>
                {[p.unnamedExtra, p.langNote].filter(Boolean).join('. ') || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Hindi phone-call accuracy, independent benchmark. */
export function HindiVoiceAccuracy() {
  return (
    <Figure
      label="Hindi word error rate on real phone calls · lower is better"
      title={`On unscripted Hindi phone audio, the best engine got ${VOI_HINDI[0].value} words in 100 wrong and the weakest of ${VOI_HINDI.length} got ${VOI_HINDI[VOI_HINDI.length - 1].value}`}
      sub={`${FACTS.voiHours} hours of telephone speech from ${FACTS.voiSpeakers.toLocaleString('en-IN')} speakers in ${FACTS.voiLangs} languages. Scored as OI-WER (errors that change meaning). Published by JoshTalks as a draft on a subdomain named "elevenlabsreport"; who paid for it is not stated.`}
      source={[{ label: SOURCES.voiceOfIndia.label, url: SOURCES.voiceOfIndia.url }]}
      updated="Aug 2026"
      table={{
        head: ['Speech-to-text model', 'Hindi OI-WER (%)'],
        rows: VOI_HINDI.map((r) => [r.label, r.value]),
      }}
    >
      <BarList
        rows={VOI_HINDI.map((r, i) => ({
          ...r,
          display: `${r.value.toFixed(1)}%`,
          highlight: i === 0,
        }))}
        sort={false}
      />
    </Figure>
  )
}

/** Two 2026 benchmarks rank the same engines differently. */
export function HindiVoiceBenchmarksDisagree() {
  const shared = ['Sarvam Saaras v3', 'ElevenLabs Scribe v2', 'Deepgram Nova 3']
  const bridgeName: Record<string, string> = {
    'Deepgram Nova 3': 'Deepgram Nova-3',
  }
  return (
    <div className={box}>
      <table className="w-full min-w-[34rem] border-collapse">
        <caption className="px-4 pt-4 text-left text-small text-fg-2">
          Same three engines, two 2026 benchmarks. Word error rate in %, lower is better.
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th className={th}>Engine</th>
            <th className={th}>
              <Src id="voiceOfIndia">Voice of India</Src>: Hindi phone calls
            </th>
            <th className={th}>
              <Src id="bridge">BRIDGE</Src>: mean of 17+ languages
            </th>
          </tr>
        </thead>
        <tbody>
          {shared.map((name) => {
            const v = VOI_HINDI.find((r) => r.label === name)
            const b = BRIDGE_ALL.find((r) => r.label === (bridgeName[name] ?? name))
            return (
              <tr key={name} className="border-b border-border">
                <td className={`${td} font-medium text-fg`}>{name}</td>
                <td className={td}>{v ? `${v.value}%` : '—'}</td>
                <td className={td}>{b ? `${b.value}%` : '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="px-4 pb-4 text-caption text-fg-3">
        The tests differ (Hindi only vs many languages; meaning errors vs all errors), so neither is
        wrong. The lesson: an engine&apos;s rank depends on the audio. Score vendors on your own
        recorded calls.
      </p>
    </div>
  )
}

/** Phone audio vs read speech. */
export function HindiVoicePhoneGap() {
  const rows = PHONE_GAP.map((r) => ({ ...r, x: r.phone / r.clean }))
  const lo = Math.min(...rows.map((r) => r.x)).toFixed(1)
  const hi = Math.max(...rows.map((r) => r.x)).toFixed(1)
  return (
    <Figure
      label="Hindi word error rate, read speech vs phone-quality audio"
      title={`Phone-quality Hindi audio had ${lo} to ${hi} times the errors of clean read speech`}
      sub="AI4Bharat's Vistaar benchmark (2023) tested the same models on Kathbath (read speech) and Gram Vaani (low-quality phone recordings). Engines have improved since; the gap between a demo and a real call has not gone away."
      source={[{ label: SOURCES.vistaar.label, url: SOURCES.vistaar.url }]}
      updated="2023"
      table={{
        head: ['Model', 'Read speech WER %', 'Phone audio WER %', 'Times worse'],
        rows: rows.map((r) => [r.model, r.clean, r.phone, r.x.toFixed(1)]),
      }}
    >
      <RangeList
        rows={rows.map((r) => ({
          label: r.model,
          min: r.clean,
          max: r.phone,
          mid: r.phone,
          mark: r.clean,
          display: `${r.clean}% → ${r.phone}%`,
        }))}
        format={{ suffix: '%' }}
        domain={[0, 60]}
      />
    </Figure>
  )
}

/** Monthly cost at the worked volume, platforms whose price includes the models. */
export function HindiVoiceCostFigure() {
  const rows = PLATFORMS.filter((p) => p.covers === 'all' && p.cost)
    .map((p) => ({ p, c: p.cost!(WORKED_MINUTES, FX_DEFAULT) }))
    .filter((x) => x.c)
    .sort((a, b) => a.c!.low - b.c!.low)
  return (
    <Figure
      label={`Monthly cost for ${WORKED_MINUTES.toLocaleString('en-IN')} connected minutes · ₹, excl. GST`}
      title={`At ${WORKED_MINUTES.toLocaleString('en-IN')} minutes a month, published prices run from ${inr(rows[0].c!.low)} to ${inr(Math.max(...rows.map((r) => r.c!.high)))}`}
      sub={`Only platforms whose published per-minute price includes speech and the LLM. Phone line extra (Bolna's bundle may include it); Sarvam's high end adds its own line. Dollar prices at ₹${FX_DEFAULT}/USD. Wide bands mean the model you pick moves the bill more than the vendor does.`}
      source={rows.map((r) => ({
        label: SOURCES[r.p.priceSrc].label,
        url: SOURCES[r.p.priceSrc].url,
      }))}
      updated={CHECKED}
      table={{
        head: ['Platform', 'Monthly cost (₹)', 'Basis'],
        rows: rows.map((r) => [r.p.name, inrRange(r.c!.low, r.c!.high), r.c!.note ?? '']),
      }}
    >
      <RangeList
        rows={rows.map((r) => ({
          label: r.p.name,
          min: r.c!.low,
          max: r.c!.high,
          mid: r.c!.low,
          display: inrRange(r.c!.low, r.c!.high),
          note: r.c!.note,
        }))}
        format={{ prefix: '₹' }}
      />
    </Figure>
  )
}

/** Full platform table: stacked cards on phones, table from sm. */
export function HindiVoicePlatformTable() {
  return (
    <>
      <ul className="not-prose my-8 space-y-3 sm:hidden">
        {PLATFORMS.map((p) => (
          <li
            key={p.id}
            className={`rounded-xl border border-border p-4 ${p.ours ? 'bg-muted' : 'bg-surface'}`}
          >
            <div className="text-body font-semibold text-fg">{p.name}</div>
            <div className="text-caption text-fg-3">{p.kind}</div>
            <dl className="mt-2 space-y-1.5 text-small text-fg-2">
              <div>
                <dt className="inline font-medium text-fg">Price: </dt>
                <dd className="inline">
                  <a href={SOURCES[p.priceSrc].url} {...ext} className={link}>
                    {p.price}
                  </a>{' '}
                  ({coversText(p)})
                </dd>
              </div>
              <div>
                <dt className="inline font-medium text-fg">Phone line: </dt>
                <dd className="inline">{p.phoneNote}</dd>
              </div>
              <div>
                <dt className="inline font-medium text-fg">Hinglish: </dt>
                <dd className="inline">
                  {TRI[p.codemix.status]} · &ldquo;{p.codemix.quote}&rdquo;
                </dd>
              </div>
              <div>
                <dt className="inline font-medium text-fg">Data in India: </dt>
                <dd className="inline">
                  {TRI[p.hosting.status]} · {p.hosting.quote}
                </dd>
              </div>
              <div>
                <dt className="inline font-medium text-fg">Free: </dt>
                <dd className="inline">{p.free}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className={`${box} hidden sm:block`}>
        <table className="w-full min-w-[64rem] border-collapse">
          <caption className="px-4 pt-4 text-left text-small text-fg-2">
            Prices as each vendor writes them, read {CHECKED}. Quotes are from the vendor&apos;s
            page; click a price to check it.
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th className={th}>Platform</th>
              <th className={th}>Price (as written)</th>
              <th className={th}>Phone line</th>
              <th className={th}>Hinglish / code-mixing</th>
              <th className={th}>Data stays in India</th>
              <th className={th}>Free</th>
            </tr>
          </thead>
          <tbody>
            {PLATFORMS.map((p) => (
              <tr key={p.id} className={`border-b border-border ${p.ours ? 'bg-muted' : ''}`}>
                <td className={`${td} font-medium text-fg`}>
                  {p.name}
                  <div className="text-caption font-normal text-fg-3">{p.kind}</div>
                </td>
                <td className={td}>
                  <a href={SOURCES[p.priceSrc].url} {...ext} className={link}>
                    {p.price}
                  </a>
                  <div className="mt-1 text-caption text-fg-3">{coversText(p)}</div>
                </td>
                <td className={`${td} text-caption`}>{p.phoneNote}</td>
                <td className={`${td} text-caption`}>
                  <span className="font-medium text-fg">{TRI[p.codemix.status]}</span> · &ldquo;
                  {p.codemix.quote}&rdquo;
                </td>
                <td className={`${td} text-caption`}>
                  <span className="font-medium text-fg">{TRI[p.hosting.status]}</span> ·{' '}
                  {p.hosting.src ? (
                    <a href={SOURCES[p.hosting.src].url} {...ext} className={link}>
                      {p.hosting.quote}
                    </a>
                  ) : (
                    p.hosting.quote
                  )}
                </td>
                <td className={`${td} text-caption`}>{p.free}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

/** Speech engines for teams that assemble their own agent. */
export function HindiVoiceEngines() {
  return (
    <div className={box}>
      <table className="w-full min-w-[48rem] border-collapse">
        <caption className="px-4 pt-4 text-left text-small text-fg-2">
          Speech-to-text engines for builders, prices read {CHECKED}. ₹ at {FX_DEFAULT}/USD.
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th className={th}>Engine</th>
            <th className={th}>Indian languages</th>
            <th className={th}>Code-mixing</th>
            <th className={th}>Price (as written)</th>
            <th className={th}>≈ ₹ per minute</th>
          </tr>
        </thead>
        <tbody>
          {ENGINES.map((e) => (
            <tr key={e.name} className="border-b border-border">
              <td className={`${td} font-medium text-fg`}>{e.name}</td>
              <td className={td}>{e.langs}</td>
              <td className={td}>{e.codemix}</td>
              <td className={td}>
                <Src id={e.src}>{e.price}</Src>
              </td>
              <td className={td}>{e.perMinInr ? `₹${e.perMinInr(FX_DEFAULT).toFixed(2)}` : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** How a Hindi voice agent call flows, and where each part can fail. */
export function HindiVoiceFlow() {
  return (
    <Flow
      label="One turn of a Hindi phone call, and what to test at each step"
      steps={[
        {
          title: 'Phone line (8 kHz)',
          body: 'Indian number from a licensed carrier, declared to your operator if software places the call.',
        },
        {
          title: 'Speech to text',
          body: 'Hears Hindi and Hinglish, names, rupee amounts, PIN codes. Most errors start here.',
        },
        {
          title: 'LLM',
          body: 'Decides the reply in the caller’s language mix; keeps numbers in digits.',
        },
        {
          title: 'Text to speech',
          body: 'Reads ₹4,999 and 6-digit OTPs correctly; one voice for Hindi and English words.',
        },
      ]}
    />
  )
}
