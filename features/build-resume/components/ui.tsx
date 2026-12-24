'use client'

import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'

/**
 * Lesson Cards building blocks for the resume builder (25 Dec 2026). Looks only: every component
 * here is presentational, the sections keep their own state and handlers.
 */

export const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'

// 16px text so iOS does not zoom; border-0 because the forms plugin adds its own grey border
export const inputCls =
  'w-full rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal'
export const selectCls = `${inputCls} pr-10`

export const kickerCls = 'text-caption font-semibold uppercase tracking-[0.08em] text-signal'
export const cardCls = 'rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8'

export const primaryPill = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-fg text-small font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`
export const secondaryPill = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-surface text-small font-semibold text-fg ring-1 ring-border-strong transition-colors hover:bg-sun-soft disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`
export const primaryBtn = `${primaryPill} px-6`
export const secondaryBtn = `${secondaryPill} px-5`
export const iconBtn = `inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border-strong transition-colors hover:bg-sun-soft disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`
export const checkboxCls =
  'h-5 w-5 shrink-0 rounded border-border-strong text-signal focus:ring-2 focus:ring-signal focus:ring-offset-0'

export const errorBox = 'rounded-2xl bg-[#FDECEC] p-4 text-small text-[#B42318]'
export const okBox = 'rounded-2xl bg-leaf-soft p-4 text-small text-leaf-ink'

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/**
 * Year lists for the date pickers. A start year never goes past this year; an end or graduation
 * year may pass `ahead` years beyond it (students). `keep` is the value already stored (for
 * example from an older draft): it stays in the list so the picker never shows it as blank.
 */
export function yearOptions(ahead: number, keep?: string): number[] {
  const max = new Date().getFullYear() + ahead
  const list = Array.from({ length: max - 1950 + 1 }, (_, i) => max - i)
  const kept = Number(keep)
  if (keep && Number.isInteger(kept) && !list.includes(kept)) {
    list.push(kept)
    list.sort((a, b) => b - a)
  }
  return list
}

export const DATE_ORDER_MESSAGE = 'Start date is after the end date'

/** True when both dates are set and the start falls after the end. Months count only if both are picked. */
export function startsAfterEnd(entry: {
  startMonth?: string
  startYear?: string
  endMonth?: string
  endYear?: string
  isCurrent?: boolean
}): boolean {
  if (entry.isCurrent) return false
  const startYear = Number(entry.startYear)
  const endYear = Number(entry.endYear)
  if (!entry.startYear || !entry.endYear || !startYear || !endYear) return false
  if (startYear !== endYear) return startYear > endYear
  const startMonth = MONTHS.indexOf(entry.startMonth ?? '')
  const endMonth = MONTHS.indexOf(entry.endMonth ?? '')
  return startMonth >= 0 && endMonth >= 0 && startMonth > endMonth
}

/** Small red line under a pair of date pickers. Give the same id to aria-describedby on the selects. */
export function DateOrderHint({ id, show }: { id: string; show: boolean }) {
  if (!show) return null
  return (
    <p
      id={id}
      className="flex items-center gap-1.5 text-small font-semibold text-[#B42318] sm:col-span-2"
    >
      <Icon name="alert" />
      {DATE_ORDER_MESSAGE}. Change one of them to move on.
    </p>
  )
}

/**
 * Lets a step offer "Skip this step" without new props: the layout provides its own Next handler,
 * so skipping does exactly what Next does.
 */
export const StepNavContext = createContext<{ onNext: () => void; isLast: boolean } | null>(null)

export function SkipStepButton({ className = '' }: { className?: string }) {
  const nav = useContext(StepNavContext)
  if (!nav) return null
  return (
    <button type="button" onClick={nav.onNext} className={`${secondaryBtn} ${className}`}>
      {nav.isLast ? 'Skip and finish' : 'Skip this step'}
      <span aria-hidden="true">&rarr;</span>
    </button>
  )
}

/** One friendly line for an optional step that is still empty, with the skip button beside it. */
export function SkipNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-signal-tint p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <p className="text-small text-fg-2">{children}</p>
      <SkipStepButton className="shrink-0" />
    </div>
  )
}

const PATHS = {
  plus: 'M12 6v6m0 0v6m0-6h6m-6 0H6',
  close: 'M6 18L18 6M6 6l12 12',
  check: 'M5 13l4 4L19 7',
  alert: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  trash:
    'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  upload: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12',
  download:
    'M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  link: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14',
}

export function Icon({
  name,
  className = 'h-4 w-4',
}: {
  name: keyof typeof PATHS
  className?: string
}) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={PATHS[name]} />
    </svg>
  )
}

export function Spinner({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={`shrink-0 animate-spin motion-reduce:animate-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

/** Title and one line of help at the top of a step. */
export function SectionHeader({ title, hint }: { title: string; hint: ReactNode }) {
  return (
    <div>
      <h2 className="text-h2 font-bold text-fg">{title}</h2>
      <p className="mt-2 text-body text-fg-2">{hint}</p>
    </div>
  )
}

/** Label above, field below, optional one-line hint under it. The child carries the id. */
export function Field({
  id,
  label,
  required,
  optional,
  hint,
  className = '',
  children,
}: {
  id: string
  label: string
  required?: boolean
  optional?: boolean
  hint?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-small font-semibold text-fg">
        {label}
        {required && <span className="font-normal text-fg-3"> (required)</span>}
        {optional && <span className="font-normal text-fg-3"> (optional)</span>}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-caption text-fg-3">{hint}</p>}
    </div>
  )
}

/** One entry (a degree, a job, a project) inside a step. */
export function EntryCard({
  title,
  onRemove,
  removeLabel,
  children,
}: {
  title: string
  onRemove?: () => void
  removeLabel?: string
  children: ReactNode
}) {
  return (
    <div className="rounded-3xl bg-surface p-4 ring-1 ring-border sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-h4 font-bold text-fg">{title}</h3>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={removeLabel}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-small font-semibold text-fg-2 ring-1 ring-border transition-colors hover:bg-[#FDECEC] hover:text-[#B42318] ${focusRing}`}
          >
            <Icon name="trash" />
            Remove
          </button>
        )}
      </div>
      {children}
    </div>
  )
}

/** "Add another": a dashed card-sized button. */
export function AddButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-[3.5rem] w-full items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-border-strong bg-transparent px-4 py-3 text-small font-semibold text-fg transition-colors hover:border-signal hover:bg-signal-tint ${focusRing}`}
    >
      <Icon name="plus" />
      {children}
    </button>
  )
}

/** Shown when an optional step has nothing in it yet. */
export function EmptyState({
  title,
  body,
  action,
  onAdd,
}: {
  title: string
  body: string
  action: string
  onAdd: () => void
}) {
  return (
    <div className="rounded-3xl bg-bg p-6 text-center ring-1 ring-border sm:p-8">
      <h3 className="text-h4 font-bold text-fg">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-small text-fg-2">{body}</p>
      <div className="mt-5 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <button type="button" onClick={onAdd} className={primaryBtn}>
          <Icon name="plus" />
          {action}
        </button>
        <SkipStepButton />
      </div>
    </div>
  )
}

/** Yellow tip card at the end of a step. */
export function Tip({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl bg-sun-soft p-5 text-small text-fg-2">
      <h3 className="text-small font-bold text-fg">{title}</h3>
      <div className="mt-1.5 space-y-1">{children}</div>
    </div>
  )
}

/** A "I currently ..." tick box with a 44px touch target. */
export function CheckRow({
  id,
  checked,
  onChange,
  children,
  className = '',
}: {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
  className?: string
}) {
  return (
    <label
      htmlFor={id}
      className={`flex min-h-11 cursor-pointer select-none items-center gap-3 text-small font-semibold text-fg ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={checkboxCls}
      />
      <span>{children}</span>
    </label>
  )
}
