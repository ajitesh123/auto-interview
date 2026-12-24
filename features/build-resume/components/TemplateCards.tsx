'use client'

import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { Icon, focusRing } from './ui'

export type TemplateId = 'harvard' | 'lbs' | 'stanford'

/**
 * The three layouts. The ids are the stored values and stay as they are; the names people see are
 * neutral style names, because we are not affiliated with any university (site rule).
 * `points` and the drawn thumbnails restate what lib/docxGenerator.ts really does for each id.
 */
export const TEMPLATES: {
  id: TemplateId
  name: string
  blurb: string
  points: string[]
}[] = [
  {
    id: 'harvard',
    name: 'Classic',
    blurb: 'Education first, then experience. A safe pick for students and freshers.',
    points: ['Name with a line under it', 'Dates on the right', 'Calibri, 11 pt'],
  },
  {
    id: 'lbs',
    name: 'Business school',
    blurb: 'A formal layout that suits finance, consulting and MBA applications.',
    points: [
      'CAPITAL headings, education first',
      'Dates in a column on the left',
      'Arial, 10 pt. Prints up to 3 jobs, 2 positions and 2 projects',
    ],
  },
  {
    id: 'stanford',
    name: 'Compact',
    blurb: 'Experience first, then education. Good if you already have work to show.',
    points: ['Experience at the top', 'Dates on the right', 'Calibri, larger headings'],
  },
]

/**
 * A drawn picture of each layout: grey bars stand for text, the section labels are the real ones
 * the Word file prints. Drawn here (no screenshot) so it never shows anyone's name or a
 * university. An SVG so the labels scale with the card.
 */
const INK = '#141414'
const BAR = '#C9C6BD'
const W = 170
const L = 12 // left margin
const R = W - 12 // right margin

// `undated`: the Word file prints no date on that row (projects)
type Block = { label: string; rows: number; bullets: number; undated?: boolean }

const SECTION_ORDER: Record<TemplateId, Block[]> = {
  harvard: [
    { label: 'Education', rows: 1, bullets: 0 },
    { label: 'Experience', rows: 2, bullets: 2 },
    { label: 'Leadership & Activities', rows: 1, bullets: 1 },
    { label: 'Projects', rows: 1, bullets: 1, undated: true },
    { label: 'Skills & Interests', rows: 0, bullets: 2 },
  ],
  lbs: [
    { label: 'EDUCATION', rows: 1, bullets: 0 },
    { label: 'BUSINESS EXPERIENCE', rows: 2, bullets: 2 },
    { label: 'LEADERSHIP & ACTIVITIES', rows: 1, bullets: 1 },
    { label: 'PROJECTS', rows: 1, bullets: 1, undated: true },
    { label: 'CERTIFICATIONS', rows: 0, bullets: 2 },
  ],
  stanford: [
    { label: 'Experience', rows: 2, bullets: 2 },
    { label: 'Education', rows: 1, bullets: 0 },
    { label: 'Positions of Responsibility', rows: 1, bullets: 1 },
    { label: 'Projects', rows: 1, bullets: 1, undated: true },
    { label: 'Skills & Interests', rows: 0, bullets: 2 },
  ],
}

function Thumbnail({ id }: { id: TemplateId }) {
  const leftDates = id === 'lbs'
  const headingSize = id === 'stanford' ? 7 : 6
  const font = id === 'lbs' ? 'Arial, Helvetica, sans-serif' : 'Calibri, Carlito, sans-serif'
  const parts: JSX.Element[] = []
  let y = 13
  let key = 0
  const bar = (x: number, width: number, height = 2.4, fill = BAR) => {
    parts.push(
      <rect key={key++} x={x} y={y} width={width} height={height} rx={height / 2} fill={fill} />
    )
  }

  // Name (centred in all three), then one contact line
  const nameW = id === 'lbs' ? 54 : 64
  bar((W - nameW) / 2, nameW, id === 'lbs' ? 4 : 5, INK)
  y += id === 'lbs' ? 8 : 9
  if (id === 'harvard') {
    // only this layout rules off the name
    parts.push(<rect key={key++} x={L} y={y - 1.5} width={R - L} height={0.7} fill={INK} />)
    y += 2.5
  }
  bar((W - 104) / 2, 104)
  y += 9

  SECTION_ORDER[id].forEach((block) => {
    parts.push(
      <text
        key={key++}
        x={L}
        y={y + headingSize - 1.5}
        fontSize={headingSize}
        fontWeight={700}
        fontFamily={font}
        fill={INK}
      >
        {block.label}
      </text>
    )
    y += headingSize + 1.5
    parts.push(<rect key={key++} x={L} y={y} width={R - L} height={0.7} fill={INK} />)
    y += 5

    const entries = Math.max(block.rows, 1)
    for (let e = 0; e < entries; e++) {
      if (block.rows > 0) {
        if (leftDates) {
          if (!block.undated) bar(L, 20, 2.6, '#8F8C84') // date first, in its own column
          bar(L + 28, 70 - e * 12, 2.6, '#8F8C84')
          y += 5.5
          bar(L + 28, 52)
        } else {
          bar(L, 78 - e * 12, 2.6, '#8F8C84')
          if (!block.undated) bar(R - 24, 24, 2.6, '#8F8C84') // date at the right edge
          y += 5.5
          bar(L, 50)
          if (!block.undated) bar(R - 18, 18)
        }
        y += 5.5
      }
      const lines = block.rows > 0 ? (e === 0 ? block.bullets : 1) : block.bullets
      const indent = leftDates ? L + 28 : L + 6
      for (let b = 0; b < lines; b++) {
        if (block.rows > 0) {
          parts.push(<circle key={key++} cx={indent - 3} cy={y + 1.2} r={0.9} fill={INK} />)
        }
        bar(block.rows > 0 ? indent : L, (block.rows > 0 ? R - indent : R - L) - 8 - b * 14)
        y += 5
      }
      y += 1.5
    }
    y += 3
  })

  return (
    <svg viewBox={`0 0 ${W} 220`} className="h-full w-full" aria-hidden="true" focusable="false">
      <rect width={W} height={220} fill="#FFFFFF" />
      {parts}
    </svg>
  )
}

export const templateName = (id: TemplateId) => TEMPLATES.find((t) => t.id === id)?.name ?? ''

/** Pick one of the three layouts. A radio group: the choice is shown in words, not only by colour. */
export default function TemplateCards({
  selected,
  onSelect,
}: {
  selected: TemplateId | null
  onSelect: (id: TemplateId) => void
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  // Radio group keys: one Tab stop, arrow keys move and pick (like native radio buttons).
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? -1
          : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + TEMPLATES.length) % TEMPLATES.length
    onSelect(TEMPLATES[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label="Resume layout"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {TEMPLATES.map((t, index) => {
        const on = selected === t.id
        const tabStop = on || (selected === null && index === 0)
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={tabStop ? 0 : -1}
            ref={(el) => {
              refs.current[index] = el
            }}
            onKeyDown={(e) => onKeyDown(e, index)}
            onClick={() => onSelect(t.id)}
            className={`flex gap-4 rounded-3xl bg-surface p-4 text-left shadow-lift transition-shadow md:flex-col md:p-5 ${focusRing} ${
              on ? 'ring-2 ring-signal' : 'ring-1 ring-border hover:ring-border-strong'
            }`}
          >
            <span className="block aspect-[8.5/11] w-28 shrink-0 self-start overflow-hidden rounded-2xl bg-white ring-1 ring-border md:w-full">
              <Thumbnail id={t.id} />
            </span>

            <span className="block min-w-0 flex-1">
              <span className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-h4 font-bold text-fg">{t.name}</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-caption font-semibold ${
                    on ? 'bg-signal text-white' : 'bg-bg text-fg-2 ring-1 ring-border'
                  }`}
                >
                  {on && <Icon name="check" className="h-3.5 w-3.5" />}
                  {on ? 'Selected' : 'Tap to pick'}
                </span>
              </span>
              <span className="mt-1.5 block text-small text-fg-2">{t.blurb}</span>
              <span className="mt-3 block space-y-1 text-caption text-fg-2">
                {t.points.map((p) => (
                  <span key={p} className="flex items-start gap-1.5">
                    <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-leaf" />
                    {p}
                  </span>
                ))}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
