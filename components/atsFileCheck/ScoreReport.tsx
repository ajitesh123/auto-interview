'use client'

import { useEffect, useRef, useState } from 'react'
import { ROLES, rolePickerGroups } from '@/data/atsFileCheck/roles'
import { fileCheckLine, fixesChecklist } from '@/data/atsFileCheck/match'
import type { Check } from '@/data/atsFileCheck/checks'
import type { LineNote, Match, Score } from '@/data/atsFileCheck/score'

const kicker = 'text-caption font-bold uppercase tracking-[0.06em] text-fg-3'
const card = 'rounded-3xl bg-surface p-5 ring-1 ring-border md:p-6'
const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
// chips for found / missing words: a long word wraps inside the chip instead of pushing the card wide
const wordChip = 'max-w-full break-words rounded-2xl px-2.5 py-1 text-caption font-semibold text-fg'
const PICKER = rolePickerGroups()

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // blocked (old browser, in-app browser, no permission): try the older way below
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const done = document.execCommand('copy')
    document.body.removeChild(ta)
    return done
  } catch {
    return false
  }
}

const toneOf = (n: number) => (n >= 85 ? 'leaf' : n >= 68 ? 'signal' : 'sun')
const TEXT = { leaf: 'text-leaf', signal: 'text-signal', sun: 'text-sun-ink' }
const BG = { leaf: 'bg-leaf', signal: 'bg-signal', sun: 'bg-sun' }

function useCountUp(target: number) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900)
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return n
}

function Ring({ total }: { total: number }) {
  const n = useCountUp(total)
  const R = 52
  const C = 2 * Math.PI * R
  return (
    <div
      className="relative h-40 w-40 shrink-0"
      role="img"
      aria-label={`Score ${total} out of 100`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" strokeWidth="10" className="stroke-muted" />
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          stroke="currentColor"
          className={TEXT[toneOf(total)]}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - n / 100)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[2.5rem] font-bold tabular-nums leading-none text-fg">{n}</span>
        <span className="mt-0.5 text-caption text-fg-3">out of 100</span>
      </div>
    </div>
  )
}

function Bar({ value }: { value: number }) {
  const [w, setW] = useState(0)
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setW(value))
    return () => window.cancelAnimationFrame(id)
  }, [value])
  return (
    <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
      <div
        className={`h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${BG[toneOf(value)]}`}
        style={{ width: `${w}%` }}
      />
    </div>
  )
}

const HEADLINE: Record<Score['band'], string> = {
  Strong: 'Ready to send. Polish the small things below.',
  'Good, with fixes': 'Close. Two or three fixes will lift it.',
  'Needs work': 'Fix the items below before you apply.',
  Weak: 'Rewrite the lines below first; they cost the most.',
  'Hard to read': 'Software cannot read this file. Fix the file first.',
  'Too short to score':
    'We read the file, but it has too few words to score. Add more, then check again.',
  'Lines not judged':
    'We read the file, but found no full English lines to judge. Only the file checks are scored.',
}

export default function ScoreReport({
  score,
  fileChecks,
  content,
  lines,
  match,
  jobPost,
  onJobPost,
  roleId,
  onRole,
}: {
  score: Score
  fileChecks: Check[]
  content: Check[]
  lines: { strong: LineNote[]; rewrite: LineNote[] }
  match: Match | null
  jobPost: string
  onJobPost: (s: string) => void
  roleId: string
  onRole: (id: string) => void
}) {
  const [draft, setDraft] = useState(jobPost)
  const good = [...fileChecks, ...content].filter((c) => c.status === 'pass')
  const top = score.fixes.slice(0, 3)
  const tooShort = draft.trim().length > 0 && draft.trim().split(/\s+/).length < 30
  // A pasted post in which we recognise fewer than 3 skills cannot be scored. AtsFileChecker then
  // falls back to the picked role (match.source === 'role') or keeps the thin result.
  const postThin = !!jobPost.trim() && (!match || match.source === 'role' || match.keywords < 3)
  const checkLine = fileCheckLine(fileChecks)
  const role = ROLES.find((r) => r.id === roleId)
  const inMore = PICKER.more.some((r) => r.id === roleId)

  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle')
  const copyTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(copyTimer.current), [])
  const copyFixes = async () => {
    const done = await copyText(fixesChecklist(score.fixes, score.total))
    setCopied(done ? 'done' : 'failed')
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied('idle'), done ? 2500 : 6000)
  }

  return (
    <div className="space-y-4">
      {/* 1. the score */}
      <div className="rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <Ring key={score.total} total={score.total} />
          <div className="min-w-0 text-center sm:text-left">
            <div className={kicker}>Your resume score</div>
            <div className="mt-1 text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-fg">
              {score.band}
            </div>
            <p className="mt-2 text-body text-fg-2">{HEADLINE[score.band]}</p>
          </div>
        </div>
      </div>

      {/* 2. the three parts */}
      <div className="grid gap-3 md:grid-cols-3">
        {score.pillars.map((p) => (
          <div key={p.id} className={card}>
            <div className={kicker}>{p.label}</div>
            <div className="mt-1 text-small text-fg-2">{p.question}</div>
            {p.score === null ? (
              p.id === 'match' ? (
                <a
                  href="#job-post"
                  className={`mt-3 inline-flex min-h-11 items-center rounded-full bg-sun-soft px-4 text-small font-semibold text-fg ring-1 ring-border transition-colors hover:bg-sun ${focusRing}`}
                >
                  Pick your role ↓
                </a>
              ) : (
                <div className="mt-3 text-small text-fg-3">
                  {score.unscored === 'short'
                    ? 'Too few words to judge.'
                    : score.unscored === 'nolines'
                      ? 'No full lines found to judge.'
                      : 'Could not read the text.'}
                </div>
              )
            ) : (
              <>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-[2rem] font-bold tabular-nums leading-none text-fg">
                    {p.score}
                  </span>
                  <span className="text-caption text-fg-3">/100</span>
                </div>
                <Bar value={p.score} />
                {p.id === 'parse' && checkLine && (
                  <p className="mt-2 text-caption font-semibold text-fg-2">{checkLine}</p>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* 3. fix these first */}
      {top.length > 0 && (
        <div className={card}>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className={kicker}>Fix these first</div>
            <button
              type="button"
              onClick={copyFixes}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-small font-semibold ring-1 transition-colors ${focusRing} ${
                copied === 'done'
                  ? 'bg-leaf-soft text-fg ring-border'
                  : 'bg-bg text-fg ring-border hover:bg-sun-soft'
              }`}
            >
              {copied === 'done' ? (
                <>
                  <span aria-hidden="true" className="font-bold text-leaf">
                    ✓
                  </span>
                  Copied
                </>
              ) : (
                `Copy my fixes (${score.fixes.length})`
              )}
            </button>
          </div>
          <p role="status" aria-live="polite" className="text-caption text-fg-2">
            {copied === 'done'
              ? `${score.fixes.length === 1 ? 'Your fix is' : `All ${score.fixes.length} fixes are`} copied as a checklist. Paste it into Word or your notes.`
              : copied === 'failed'
                ? 'Your browser blocked the copy. Select the fixes below and copy them by hand.'
                : ''}
          </p>
          <ol className="mt-3 space-y-3">
            {top.map((f, i) => (
              <li key={f.id + f.pillar} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="min-w-0 break-words text-body font-semibold text-fg">
                      {f.label}
                    </span>
                    {f.gain > 0 && (
                      <span className="shrink-0 rounded-full bg-leaf-soft px-2 py-0.5 text-caption font-semibold tabular-nums text-fg">
                        up to +{f.gain}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 break-words text-small leading-relaxed text-fg-2">{f.fix}</p>
                </div>
              </li>
            ))}
          </ol>
          {score.fixes.length > 3 && (
            <details className="group mt-4 border-t border-border pt-3">
              <summary
                className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-small font-semibold text-fg [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                {score.fixes.length - 3} smaller fix{score.fixes.length - 3 === 1 ? '' : 'es'}
                <span
                  aria-hidden="true"
                  className="text-fg-3 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <ul className="mt-1 space-y-2 break-words text-small text-fg-2">
                {score.fixes.slice(3).map((f) => (
                  <li key={f.id + f.pillar}>
                    <span className="font-semibold text-fg">{f.label}.</span> {f.fix}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}

      {/* 4. their own lines */}
      {(lines.strong.length > 0 || lines.rewrite.length > 0) && (
        <div className="grid gap-3 md:grid-cols-2">
          {lines.strong.length > 0 && (
            <div className="min-w-0 rounded-3xl bg-leaf-soft p-5 ring-1 ring-border md:p-6">
              <div className={kicker}>Your strongest lines</div>
              <ul className="mt-3 space-y-3">
                {lines.strong.map((l, i) => (
                  <li key={i} className="break-words text-small leading-relaxed text-fg">
                    “{l.text}”
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-caption text-fg-2">
                Each starts with what you did and carries a number. Write the rest like these.
              </p>
            </div>
          )}
          {lines.rewrite.length > 0 && (
            <div className="min-w-0 rounded-3xl bg-sun-soft p-5 ring-1 ring-border md:p-6">
              <div className={kicker}>Lines to rewrite</div>
              <ul className="mt-3 space-y-3">
                {lines.rewrite.map((l, i) => (
                  <li key={i}>
                    <span className="block break-words text-small leading-relaxed text-fg">
                      “{l.text}”
                    </span>
                    <span className="mt-1 flex flex-wrap gap-1.5">
                      {l.tags.map((t) => (
                        <span
                          key={t}
                          className="max-w-full break-words rounded-2xl bg-surface px-2 py-0.5 text-caption font-semibold text-fg-2 ring-1 ring-border"
                        >
                          {t}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 5. job post */}
      <div id="job-post" className={`${card} scroll-mt-32`}>
        <div className={kicker}>Which job are you going for?</div>
        <p className="mt-1 text-small text-fg-2">
          Recruiters search applicants by words. Pick your role to check the common ones.
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Common roles">
          {PICKER.common.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={roleId === r.id}
              onClick={() => onRole(roleId === r.id ? '' : r.id)}
              className={`inline-flex min-h-11 min-w-0 max-w-full items-center break-words rounded-full px-4 py-2 text-left text-small font-semibold ring-1 transition-colors ${focusRing} ${
                roleId === r.id
                  ? 'bg-fg text-white ring-fg'
                  : 'bg-bg text-fg ring-border hover:bg-sun-soft'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <label htmlFor="ats-role-more" className="text-small font-semibold text-fg">
            Not here?
          </label>
          <select
            id="ats-role-more"
            value={inMore ? roleId : ''}
            onChange={(e) => {
              // "More roles" (empty) only clears a role that was picked from this list
              if (e.target.value || inMore) onRole(e.target.value)
            }}
            className={`min-h-11 w-full min-w-0 max-w-full cursor-pointer rounded-2xl bg-bg px-3 text-body font-semibold text-fg sm:w-auto sm:text-small ${focusRing} ${
              inMore ? 'border-2 border-fg' : 'border border-border-strong'
            }`}
          >
            <option value="">More roles ({PICKER.more.length})</option>
            {PICKER.more.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-2 flex min-h-11 flex-wrap items-center gap-x-3">
          <p role="status" aria-live="polite" className="min-w-0 break-words text-small text-fg-2">
            {role
              ? jobPost && match && match.source !== 'role'
                ? `Role picked: ${role.label}. Your job post is used instead.`
                : match && match.source === 'role'
                  ? `Checking ${role.label}: ${match.matched.length} of ${match.keywords} common words found.`
                  : `Checking ${role.label}.`
              : 'No role picked yet.'}
          </p>
          {role && (
            <button
              type="button"
              onClick={() => onRole('')}
              className={`min-h-11 rounded-lg text-small font-semibold text-fg-2 underline underline-offset-2 ${focusRing}`}
            >
              Clear role
            </button>
          )}
        </div>
        <p className="mt-4 text-small font-semibold text-fg">
          Have the job post? Paste it. It beats any list.
        </p>
        <label htmlFor="ats-jd" className="sr-only">
          Job post text
        </label>
        <textarea
          id="ats-jd"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={4}
          placeholder="Paste the job description here"
          aria-describedby="ats-jd-note"
          className="mt-3 w-full rounded-2xl border border-border-strong bg-bg p-3 text-body text-fg placeholder:text-fg-3 focus:border-signal focus:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:text-small"
        />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onJobPost(draft)}
            disabled={!draft.trim() || tooShort}
            className={`inline-flex min-h-11 items-center rounded-full bg-signal px-5 text-small font-semibold text-white transition-colors hover:bg-signal-strong disabled:opacity-50 ${focusRing}`}
          >
            {jobPost ? 'Update match' : 'Check my match'}
          </button>
          {jobPost && (
            <button
              type="button"
              onClick={() => {
                setDraft('')
                onJobPost('')
              }}
              className={`min-h-11 rounded-lg text-small font-semibold text-fg-2 underline underline-offset-2 ${focusRing}`}
            >
              Remove job post
            </button>
          )}
          <span
            id="ats-jd-note"
            role="status"
            aria-live="polite"
            className="text-caption text-fg-2"
          >
            {tooShort
              ? 'Too short to check. Paste the full post (30 words or more).'
              : postThin
                ? match?.source === 'role'
                  ? 'Your post had too few known skills, so the role list is used.'
                  : 'We found too few known skills in this post to score a match.'
                : ''}
          </span>
        </div>
        {match?.warning && (
          <p
            role="status"
            className="mt-4 rounded-2xl bg-sun-soft px-4 py-3 text-small font-semibold text-fg"
          >
            {match.warning}
          </p>
        )}
        {match && match.keywords >= 3 && (
          <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
            <div className="min-w-0">
              <div className={kicker}>In your resume ({match.matched.length})</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {match.matched.slice(0, 24).map((k) => (
                  <span key={k} className={`${wordChip} bg-leaf-soft`}>
                    {k}
                  </span>
                ))}
              </div>
            </div>
            <div className="min-w-0">
              <div className={kicker}>Missing ({match.missing.length})</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {match.missing.slice(0, 24).map((k) => (
                  <span key={k} className={`${wordChip} bg-sun-soft`}>
                    {k}
                  </span>
                ))}
              </div>
              {match.title && !match.titleFound && (
                <p className="mt-2 text-caption text-fg-2">
                  The job title “{match.title}” is not in your resume. If it fits a role you held,
                  use it.
                </p>
              )}
            </div>
            <p className="text-caption text-fg-3 md:col-span-2">
              {match.source === 'role'
                ? `These are common words for ${match.title}: our own list, not a real job post. `
                : ''}
              Add a missing word only if it is true for you.
            </p>
          </div>
        )}
      </div>

      {/* 6. what is good */}
      {good.length > 0 && (
        <details className={`group ${card}`}>
          <summary
            className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-body font-semibold text-fg [&::-webkit-details-marker]:hidden ${focusRing}`}
          >
            What is already good ({good.length})
            <span
              aria-hidden="true"
              className="text-fg-3 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-small text-fg sm:grid-cols-2">
            {good.map((c) => (
              <li key={c.id + c.label} className="flex min-w-0 gap-2">
                <span aria-hidden="true" className="font-bold text-leaf">
                  ✓
                </span>
                <span className="min-w-0 break-words">{c.label}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="px-1 text-caption leading-relaxed text-fg-3">
        How this is scored: fixed rules in your browser, no AI model, nothing uploaded. Parsing is{' '}
        {score.weights.parse}% of the score, Impact {score.weights.impact}%
        {score.weights.match ? `, Job match ${score.weights.match}%` : ''}. Hiring systems do not
        give candidates a score; this one measures the things that decide whether a recruiter finds
        and reads your resume.
      </p>
    </div>
  )
}
