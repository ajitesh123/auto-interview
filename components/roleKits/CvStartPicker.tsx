'use client'

import { useState } from 'react'
import Link from 'next/link'
import StartInBuilderButton from './StartInBuilderButton'

export interface CvStartOption {
  /** Key of the converted CV in the page's PrefillProvider */
  key: string
  name: string
  group: string
  /** The page with this role's examples and keywords */
  href: string
  /** Our own Word file, when the role has one */
  docx?: string
}

/**
 * "Pick your role" card at the top of /cv-templates: one choice, then start in the builder,
 * download the Word file or read the examples. Every role is also a card lower on the page.
 */
export default function CvStartPicker({ options }: { options: CvStartOption[] }) {
  const [key, setKey] = useState('')
  const picked = options.find((o) => o.key === key)
  const groups = [...new Set(options.map((o) => o.group))]

  return (
    <div className="lc-rise rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
      <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
        Start here
      </p>
      <label htmlFor="cv-role" className="mt-1 block text-h3 font-bold tracking-[-0.02em] text-fg">
        Which job is this CV for?
      </label>
      <select
        id="cv-role"
        value={key}
        onChange={(e) => setKey(e.target.value)}
        className="mt-4 min-h-12 w-full max-w-md rounded-2xl bg-bg px-4 text-body text-fg ring-1 ring-border-strong focus:outline-none focus:ring-2 focus:ring-signal"
      >
        <option value="">Choose a role</option>
        {groups.map((g) => (
          <optgroup key={g} label={g}>
            {options
              .filter((o) => o.group === g)
              .map((o) => (
                <option key={o.key} value={o.key}>
                  {o.name}
                </option>
              ))}
          </optgroup>
        ))}
      </select>

      <div aria-live="polite" className="mt-5">
        {picked ? (
          <div>
            <p className="text-small text-fg-2">
              <span className="font-semibold text-fg">{picked.name}.</span> Three ways to start:
            </p>
            <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-start">
              <StartInBuilderButton prefillKey={picked.key} roleName={picked.name} />
              {picked.docx && (
                <a
                  href={picked.docx}
                  download
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-sun-soft"
                >
                  Download the Word file
                </a>
              )}
              <Link
                href={picked.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-sun-soft"
              >
                See examples and keywords
              </Link>
            </div>
            <p className="mt-3 text-caption text-fg-3">
              The builder opens with a made-up sample for this role. Change each line to your own.
            </p>
          </div>
        ) : (
          <p className="text-small text-fg-2">
            Pick a role to open the builder with a sample filled in, or to get the Word file.
          </p>
        )}
      </div>
    </div>
  )
}
