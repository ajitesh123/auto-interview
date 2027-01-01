'use client'

import type { ReactNode } from 'react'
import { say, useVoice } from './fx'
import { focusRing } from '@/features/build-resume/components/ui'

export { inputCls, primaryBtn, secondaryBtn, MONTHS } from '@/features/build-resume/components/ui'

export const tile = (on: boolean) =>
  `min-h-11 rounded-2xl px-4 py-2.5 text-left text-small font-semibold text-fg transition-[background-color,transform] duration-fast active:scale-95 ${focusRing} ${
    on
      ? 'bg-sun ring-2 ring-inset ring-fg'
      : 'bg-surface ring-1 ring-inset ring-border hover:bg-sun-soft'
  }`
export const linkBtn = `inline-flex min-h-11 items-center rounded-full px-2 text-small font-semibold text-signal-strong underline underline-offset-2 hover:text-fg ${focusRing}`

/** One activity: a small label, one question, an example, then something to tap or type. */
export function Card({
  label,
  title,
  eg,
  children,
  tone = 'bg-surface ring-1 ring-border',
}: {
  label?: string
  title: string
  eg?: ReactNode
  children: ReactNode
  tone?: string
}) {
  return (
    <section className={`rg-card rounded-3xl p-5 sm:p-7 ${tone}`}>
      {label && <p className="text-caption font-semibold text-signal-strong">{label}</p>}
      <h3 className="mt-1 text-h3 font-bold leading-snug text-fg">{title}</h3>
      {eg && <p className="mt-1.5 text-small text-fg-2">{eg}</p>}
      <div className="mt-5">{children}</div>
    </section>
  )
}

/** Read a line aloud with a voice that is on the device. Hidden where there is none. */
export function HearIt({ line }: { line: string }) {
  if (!useVoice()) return null
  return (
    <button type="button" className={linkBtn} onClick={() => say(line)}>
      Hear how it sounds
    </button>
  )
}

export function Field({
  label,
  value,
  onChange,
  eg,
  type = 'text',
  wide,
  auto = 'off',
  note,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  eg?: string
  type?: string
  wide?: boolean
  auto?: string
  note?: string
}) {
  return (
    <label className={`block min-w-0 ${wide ? 'sm:col-span-2' : ''}`}>
      <span className="text-small font-semibold text-fg">{label}</span>
      <input
        className="mt-1.5 min-h-12 w-full rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
        value={value}
        type={type}
        inputMode={type === 'tel' ? 'tel' : undefined}
        autoComplete={auto}
        placeholder={eg ? `e.g. ${eg}` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {note && <span className="mt-1 block text-caption text-fg-3">{note}</span>}
    </label>
  )
}
