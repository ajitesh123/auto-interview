'use client'

import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import type { ResumeData } from '@/lib/resumeStore'
import { isPlaceholder } from '@/lib/cvPrefill'

/**
 * "Start from this CV in the builder": saves a sample CV (already converted by lib/cvPrefill.ts)
 * where the resume builder looks for saved work, then opens the builder's content step.
 * app/build-resume/content/page.tsx restores 'resumeBuilder:lastResumeData' on load.
 */
const BUILDER_PATH = '/build-resume/content'
const DATA_KEY = 'resumeBuilder:lastResumeData'
const TEMPLATE_KEY = 'resumeBuilder:template'

type Prefills = Record<string, ResumeData>
const PrefillContext = createContext<Prefills>({})

/** Holds the converted CVs for a page with many buttons, so each one is sent to the browser once. */
export function PrefillProvider({ items, children }: { items: Prefills; children: ReactNode }) {
  return <PrefillContext.Provider value={items}>{children}</PrefillContext.Provider>
}

export function usePrefill(key?: string): ResumeData | undefined {
  const items = useContext(PrefillContext)
  return key ? items[key] : undefined
}

/** True when the builder already holds a CV the person typed (not one of our samples). */
function hasOwnCv(): boolean {
  try {
    const raw = window.sessionStorage.getItem(DATA_KEY)
    if (!raw) return false
    const saved = JSON.parse(raw) as Partial<ResumeData>
    const name = String(saved?.contact?.name ?? '').trim()
    return name !== '' && !isPlaceholder.name(name)
  } catch {
    return false
  }
}

function save(data: ResumeData) {
  try {
    window.sessionStorage.setItem(DATA_KEY, JSON.stringify(data))
    // The id and layout of an earlier resume do not belong to this sample: without this the
    // download step would show the sample under the old resume's id.
    window.sessionStorage.removeItem('resumeBuilder:lastResumeId')
    window.sessionStorage.removeItem('resumeBuilder:lastTemplate')
    if (!window.sessionStorage.getItem(TEMPLATE_KEY)) {
      window.sessionStorage.setItem(TEMPLATE_KEY, 'harvard')
    }
  } catch {
    // Storage blocked or full (private mode on some phones): the builder still opens, just empty.
    // start() navigates either way.
  }
}

const SIZES = {
  lg: 'min-h-12 px-6 text-small',
  md: 'min-h-11 px-5 text-small',
}
const TONES = {
  primary: 'bg-fg text-white hover:-translate-y-0.5',
  secondary: 'bg-surface text-fg ring-1 ring-inset ring-border-strong hover:bg-sun-soft',
}

export default function StartInBuilderButton({
  data,
  prefillKey,
  roleName,
  label = 'Start from this CV in the builder',
  size = 'lg',
  tone = 'primary',
  full = false,
  note = false,
}: {
  /** The converted CV. Leave out and pass `prefillKey` inside a PrefillProvider. */
  data?: ResumeData
  prefillKey?: string
  /** Used in the accessible name, e.g. "Account Executive" */
  roleName?: string
  label?: string
  size?: keyof typeof SIZES
  tone?: keyof typeof TONES
  full?: boolean
  /** Show the one-line "what happens" note under the button */
  note?: boolean
}) {
  const router = useRouter()
  const fromContext = usePrefill(prefillKey)
  const cv = data ?? fromContext
  const [asking, setAsking] = useState(false)

  const open = () => {
    setAsking(false)
    router.push(BUILDER_PATH)
  }
  const start = () => {
    if (cv) save(cv)
    open()
  }
  const onClick = () => {
    if (cv && hasOwnCv()) {
      setAsking(true)
      return
    }
    start()
  }

  const btn = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-transform duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 ${SIZES[size]} ${full ? 'w-full' : ''}`

  return (
    <div className={full ? 'w-full' : 'max-w-full'}>
      <button
        type="button"
        onClick={onClick}
        aria-label={roleName ? `${label}: ${roleName}` : undefined}
        aria-expanded={asking}
        className={`${btn} ${TONES[tone]}`}
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.5 3.5l4 4L8 20H4v-4L16.5 3.5z"
          />
        </svg>
        <span className="text-left">{label}</span>
      </button>
      {note && !asking && (
        <p className="mt-2 text-caption text-fg-3">
          Opens the free builder with this sample filled in. Change each line to your own.
        </p>
      )}
      <div role="status" aria-live="polite">
        {asking && (
          <div className="mt-3 max-w-md rounded-2xl bg-sun-soft p-4 text-left ring-1 ring-inset ring-sun/40">
            <p className="text-small font-semibold text-fg">
              You already have a CV in the builder.
            </p>
            <p className="mt-1 text-small text-fg-2">
              Starting from this sample replaces what you typed there.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={open}
                className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-white"
              >
                Keep my CV and open it
              </button>
              <button
                type="button"
                onClick={start}
                className="inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong"
              >
                Replace with this sample
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
