'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { coachBullet } from '@/data/atsFileCheck/score'
import { autoTidy } from '@/data/resumeGame/fix'
import {
  fill,
  filled,
  partsOf,
  storiesFor,
  type Place,
  type Story,
} from '@/data/resumeGame/stories'
import type { FullResume } from '@/lib/resumeDoc/model'
import { spanOf } from '@/lib/resumeDoc/model'
import { fly, hop, play } from './fx'
import {
  Card,
  Field,
  HearIt,
  inputCls,
  linkBtn,
  MONTHS,
  primaryBtn,
  secondaryBtn,
  tile,
} from './bits'

export type Sec = 'experience' | 'projects' | 'leadership'
const PLACES: { id: Place; name: string; sub: string; sec: Sec }[] = [
  { id: 'job', name: 'A job', sub: 'Full-time, part-time or freelance', sec: 'experience' },
  { id: 'internship', name: 'An internship', sub: 'Paid or unpaid, any length', sec: 'experience' },
  { id: 'project', name: 'A project', sub: 'College, course or your own', sec: 'projects' },
  {
    id: 'campus',
    name: 'College life',
    sub: 'A club, a fest, sport or volunteering',
    sec: 'leadership',
  },
]
const nid = () => `g-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e4)}`
const thisYear = new Date().getFullYear()
const YEARS = Array.from({ length: 46 }, (_, i) => String(thisYear + 1 - i))

type Entry = {
  id: string
  title: string
  org: string
  bullets: string[]
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
  link: string
}
const EMPTY = {
  title: '', org: '', bullets: [], startMonth: '', startYear: '', endMonth: '', endYear: '', isCurrent: false, link: '',
} // prettier-ignore
export function entriesOf(d: FullResume, sec: Sec): Entry[] {
  if (sec === 'experience')
    return d.experience.map((e) => ({ ...EMPTY, ...e, title: e.jobTitle, org: e.company }))
  if (sec === 'leadership')
    return d.leadership.map((e) => ({ ...EMPTY, ...e, title: e.title, org: e.organization }))
  return d.projects.map((e) => ({ ...EMPTY, ...e, title: e.projectName }))
}
function put(d: FullResume, sec: Sec, e: Entry): FullResume {
  const swap = <T extends { id: string }>(list: T[], v: T) =>
    list.some((x) => x.id === v.id)
      ? list.map((x) => (x.id === v.id ? { ...x, ...v } : x))
      : [v, ...list]
  const dates = {
    startMonth: e.startMonth,
    startYear: e.startYear,
    endMonth: e.endMonth,
    endYear: e.endYear,
    isCurrent: e.isCurrent,
  }
  if (sec === 'experience') {
    const loc = d.experience.find((x) => x.id === e.id)?.location ?? ''
    return {
      ...d,
      experience: swap(d.experience, {
        id: e.id,
        jobTitle: e.title,
        company: e.org,
        location: loc,
        ...dates,
        bullets: e.bullets,
      }),
    }
  }
  if (sec === 'leadership') {
    const loc = d.leadership.find((x) => x.id === e.id)?.location ?? ''
    return {
      ...d,
      leadership: swap(d.leadership, {
        id: e.id,
        title: e.title,
        organization: e.org,
        location: loc,
        ...dates,
        bullets: e.bullets,
      }),
    }
  }
  return {
    ...d,
    projects: swap(d.projects, {
      id: e.id,
      projectName: e.title,
      link: e.link,
      bullets: e.bullets,
    }),
  }
}

/** The sentence with gaps. Type into the gaps; the line below writes itself. */
function Blanks({
  story,
  onAdd,
  onBack,
}: {
  story: Story
  onAdd: (line: string) => void
  onBack: () => void
}) {
  const parts = useMemo(() => partsOf(story.line), [story])
  const [v, setV] = useState<string[]>([])
  const first = useRef<HTMLInputElement>(null)
  useEffect(() => {
    first.current?.focus({ preventScroll: true })
  }, [story])
  const line = fill(story.line, v)
  const [done, need] = filled(story.line, v)
  const opts = Array.from(new Set(parts.filter((p) => p.opt).map((p) => p.opt)))
  const blank = (p: Extract<(typeof parts)[number], { k: 'blank' }>) => {
    const w = Math.max((v[p.i] ?? '').length, p.eg.length, 3)
    return (
      <span key={p.i} className="mx-0.5 inline-flex max-w-full flex-col align-top">
        <input
          ref={p.i === 0 ? first : undefined}
          aria-label={p.ask}
          value={v[p.i] ?? ''}
          placeholder={p.eg}
          inputMode={p.type === 'n' || p.type === 'p' ? 'decimal' : 'text'}
          autoComplete="off"
          style={{ width: `${Math.min(w + 3, 30)}ch` }}
          className="min-h-11 max-w-full rounded-xl border-0 bg-sun-soft px-3 py-1.5 text-body font-semibold text-fg ring-1 ring-sun placeholder:font-normal placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-fg"
          onChange={(e) => {
            const n = v.slice()
            n[p.i] = e.target.value
            setV(n)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && line) onAdd(line)
          }}
        />
        <span className="pl-1 pt-0.5 text-caption text-fg-2">
          {p.ask}
          {p.type === 'p' ? ', %' : p.type === 'm' ? ', ₹ or $' : ''}
        </span>
      </span>
    )
  }
  const row = (opt: number) => (
    <div className="flex flex-wrap items-start gap-x-1 gap-y-3 text-body-lg leading-[44px] text-fg">
      {parts
        .filter((p) => p.opt === opt)
        .map((p, i) => (p.k === 'blank' ? blank(p) : <span key={`t${i}`}>{p.t.trim()}</span>))}
    </div>
  )
  return (
    <div>
      {row(0)}
      {opts.length > 0 && (
        <div className="mt-4 rounded-2xl bg-bg p-4">
          <p className="text-caption font-semibold text-fg-2">
            Bonus, if you know it. Skip it if you don’t.
          </p>
          <div className="mt-2 space-y-3">
            {opts.map((o) => (
              <div key={o}>{row(o)}</div>
            ))}
          </div>
        </div>
      )}
      <div
        className={`mt-4 rounded-2xl p-4 ${line ? 'bg-leaf-soft' : 'bg-bg'}`}
        aria-live="polite"
        data-rg-line={line ? '' : undefined}
      >
        <p className="text-caption font-semibold text-fg-2">
          {line
            ? 'Your line'
            : `Fill ${need - done} more ${need - done === 1 ? 'gap' : 'gaps'} and your line appears here`}
        </p>
        {line && <p className="mt-1 text-body font-medium text-fg">{line}</p>}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className={primaryBtn} disabled={!line} onClick={() => onAdd(line)}>
          Add this line
        </button>
        {line && <HearIt line={line} />}
        <button type="button" className={linkBtn} onClick={onBack}>
          Pick something else
        </button>
      </div>
      <p className="mt-2 text-caption text-fg-3">
        Not sure of the exact number? An honest estimate you can explain in the interview is fine.
      </p>
    </div>
  )
}

function OwnLine({
  onAdd,
  onBack,
  start = '',
}: {
  onAdd: (l: string) => void
  onBack: () => void
  start?: string
}) {
  const [t, setT] = useState(start)
  const c = coachBullet(t)
  return (
    <div>
      <textarea
        aria-label="Your line"
        className={`${inputCls} min-h-28`}
        value={t}
        placeholder="e.g. Trained 8 new staff on the billing system in two weeks"
        onChange={(e) => setT(e.target.value)}
      />
      <p className="mt-2 min-h-5 text-small text-fg-2" aria-live="polite">
        {c
          ? c.fix.length
            ? `To make it stronger: ${c.fix[0]}.`
            : 'Strong line: an action, a number and the right length.'
          : 'Say what you did, how many, and what changed.'}
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          className={primaryBtn}
          disabled={t.trim().split(/\s+/).length < 3}
          onClick={() => onAdd(autoTidy(t))}
        >
          Save this line
        </button>
        <button type="button" className={linkBtn} onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  )
}

const CHEER = [
  'Nice. A recruiter can picture that.',
  'Strong. That line has a number they will ask about.',
  'Good one. Be ready to tell that story out loud.',
]

export default function Stories({
  d,
  role,
  onChange,
  onNext,
}: {
  d: FullResume
  role: string
  onChange: (d: FullResume) => void
  onNext: () => void
}) {
  const [open, setOpen] = useState<{
    sec: Sec
    place: Place
    e: Entry
    mode: 'where' | 'pick' | 'blanks' | 'own'
    story?: Story
    edit?: number
  } | null>(null)
  const [cheer, setCheer] = useState('')
  const top = useRef<HTMLDivElement>(null)
  const mode = open?.mode
  const was = useRef(mode)
  // each new card starts just under the score bar, not halfway down the last one
  useEffect(() => {
    if (was.current === mode) return
    was.current = mode
    top.current?.scrollIntoView({ block: 'start' })
  }, [mode])

  const secs: [Sec, string][] = [
    ['experience', 'Jobs and internships'],
    ['projects', 'Projects'],
    ['leadership', 'College life and volunteering'],
  ]
  const total = secs.reduce((n, [s]) => n + entriesOf(d, s).length, 0)
  const lines = secs.reduce(
    (n, [s]) => n + entriesOf(d, s).reduce((m, e) => m + e.bullets.length, 0),
    0
  )

  if (open) {
    const { e, sec, place } = open
    const set = (p: Partial<Entry>) => setOpen({ ...open, e: { ...e, ...p } })
    const add = (line: string) => {
      fly(line)
      play('add')
      hop()
      const bullets =
        open.edit === undefined
          ? [...e.bullets, line]
          : e.bullets.map((b, i) => (i === open.edit ? line : b))
      const ne = { ...e, bullets }
      onChange(put(d, sec, ne))
      setCheer(CHEER[bullets.length % CHEER.length])
      setOpen({ ...open, e: ne, mode: 'pick', story: undefined, edit: undefined })
    }
    const name = [e.title, e.org].filter(Boolean).join(', ')
    if (open.mode === 'where') {
      const isProject = sec === 'projects'
      return (
        <div ref={top} className="scroll-mt-60">
          <Card
            label="Story, part 1 of 2"
            title={
              isProject
                ? 'What was the project called?'
                : place === 'campus'
                  ? 'What were you part of?'
                  : 'Where was it, and what was your role?'
            }
            eg={
              isProject
                ? 'For example: Canteen pre-order app.'
                : place === 'campus'
                  ? 'For example: Sponsorship lead, TechFest.'
                  : 'For example: Sales intern, Metro Motors.'
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={isProject ? 'Project name' : 'Your role'}
                eg={
                  isProject ? 'Smart dustbin' : place === 'campus' ? 'Event lead' : 'Sales intern'
                }
                value={e.title}
                onChange={(v) => set({ title: v })}
              />
              {isProject ? (
                <Field
                  label="Link (optional)"
                  eg="github.com/you/project"
                  value={e.link}
                  onChange={(v) => set({ link: v })}
                />
              ) : (
                <Field
                  label={place === 'campus' ? 'Club, event or group' : 'Company'}
                  eg={place === 'campus' ? 'Coding club' : 'Metro Motors'}
                  value={e.org}
                  onChange={(v) => set({ org: v })}
                />
              )}
              {!isProject && (
                <>
                  {(['start', 'end'] as const).map((w) => (
                    <fieldset key={w} className="min-w-0" disabled={w === 'end' && e.isCurrent}>
                      <legend className="text-small font-semibold text-fg">
                        {w === 'start' ? 'Started' : 'Ended'}
                      </legend>
                      <div
                        className={`mt-1.5 flex gap-2 ${w === 'end' && e.isCurrent ? 'opacity-40' : ''}`}
                      >
                        <select
                          aria-label={`${w} month`}
                          className={inputCls}
                          value={e[`${w}Month`]}
                          onChange={(x) => set({ [`${w}Month`]: x.target.value })}
                        >
                          <option value="">Month</option>
                          {MONTHS.map((m) => (
                            <option key={m} value={m}>
                              {m.slice(0, 3)}
                            </option>
                          ))}
                        </select>
                        <select
                          aria-label={`${w} year`}
                          className={inputCls}
                          value={e[`${w}Year`]}
                          onChange={(x) => set({ [`${w}Year`]: x.target.value })}
                        >
                          <option value="">Year</option>
                          {YEARS.map((y) => (
                            <option key={y}>{y}</option>
                          ))}
                        </select>
                      </div>
                    </fieldset>
                  ))}
                  <label className="flex min-h-11 items-center gap-3 text-small text-fg sm:col-span-2">
                    <input
                      type="checkbox"
                      className="h-5 w-5 rounded border-border-strong text-signal"
                      checked={e.isCurrent}
                      onChange={(x) => set({ isCurrent: x.target.checked })}
                    />
                    I am still there
                  </label>
                </>
              )}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                className={primaryBtn}
                disabled={!e.title.trim() && !e.org.trim()}
                onClick={() => {
                  onChange(put(d, sec, e))
                  setOpen({ ...open, mode: 'pick' })
                }}
              >
                Next: what did you do?
              </button>
              <button type="button" className={linkBtn} onClick={() => setOpen(null)}>
                Back
              </button>
            </div>
          </Card>
        </div>
      )
    }
    const offer = storiesFor(role, place)
    return (
      <div ref={top} className="scroll-mt-60">
        <Card
          key={`${open.mode}${e.bullets.length}`}
          label={`Story, part 2 of 2: ${name}`}
          title={
            open.mode === 'blanks' && open.story
              ? 'Fill in the gaps'
              : open.mode === 'own'
                ? open.edit === undefined
                  ? 'Write your own line'
                  : 'Edit this line'
                : e.bullets.length
                  ? 'What else did you do there?'
                  : 'What did you do there? Tap the closest one'
          }
          eg={
            open.mode === 'blanks'
              ? 'The grey words are only examples. Type yours over them.'
              : undefined
          }
        >
          {open.mode === 'blanks' && open.story ? (
            <Blanks
              key={open.story.id}
              story={open.story}
              onAdd={add}
              onBack={() => setOpen({ ...open, mode: 'pick', story: undefined })}
            />
          ) : open.mode === 'own' ? (
            <OwnLine
              start={open.edit === undefined ? '' : e.bullets[open.edit]}
              onAdd={add}
              onBack={() => setOpen({ ...open, mode: 'pick', edit: undefined })}
            />
          ) : (
            <>
              {cheer && e.bullets.length > 0 && (
                <p
                  className="lc-pop mb-3 text-small font-semibold text-leaf-ink"
                  aria-live="polite"
                >
                  {cheer}
                </p>
              )}
              {e.bullets.length > 0 && (
                <ul className="mb-5 space-y-2">
                  {e.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start justify-between gap-2 rounded-2xl bg-bg px-4 py-2"
                    >
                      <span className="min-w-0 py-2 text-small text-fg">{b}</span>
                      <span className="flex shrink-0">
                        <button
                          type="button"
                          className={linkBtn}
                          aria-label={`Edit line ${i + 1}`}
                          onClick={() => setOpen({ ...open, mode: 'own', edit: i })}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className={linkBtn}
                          aria-label={`Remove line ${i + 1}`}
                          onClick={() => {
                            const ne = { ...e, bullets: e.bullets.filter((_, j) => j !== i) }
                            onChange(put(d, sec, ne))
                            setOpen({ ...open, e: ne })
                          }}
                        >
                          Remove
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="rg-tiles grid gap-2 sm:grid-cols-2">
                {offer.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={tile(false)}
                    onClick={() => {
                      play('tap')
                      setCheer('')
                      setOpen({ ...open, mode: 'blanks', story: s })
                    }}
                  >
                    {s.tile}
                  </button>
                ))}
                <button
                  type="button"
                  className={tile(false)}
                  onClick={() => {
                    setCheer('')
                    setOpen({ ...open, mode: 'own' })
                  }}
                >
                  Something else: write my own
                </button>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className={e.bullets.length >= 2 ? primaryBtn : secondaryBtn}
                  onClick={() => {
                    setOpen(null)
                    setCheer('')
                  }}
                >
                  Done with this story
                </button>
                <button
                  type="button"
                  className={linkBtn}
                  onClick={() => setOpen({ ...open, mode: 'where' })}
                >
                  Change the role or dates
                </button>
                <span className="text-small text-fg-2">
                  {e.bullets.length < 3
                    ? `${e.bullets.length} of 3 lines. Three is a good number.`
                    : `${e.bullets.length} lines. That is plenty.`}
                </span>
              </div>
            </>
          )}
        </Card>
      </div>
    )
  }

  return (
    <div ref={top} className="space-y-5">
      {total > 0 && (
        <Card
          label={`${total} ${total === 1 ? 'story' : 'stories'}, ${lines} lines`}
          title="Your stories so far"
        >
          <div className="space-y-5">
            {secs.map(([sec, name]) => {
              const list = entriesOf(d, sec)
              if (!list.length) return null
              return (
                <div key={sec}>
                  <p className="text-small font-semibold text-fg-2">{name}</p>
                  <ul className="mt-2 space-y-2">
                    {list.map((e) => (
                      <li
                        key={e.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-bg px-4 py-2"
                      >
                        <span className="min-w-0 py-1">
                          <span className="block text-body font-semibold text-fg">
                            {[e.title, e.org].filter(Boolean).join(', ') ||
                              'Role not read: please add it'}
                          </span>
                          <span className="block text-caption text-fg-2">
                            {[
                              sec === 'projects' ? '' : spanOf(e) || 'No dates yet',
                              `${e.bullets.length} ${e.bullets.length === 1 ? 'line' : 'lines'}`,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </span>
                        <span className="flex">
                          <button
                            type="button"
                            className={linkBtn}
                            onClick={() =>
                              setOpen({
                                sec,
                                place:
                                  sec === 'experience'
                                    ? 'job'
                                    : sec === 'projects'
                                      ? 'project'
                                      : 'campus',
                                e,
                                mode: e.title || e.org ? 'pick' : 'where',
                              })
                            }
                          >
                            Open
                          </button>
                          <button
                            type="button"
                            className={linkBtn}
                            aria-label={`Delete ${e.title || e.org}`}
                            onClick={() =>
                              onChange({
                                ...d,
                                [sec]: (d[sec] as { id: string }[]).filter((x) => x.id !== e.id),
                              })
                            }
                          >
                            Delete
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Card>
      )}
      <Card
        label={total ? 'Add another' : 'The main part'}
        title={total ? 'Anything else worth a line?' : 'Tell us one story. Where did it happen?'}
        eg={
          total
            ? undefined
            : 'No job yet? A project or a college event counts. Start with the one you are proudest of.'
        }
      >
        <div className="rg-tiles grid gap-2 sm:grid-cols-2">
          {PLACES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={tile(false)}
              onClick={() => {
                play('tap')
                setOpen({ sec: p.sec, place: p.id, e: { ...EMPTY, id: nid() }, mode: 'where' })
              }}
            >
              {p.name}
              <span className="block text-caption font-normal text-fg-2">{p.sub}</span>
            </button>
          ))}
        </div>
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={primaryBtn} disabled={!total} onClick={onNext}>
          Next: polish my lines
        </button>
        {lines > 0 && lines < 5 && (
          <span className="text-small text-fg-2">
            Five lines or more makes a fuller page. You have {lines}.
          </span>
        )}
      </div>
    </div>
  )
}
