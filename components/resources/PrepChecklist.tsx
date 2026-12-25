'use client'

import { useEffect, useState } from 'react'

/**
 * One-page interview prep checklist for /resources (recovery plan step 6: "free PDFs of our own
 * material"). Our own list, written for this site. Ticks are saved on this device only.
 * "Print or save as PDF" prints this card alone (the rest of the page is hidden while printing),
 * so the visitor gets a one-page PDF from their browser's print dialog. All text is in the server
 * HTML.
 */

export const CHECKLIST: { id: string; title: string; items: string[] }[] = [
  {
    id: 'resume',
    title: 'Resume',
    items: [
      'One page (two only with 8+ years of work).',
      'Every line starts with what you did: "Built", "Cut", "Led".',
      'At least one line in three has a number: users, rupees, time saved, rank.',
      'No tables, columns or text boxes; file named with your name.',
    ],
  },
  {
    id: 'applying',
    title: 'Applying',
    items: [
      'The top five skills in the job post appear in your resume (where true).',
      'A referral note sent to one person at the company.',
      'A short cover letter that names the role and one result.',
    ],
  },
  {
    id: 'answers',
    title: 'Answers',
    items: [
      'A 60-second "Tell me about yourself", said out loud.',
      'Five STAR stories: conflict, failure, deadline, leading, proudest work.',
      '"Why this company" with two facts from their own site or news.',
      'Three questions to ask them at the end.',
    ],
  },
  {
    id: 'practice',
    title: 'Practice',
    items: [
      'Each answer said out loud at least twice.',
      'One full mock interview with follow-up questions.',
      'The role’s common questions and one case or guesstimate practised.',
    ],
  },
  {
    id: 'day-before',
    title: 'The day before',
    items: [
      'Job post and your own resume re-read.',
      'Video link or route tested; phone charged; quiet room booked.',
      'Interviewer names looked up on LinkedIn.',
    ],
  },
  {
    id: 'offer',
    title: 'Offer',
    items: [
      'Monthly in-hand pay worked out, not just CTC.',
      'Offers compared on the same basis (bonus, ESOPs, notice, rent).',
      'One counter number, with a reason, sent in writing.',
    ],
  },
]

const KEY = 'resources-checklist:v1'

export default function PrepChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(KEY)
      const parsed = v ? JSON.parse(v) : null
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) setDone(parsed)
    } catch {
      /* private mode: ticks are not saved */
    }
  }, [])

  const toggle = (k: string) =>
    setDone((d) => {
      const next = { ...d, [k]: !d[k] }
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })

  const printIt = () => {
    try {
      // Print a copy attached directly to <body> and hide everything else, so the rest of the
      // page takes no space and the PDF is one page.
      const card = document.getElementById('prep-checklist')
      if (!card) return
      const copy = card.cloneNode(true) as HTMLElement
      copy.id = 'prep-checklist-print'
      const boxes = card.querySelectorAll('input[type=checkbox]')
      copy.querySelectorAll('input[type=checkbox]').forEach((el, i) => {
        if ((boxes[i] as HTMLInputElement)?.checked) el.setAttribute('checked', '')
      })
      document.body.appendChild(copy)
      document.body.classList.add('print-checklist')
      const off = () => {
        document.body.classList.remove('print-checklist')
        copy.remove()
        window.removeEventListener('afterprint', off)
      }
      window.addEventListener('afterprint', off)
      window.print()
    } catch {
      /* printing not available */
    }
  }

  const all = CHECKLIST.reduce((n, g) => n + g.items.length, 0)
  const count = Object.values(done).filter(Boolean).length

  return (
    <div
      id="prep-checklist"
      className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8"
    >
      <style>{`
        #prep-checklist-print { display: none; }
        @media print {
          body.print-checklist > *:not(#prep-checklist-print) { display: none !important; }
          body.print-checklist #prep-checklist-print { display: block; box-shadow: none; padding: 0; }
          body.print-checklist #prep-checklist-print .no-print { display: none !important; }
          body.print-checklist #prep-checklist-print li { break-inside: avoid; }
        }
      `}</style>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
            One page · free to print
          </p>
          <h2 id="checklist-title" className="mt-1.5 text-h3 font-bold tracking-[-0.01em] text-fg">
            Interview prep checklist
          </h2>
          <p className="mt-1 text-small text-fg-2">
            Our own list, from job post to offer. Tick as you go, or print it and pin it up.
          </p>
        </div>
        <div className="no-print flex items-center gap-3">
          <span className="text-small font-semibold tabular-nums text-fg" aria-live="polite">
            {count} of {all}
          </span>
          <button
            type="button"
            onClick={printIt}
            className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-white transition-colors hover:bg-fg/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Print or save as PDF
          </button>
        </div>
      </div>
      <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {CHECKLIST.map((g) => (
          <div key={g.id}>
            <h3 className="text-body font-bold text-fg">{g.title}</h3>
            <ul className="mt-2 space-y-1.5">
              {g.items.map((it, i) => {
                const k = `${g.id}-${i}`
                return (
                  <li key={k}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-2.5 py-1 text-small text-fg-2">
                      <input
                        type="checkbox"
                        checked={!!done[k]}
                        onChange={() => toggle(k)}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-leaf"
                      />
                      <span className={done[k] ? 'text-fg-3 line-through' : ''}>{it}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 text-caption text-fg-3">
        autointerviewai.com/resources · Ticks are saved on this device only.
      </p>
    </div>
  )
}
