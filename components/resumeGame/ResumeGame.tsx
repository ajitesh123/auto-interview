'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { scoreBuiltResume } from '@/data/atsFileCheck/builderScore'
import { matchRole } from '@/data/atsFileCheck/match'
import { ROLES, rolePickerGroups } from '@/data/atsFileCheck/roles'
import { builtResumeText } from '@/data/atsFileCheck/builderScore'
import { gameScore, weakLeft } from '@/data/resumeGame/fix'
import type { Parsed } from '@/data/resumeGame/parse'
import { designOf, type DesignId, type FullResume } from '@/lib/resumeDoc/model'
import { Card, Field, inputCls, linkBtn, primaryBtn, secondaryBtn, tile } from './bits'
import { calm, hop, paper, play, setSound, useCount, useSound } from './fx'
import Export from './Export'
import FixRound from './FixRound'
import Preview from './Preview'
import { readFile, readText } from './readFile'
import Stories from './Stories'

const KEY = 'aia.resumeGame.v1'
const STEPS = [
  ['you', 'You'],
  ['goal', 'Goal'],
  ['study', 'Study'],
  ['stories', 'Stories'],
  ['polish', 'Polish'],
  ['skills', 'Skills'],
  ['finish', 'Finish'],
] as const
type Step = (typeof STEPS)[number][0]
type G = {
  d: FullResume
  role: string
  design: DesignId
  step: Step
  skipped: string[]
  imported: string[] | null
}
const EMPTY: FullResume = {
  contact: { name: '', email: '', phone: '', linkedin: '', portfolio: '', location: '' },
  education: [], experience: [], leadership: [], projects: [],
  certifications: { bullets: [] },
  skills: { technical: [], languages: [], interests: [] },
  headline: '', awards: [], activities: [],
} // prettier-ignore
const NEW: G = { d: EMPTY, role: '', design: 'classic', step: 'you', skipped: [], imported: null }
const MARKS = [50, 70, 85, 100]
const levelOf = (score: number, lines: number) => {
  if (!lines) return 'Blank page'
  if (!score) return 'First lines'
  if (score < 70) return 'Rough draft'
  if (score < 85) return 'Taking shape'
  return score < 100 ? 'Strong' : 'Top marks'
}
const LANGS = [
  'English',
  'Hindi',
  'Marathi',
  'Tamil',
  'Telugu',
  'Kannada',
  'Bengali',
  'Gujarati',
  'Malayalam',
  'Punjabi',
]
/** Links from a role's ATS list to our own role guide, where the names differ. */
const GUIDE: Record<string, string> = {
  'ai-product-manager': 'aipm', 'strategy-and-operations': 'strategy-and-operations', 'product-manager': 'product-manager',
  'data-analyst': 'data-analyst', 'data-scientist': 'data-scientist', 'business-analyst': 'business-analyst',
  'software-engineer': 'software-engineer', 'ai-engineer': 'ai-engineer', sales: 'sales', 'marketing-manager': 'marketing-manager',
  'financial-analyst': 'financial-analyst', 'customer-success-manager': 'customer-success-manager', 'management-consultant': 'management-consultant',
} // prettier-ignore

const list = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
/** A saved game may be old or damaged: keep only what has the right shape. */
function revive(raw: string | null): G | null {
  if (!raw) return null
  try {
    const g = JSON.parse(raw) as Partial<G>
    const d = g.d as FullResume | undefined
    if (!d || typeof d !== 'object' || typeof d.contact?.name !== 'string') return null
    const rows = <T,>(v: unknown) =>
      Array.isArray(v) ? (v.filter((x) => x && typeof x === 'object') as T[]) : []
    return {
      d: {
        ...EMPTY,
        contact: { ...EMPTY.contact, ...d.contact },
        education: rows(d.education),
        experience: rows<FullResume['experience'][number]>(d.experience).map((e) => ({
          ...e,
          bullets: list(e.bullets),
        })),
        leadership: rows<FullResume['leadership'][number]>(d.leadership).map((e) => ({
          ...e,
          bullets: list(e.bullets),
        })),
        projects: rows<FullResume['projects'][number]>(d.projects).map((e) => ({
          ...e,
          bullets: list(e.bullets),
        })),
        certifications: { bullets: list(d.certifications?.bullets) },
        skills: {
          technical: list(d.skills?.technical),
          languages: list(d.skills?.languages),
          interests: list(d.skills?.interests),
        },
        headline: typeof d.headline === 'string' ? d.headline : '',
        awards: list(d.awards),
        activities: list(d.activities),
      },
      role: ROLES.some((r) => r.id === g.role) ? (g.role as string) : '',
      design: designOf(g.design).id,
      step: STEPS.some(([s]) => s === g.step) ? (g.step as Step) : 'you',
      skipped: list(g.skipped),
      imported: Array.isArray(g.imported) ? list(g.imported) : null,
    }
  } catch {
    return null
  }
}

/** One line per entry, for short lists like certificates and prizes. */
function Lines({
  label,
  eg,
  value,
  onChange,
}: {
  label: string
  eg: string
  value: string[]
  onChange: (v: string[]) => void
}) {
  const [t, setT] = useState(value.join('\n'))
  return (
    <label className="block">
      <span className="text-small font-semibold text-fg">{label}</span>
      <span className="block text-caption text-fg-2">One on each line. For example: {eg}</span>
      <textarea
        className={`${inputCls} mt-1.5 min-h-24`}
        value={t}
        onChange={(e) => {
          setT(e.target.value)
          onChange(
            e.target.value
              .split('\n')
              .map((x) => x.trim())
              .filter(Boolean)
          )
        }}
      />
    </label>
  )
}

function Start({
  onFile,
  onNew,
  saved,
  onResume,
}: {
  onFile: (p: Parsed) => void
  onNew: () => void
  saved: G | null
  onResume: () => void
}) {
  const [drag, setDrag] = useState(false)
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const [paste, setPaste] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const take = async (f?: File | null) => {
    if (!f) return
    setErr('')
    setBusy(`Reading ${f.name}…`)
    play('tap')
    try {
      // long enough to see what is happening; most files take less
      const [r] = await Promise.all([
        readFile(f),
        new Promise((ok) => window.setTimeout(ok, calm() ? 0 : 1100)),
      ])
      if (r.ok) onFile(r.parsed)
      else setErr(r.why)
    } catch {
      setErr('That file could not be read. Try saving it again as PDF or .docx, or paste the text.')
    }
    setBusy('')
  }
  return (
    <div>
      {saved && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-leaf-soft p-5">
          <p className="text-body font-semibold text-fg">
            Welcome back{saved.d.contact.name ? `, ${saved.d.contact.name.split(' ')[0]}` : ''}.
            Your resume is still on this device.
          </p>
          <button type="button" className={primaryBtn} onClick={onResume}>
            Carry on
          </button>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <div
          className={`flex flex-col rounded-3xl p-5 sm:p-7 ${drag ? 'bg-sun ring-2 ring-fg' : 'bg-sun-soft'}`}
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            void take(e.dataTransfer.files?.[0])
          }}
        >
          <p className="text-caption font-semibold text-fg-2">Least typing</p>
          <h2 className="mt-1 text-h3 font-bold text-fg">I have an old CV</h2>
          <p className="mt-2 text-body text-fg-2">
            Drop it here, even if it is out of date. We fill everything in, then ask only about the
            weak lines.
          </p>
          {busy && (
            <div
              className="lc-pop relative mt-4 h-32 w-24 self-center overflow-hidden rounded-lg bg-surface p-3 shadow-lift"
              aria-hidden="true"
            >
              {[60, 90, 75, 95, 50, 85, 70].map((w, i) => (
                <span
                  key={i}
                  className="mb-2 block h-1.5 rounded-full bg-muted"
                  style={{ width: `${w}%` }}
                />
              ))}
              <span className="rg-scan absolute inset-x-0 top-1 h-2 bg-sun" />
            </div>
          )}
          <div className="mt-auto pt-5">
            <input
              ref={input}
              type="file"
              accept=".pdf,.docx,.txt"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(e) => {
                void take(e.target.files?.[0])
                e.target.value = ''
              }}
            />
            <button
              type="button"
              className={`${primaryBtn} w-full`}
              disabled={!!busy}
              onClick={() => input.current?.click()}
            >
              {busy || 'Choose a PDF or Word file'}
            </button>
            <button
              type="button"
              className={linkBtn}
              onClick={() => setPaste(paste === null ? '' : null)}
            >
              Or paste the text
            </button>
          </div>
        </div>
        <div className="flex flex-col rounded-3xl bg-bg p-5 ring-1 ring-border sm:p-7">
          <p className="text-caption font-semibold text-fg-2">No CV yet</p>
          <h2 className="mt-1 text-h3 font-bold text-fg">Start from zero</h2>
          <p className="mt-2 text-body text-fg-2">
            Tap what you have done, fill in a gap or two, and each line writes itself. Every
            question comes with an example.
          </p>
          <button
            type="button"
            className={`${saved ? secondaryBtn : primaryBtn} mt-auto w-full`}
            onClick={onNew}
          >
            Start with my name
          </button>
        </div>
      </div>
      {paste !== null && (
        <div className="mt-4">
          <textarea
            aria-label="Paste your CV text"
            className={`${inputCls} min-h-40`}
            placeholder="Paste your CV, or the text of your LinkedIn profile"
            value={paste}
            onChange={(e) => setPaste(e.target.value)}
          />
          <button
            type="button"
            className={`${primaryBtn} mt-3`}
            disabled={paste.trim().length < 40}
            onClick={() => {
              const r = readText(paste)
              if (r.ok) onFile(r.parsed)
            }}
          >
            Use this text
          </button>
        </div>
      )}
      <p className="mt-3 min-h-5 text-small text-danger" role="alert">
        {err}
      </p>
      <p className="text-small text-fg-2">
        Your CV is read in your browser and saved only on this device. We never receive it. On
        LinkedIn? Open your profile on a computer, choose “Save to PDF”, and drop that file here.
      </p>
    </div>
  )
}

export default function ResumeGame() {
  const [g, setG] = useState<G | null>(null)
  const [saved, setSaved] = useState<G | null>(null)
  const [peek, setPeek] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    try {
      setSaved(revive(window.localStorage.getItem(KEY)))
    } catch {
      /* storage is blocked: the game still works, it just does not remember */
    }
  }, [])
  useEffect(() => {
    if (!g) return
    const t = window.setTimeout(() => {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(g))
      } catch {
        /* ignore */
      }
    }, 250)
    return () => window.clearTimeout(t)
  }, [g])

  const built = useMemo(() => (g ? scoreBuiltResume(g.d) : null), [g])
  const weak = useMemo(() => (g ? weakLeft(g.d, g.skipped).length : 0), [g])
  const lines = g
    ? [...g.d.experience, ...g.d.projects, ...g.d.leadership].reduce(
        (n, e) => n + e.bullets.length,
        0
      )
    : 0
  const score = built ? gameScore(built.raw, lines, weak) : 0
  const shown = useCount(score)
  const sound = useSound()
  const bar = useRef<HTMLDivElement>(null)
  const last = useRef<number | null>(null)
  const [plus, setPlus] = useState<{ n: number; id: number } | null>(null)
  const playing = !!g
  // points float up when the score rises; passing a mark gets a tune and some paper
  useEffect(() => {
    const was = last.current
    last.current = playing ? score : null
    if (was === null || !playing || score <= was) return
    setPlus({ n: score - was, id: Date.now() })
    if (!MARKS.some((m) => was < m && score >= m)) return
    const t = window.setTimeout(() => {
      play('level')
      hop()
      paper(bar.current, 18)
    }, 350)
    return () => window.clearTimeout(t)
  }, [score, playing])
  const steps = useRef<HTMLElement>(null)
  const step = g?.step
  useEffect(() => {
    const nav = steps.current
    const on = nav?.querySelector<HTMLElement>('[aria-current=step]')
    if (nav && on)
      nav.scrollLeft = on.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2
  }, [step])
  const role = ROLES.find((r) => r.id === g?.role)
  const groups = useMemo(() => rolePickerGroups(), [])
  const match = useMemo(() => {
    if (!g || !role) return null
    try {
      return matchRole(role.id, builtResumeText(g.d))
    } catch {
      return null
    }
  }, [g, role])

  if (!g)
    return (
      <Start
        saved={saved}
        onResume={() => setG(saved)}
        onNew={() => setG(NEW)}
        onFile={({ resume, found }) =>
          setG({ ...NEW, d: { ...EMPTY, ...resume }, imported: found })
        }
      />
    )

  const set = (p: Partial<G>) => setG({ ...g, ...p })
  const setD = (d: FullResume) => set({ d })
  const c = g.d.contact
  const contact = (p: Partial<typeof c>) => setD({ ...g.d, contact: { ...c, ...p } })
  const go = (step: Step) => {
    const won = step === 'finish' && score >= 70
    play(won ? 'done' : 'tap')
    if (won) window.setTimeout(() => paper(bar.current, 36), 300)
    set({ step })
    setPeek(false)
    window.requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }))
  }
  const at = STEPS.findIndex(([s]) => s === g.step)
  const nextOf = () => go(STEPS[Math.min(at + 1, STEPS.length - 1)][0])
  const student = !g.d.experience.length
  const design = designOf(g.design)
  const have = new Set(g.d.skills.technical.map((x) => x.toLowerCase()))
  const toggle = (k: 'technical' | 'languages', v: string) => {
    play('tap')
    const cur = g.d.skills[k]
    const on = cur.some((x) => x.toLowerCase() === v.toLowerCase())
    setD({
      ...g.d,
      skills: {
        ...g.d.skills,
        [k]: on ? cur.filter((x) => x.toLowerCase() !== v.toLowerCase()) : [...cur, v],
      },
    })
  }
  const edu = g.d.education
  const setEdu = (i: number, p: Partial<(typeof edu)[number]>) =>
    setD({ ...g.d, education: edu.map((e, j) => (j === i ? { ...e, ...p } : e)) })
  const addEdu = () =>
    setD({
      ...g.d,
      education: [
        ...edu,
        {
          id: `edu-${Date.now()}`,
          degree: '',
          major: '',
          university: '',
          location: '',
          graduationMonth: '',
          graduationYear: '',
          gpa: '',
        },
      ],
    })
  const inEditor = () => {
    try {
      window.sessionStorage.setItem('resumeBuilder:lastResumeData', JSON.stringify(g.d))
      window.location.href = '/build-resume/content'
    } catch {
      /* ignore */
    }
  }

  return (
    <div ref={top} className="scroll-mt-24">
      <div className="sticky top-16 z-20 -mx-3.5 bg-surface px-3.5 pb-3 pt-2 sm:-mx-6 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-small text-fg-2" aria-live="polite">
            {built ? (
              <>
                <span className="hidden sm:inline">Writing score </span>
                <span className="sm:hidden">Score </span>
                <strong className="text-body font-bold text-fg" data-rg-score>
                  {shown}
                </strong>{' '}
                of 100
                {weak > 0 && g.step !== 'polish' && (
                  <span className="hidden sm:inline">
                    , {weak} {weak === 1 ? 'line' : 'lines'} to polish
                  </span>
                )}
              </>
            ) : lines > 0 ? (
              `${lines} ${lines === 1 ? 'line' : 'lines'} on your page. Your score starts at about 3.`
            ) : (
              'Your score starts once you add a story'
            )}
          </p>
          {plus && (
            <span
              key={plus.id}
              aria-hidden="true"
              className="rg-plus pointer-events-none absolute left-36 top-4 rounded-full bg-sun px-2 text-small font-bold text-fg sm:left-80"
            >
              +{plus.n}
            </span>
          )}
          <span className="ml-auto hidden rounded-full bg-sun-soft px-3 py-1 text-small font-semibold text-fg sm:inline">
            {levelOf(score, lines)}
          </span>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-fg-2 hover:bg-bg"
            aria-label={sound ? 'Turn sound off' : 'Turn sound on'}
            onClick={() => {
              setSound(!sound)
              if (!sound) play('add')
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 5 6 9H3v6h3l5 4z" />
              {sound ? (
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
              ) : (
                <path d="m16 9 6 6m0-6-6 6" />
              )}
            </svg>
          </button>
          <button
            type="button"
            className={`${linkBtn} shrink-0 whitespace-nowrap lg:hidden`}
            aria-expanded={peek}
            onClick={() => setPeek(!peek)}
          >
            {peek ? 'Back to questions' : 'See my page'}
          </button>
        </div>
        <div
          ref={bar}
          className="mt-1 h-2 overflow-hidden rounded-full bg-muted"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-leaf transition-[width] duration-slow"
            style={{ width: `${built ? score : Math.min(30, 3 + lines * 10)}%` }}
          />
        </div>
        <nav
          ref={steps}
          aria-label="Resume steps"
          className="mt-3 flex gap-1.5 overflow-x-auto pb-1"
        >
          {STEPS.map(([s, name], i) => (
            <button
              key={s}
              type="button"
              aria-current={s === g.step ? 'step' : undefined}
              onClick={() => go(s)}
              className={`min-h-11 shrink-0 rounded-full px-4 text-small font-semibold ${s === g.step ? 'bg-fg text-white' : i < at ? 'bg-leaf-soft text-leaf-ink' : 'bg-bg text-fg-2 ring-1 ring-inset ring-border'}`}
            >
              {name}
            </button>
          ))}
        </nav>
      </div>

      {peek && (
        <div className="mt-4 lg:hidden">
          <Preview data={g.d} design={design} educationFirst={student} />
        </div>
      )}
      <div className={`mt-5 ${peek ? 'hidden lg:block' : ''}`}>
        <div
          className={
            g.step === 'finish'
              ? ''
              : 'grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]'
          }
        >
          <div className="min-w-0">
            {g.step === 'you' && (
              <>
                {g.imported && (
                  <div className="mb-4 rounded-3xl bg-leaf-soft p-5">
                    <p className="text-body font-bold text-fg">
                      {g.imported.length
                        ? 'We read your CV. No need to type it again.'
                        : 'We could not read much from that file.'}
                    </p>
                    <p className="mt-1 text-small text-fg-2">
                      {g.imported.length
                        ? 'We can misread a layout, so glance at each step as you pass it.'
                        : 'Fill in the steps below, or go back and paste the text instead.'}
                    </p>
                    {g.imported.length > 0 && (
                      <ul
                        className="rg-tiles mt-3 flex flex-wrap gap-2"
                        aria-label="Found in your CV"
                      >
                        {g.imported.map((x) => (
                          <li
                            key={x}
                            className="rounded-full bg-surface px-3 py-1 text-small font-semibold text-leaf-ink"
                          >
                            <span aria-hidden="true">✓ </span>
                            {x}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
                <Card
                  label="Step 1"
                  title="What should a recruiter call you, and how?"
                  eg="This goes at the top of the page."
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      wide
                      label="Full name"
                      eg="Asha Verma"
                      auto="name"
                      value={c.name}
                      onChange={(v) => contact({ name: v })}
                    />
                    <Field
                      label="Email"
                      eg="asha.verma@example.com"
                      type="email"
                      auto="email"
                      value={c.email}
                      onChange={(v) => contact({ email: v })}
                    />
                    <Field
                      label="Phone"
                      eg="+91 98765 43210"
                      type="tel"
                      auto="tel"
                      value={c.phone}
                      onChange={(v) => contact({ phone: v })}
                    />
                    <Field
                      label="City"
                      eg="Pune, India"
                      auto="address-level2"
                      value={c.location}
                      onChange={(v) => contact({ location: v })}
                    />
                    <Field
                      label="LinkedIn (optional)"
                      eg="linkedin.com/in/asha-verma"
                      value={c.linkedin}
                      onChange={(v) => contact({ linkedin: v })}
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className={primaryBtn}
                      disabled={!c.name.trim()}
                      onClick={nextOf}
                    >
                      Next: the job you want
                    </button>
                    <button
                      type="button"
                      className={linkBtn}
                      onClick={() => {
                        setSaved(g)
                        setG(null)
                      }}
                    >
                      Back to start
                    </button>
                  </div>
                </Card>
              </>
            )}

            {g.step === 'goal' && (
              <Card
                label="Step 2"
                title="Which job is this resume for?"
                eg="Your questions and skills change with this. You can switch later and get a second version."
              >
                <div className="rg-tiles flex flex-wrap gap-2">
                  {groups.common.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      aria-pressed={g.role === r.id}
                      className={tile(g.role === r.id)}
                      onClick={() => {
                        play('tap')
                        set({ role: r.id })
                      }}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
                <label className="mt-4 block">
                  <span className="text-small font-semibold text-fg">More jobs</span>
                  <select
                    className={`${inputCls} mt-1.5`}
                    value={groups.more.some((r) => r.id === g.role) ? g.role : ''}
                    onChange={(e) => e.target.value && set({ role: e.target.value })}
                  >
                    <option value="">Choose from the list</option>
                    {groups.more.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="mt-4">
                  <Field
                    label="One line under your name (optional)"
                    eg={
                      role
                        ? `${role.label} | Pune | Open to relocate`
                        : 'Final-year B.Com student, looking for an accounts role'
                    }
                    value={g.d.headline ?? ''}
                    onChange={(v) => setD({ ...g.d, headline: v })}
                  />
                </div>
                <button
                  type="button"
                  className={`${primaryBtn} mt-5`}
                  disabled={!g.role}
                  onClick={() =>
                    go(g.imported && edu.length ? (weak ? 'polish' : 'stories') : 'study')
                  }
                >
                  {g.imported && edu.length && weak
                    ? `Next: ${weak} weak ${weak === 1 ? 'line' : 'lines'} to fix`
                    : 'Next'}
                </button>
                {g.imported && edu.length > 0 && (
                  <button type="button" className={`${linkBtn} ml-3`} onClick={nextOf}>
                    Check what we read first
                  </button>
                )}
              </Card>
            )}

            {g.step === 'study' && (
              <Card
                label="Step 3"
                title="What did you study?"
                eg="Latest first. For example: B.Tech, Computer Science, at VNIT Nagpur, 2024, CGPA 8.1."
              >
                <div className="space-y-5">
                  {edu.map((e, i) => (
                    <div key={e.id || i} className="rounded-2xl bg-bg p-4">
                      <div className="mb-3 flex flex-wrap gap-2">
                        {!e.degree &&
                          [
                            'B.Tech',
                            'B.Com',
                            'BBA',
                            'B.Sc',
                            'BCA',
                            'B.A.',
                            'MBA',
                            'M.Tech',
                            'Class XII',
                            'Diploma',
                          ].map((x) => (
                            <button
                              key={x}
                              type="button"
                              className={tile(false)}
                              onClick={() => setEdu(i, { degree: x })}
                            >
                              {x}
                            </button>
                          ))}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                          label="Degree"
                          eg="B.Tech, Computer Science"
                          value={e.degree}
                          onChange={(v) => setEdu(i, { degree: v })}
                        />
                        <Field
                          label="College or school"
                          eg="VNIT Nagpur"
                          value={e.university}
                          onChange={(v) => setEdu(i, { university: v })}
                        />
                        <Field
                          label="Year you finish"
                          eg="2024"
                          value={e.graduationYear}
                          onChange={(v) => setEdu(i, { graduationYear: v })}
                        />
                        <Field
                          label="Marks (optional)"
                          eg="CGPA 8.1 or 76%"
                          value={e.gpa}
                          onChange={(v) => setEdu(i, { gpa: v })}
                        />
                      </div>
                      <button
                        type="button"
                        className={linkBtn}
                        onClick={() => setD({ ...g.d, education: edu.filter((_, j) => j !== i) })}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className={edu.length ? secondaryBtn : primaryBtn}
                    onClick={addEdu}
                  >
                    {edu.length ? 'Add another' : 'Add my education'}
                  </button>
                  {edu.length > 0 ? (
                    <button type="button" className={primaryBtn} onClick={nextOf}>
                      Next: your stories
                    </button>
                  ) : (
                    <button type="button" className={linkBtn} onClick={nextOf}>
                      Skip for now
                    </button>
                  )}
                </div>
              </Card>
            )}

            {g.step === 'stories' && (
              <Stories d={g.d} role={g.role} onChange={setD} onNext={nextOf} />
            )}
            {g.step === 'polish' && (
              <FixRound
                d={g.d}
                onChange={setD}
                onNext={nextOf}
                skipped={g.skipped}
                onSkip={(k) => set({ skipped: [...g.skipped, k] })}
              />
            )}

            {g.step === 'skills' && (
              <div className="space-y-5">
                <Card
                  label={role ? `Common in ${role.label} job posts` : 'Skills'}
                  title="Tap only the ones you have really used"
                  eg="An interviewer can ask about any of them. Leave the rest: that is your list to learn."
                >
                  <div className="flex flex-wrap gap-2">
                    {(role ?? ROLES[ROLES.length - 1]).terms.map((t) => (
                      <button
                        key={t.name}
                        type="button"
                        aria-pressed={have.has(t.name.toLowerCase())}
                        className={tile(have.has(t.name.toLowerCase()))}
                        onClick={() => toggle('technical', t.name)}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                  {!role && (
                    <button type="button" className={linkBtn} onClick={() => go('goal')}>
                      Pick a job to see its skills
                    </button>
                  )}
                  <div className="mt-5">
                    <SkillBox
                      value={g.d.skills.technical}
                      onChange={(v) => setD({ ...g.d, skills: { ...g.d.skills, technical: v } })}
                    />
                  </div>
                </Card>
                <Card title="Which languages do you speak?">
                  <div className="flex flex-wrap gap-2">
                    {LANGS.map((l) => {
                      const on = g.d.skills.languages.some((x) =>
                        x.toLowerCase().startsWith(l.toLowerCase())
                      )
                      return (
                        <button
                          key={l}
                          type="button"
                          aria-pressed={on}
                          className={tile(on)}
                          onClick={() =>
                            on
                              ? setD({
                                  ...g.d,
                                  skills: {
                                    ...g.d.skills,
                                    languages: g.d.skills.languages.filter(
                                      (x) => !x.toLowerCase().startsWith(l.toLowerCase())
                                    ),
                                  },
                                })
                              : toggle('languages', l)
                          }
                        >
                          {l}
                        </button>
                      )
                    })}
                  </div>
                </Card>
                <Card label="Optional" title="Anything to show off?">
                  <div className="space-y-4">
                    <Lines
                      label="Certificates"
                      eg="Google Data Analytics Certificate, 2026"
                      value={g.d.certifications.bullets}
                      onChange={(v) => setD({ ...g.d, certifications: { bullets: v } })}
                    />
                    <Lines
                      label="Prizes and results"
                      eg="2nd of 120 teams, state coding contest, 2025"
                      value={g.d.awards ?? []}
                      onChange={(v) => setD({ ...g.d, awards: v })}
                    />
                    <Lines
                      label="Other activities"
                      eg="Captain, college cricket team"
                      value={g.d.activities ?? []}
                      onChange={(v) => setD({ ...g.d, activities: v })}
                    />
                  </div>
                  <button type="button" className={`${primaryBtn} mt-5`} onClick={nextOf}>
                    See my finished resume
                  </button>
                </Card>
              </div>
            )}

            {g.step === 'finish' && (
              <div className="space-y-6">
                <Card
                  label="Finished"
                  title={
                    !built
                      ? 'Add a story to get a score'
                      : score >= 85 && built.lengthOk
                        ? 'Strong. This is ready to send.'
                        : score >= 85
                          ? 'Your lines are strong. Check the length below.'
                          : lines < 5
                            ? 'A good start. It needs a few more lines.'
                            : 'Good. One or two fixes will lift it.'
                  }
                  tone="bg-leaf-soft"
                >
                  {built && (
                    <p className="text-body text-fg">
                      Writing score <strong>{score} of 100</strong>. {built.good} of {built.total}{' '}
                      checks pass
                      {weak > 0 &&
                        `, and ${weak} ${weak === 1 ? 'line' : 'lines'} can still be stronger`}
                      . It is our own score, by fixed rules: no company sees it or uses it.
                    </p>
                  )}
                  {match && role && (
                    <p className="mt-2 text-body text-fg">
                      Your page mentions <strong>{match.matched.length}</strong> of{' '}
                      {match.matched.length + match.missing.length} things {role.label} posts often
                      ask for.
                      {match.missing.length > 0 &&
                        ` Not there yet: ${match.missing.slice(0, 5).join(', ')}. Add one only if it is true.`}
                    </p>
                  )}
                  {built && built.fixes.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {built.fixes.map((f) => (
                        <li
                          key={f.label}
                          className="rounded-2xl bg-surface p-4 text-small text-fg-2"
                        >
                          <span className="font-semibold text-fg">{f.label}.</span> {f.detail}{' '}
                          {f.fix}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-3">
                    {weak > 0 && (
                      <button type="button" className={secondaryBtn} onClick={() => go('polish')}>
                        Polish {weak} {weak === 1 ? 'line' : 'lines'}
                      </button>
                    )}
                    <button type="button" className={secondaryBtn} onClick={() => go('stories')}>
                      Add a story
                    </button>
                  </div>
                </Card>
                <div className="rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-7">
                  <Export
                    data={g.d}
                    design={g.design}
                    onDesign={(x) => set({ design: x })}
                    startWithEducation={student}
                  />
                </div>
                <div className="rounded-3xl bg-sun-soft p-5 sm:p-7">
                  <h3 className="text-h3 font-bold text-fg">They call you. Now what?</h3>
                  <p className="mt-1 text-body text-fg-2">
                    Every number on your page is a question they can ask. Practise saying the
                    stories out loud.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link href="/free-mock-interview" className={primaryBtn}>
                      Practise out loud
                    </Link>
                    {GUIDE[g.role] && (
                      <Link href={`/${GUIDE[g.role]}`} className={secondaryBtn}>
                        {role?.label} questions
                      </Link>
                    )}
                    <Link href="/cover-letter" className={secondaryBtn}>
                      Write the cover letter
                    </Link>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-4">
                  <button type="button" className={linkBtn} onClick={inEditor}>
                    Open it in the full form editor
                  </button>
                  <button
                    type="button"
                    className={linkBtn}
                    onClick={() => {
                      try {
                        window.localStorage.removeItem(KEY)
                      } catch {
                        /* ignore */
                      }
                      setSaved(null)
                      setG(null)
                    }}
                  >
                    Delete it from this device and start again
                  </button>
                </div>
              </div>
            )}
          </div>
          {g.step !== 'finish' && (
            <aside className="sticky top-60 hidden lg:block" aria-label="Your page so far">
              <p className="mb-2 text-small font-semibold text-fg-2">Your page so far</p>
              <div data-rg-page>
                <Preview data={g.d} design={design} educationFirst={student} />
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}

function SkillBox({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [t, setT] = useState('')
  const add = () => {
    const more = t
      .split(',')
      .map((x) => x.trim())
      .filter((x) => x && !value.some((v) => v.toLowerCase() === x.toLowerCase()))
    if (more.length) onChange([...value, ...more])
    setT('')
  }
  return (
    <div>
      <p className="text-small font-semibold text-fg">On your page</p>
      {value.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-2">
          {value.map((v) => (
            <li key={v}>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-leaf-soft px-4 text-small font-semibold text-leaf-ink"
                aria-label={`Remove ${v}`}
                onClick={() => onChange(value.filter((x) => x !== v))}
              >
                {v} <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-small text-fg-2">Nothing yet.</p>
      )}
      <div className="mt-3 flex gap-2">
        <input
          aria-label="Add your own skill"
          className={inputCls}
          placeholder="Add your own, e.g. Tally Prime"
          value={t}
          onChange={(e) => setT(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
        />
        <button type="button" className={secondaryBtn} disabled={!t.trim()} onClick={add}>
          Add
        </button>
      </div>
    </div>
  )
}
