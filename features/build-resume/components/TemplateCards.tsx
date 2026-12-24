'use client'

import Image from 'next/image'
import { Icon, focusRing } from './ui'

export type TemplateId = 'harvard' | 'lbs' | 'stanford'

/**
 * The three layouts. The ids are the stored values and stay as they are; the names people see are
 * neutral style names, because we are not affiliated with any university (site rule).
 */
export const TEMPLATES: {
  id: TemplateId
  name: string
  image: string
  blurb: string
  points: string[]
}[] = [
  {
    id: 'harvard',
    name: 'Classic',
    image: '/static/images/Harvard_Screenshot.png',
    blurb: 'Education first, then experience. A safe pick for students and freshers.',
    points: ['One column, standard headings', 'Dates on the right'],
  },
  {
    id: 'lbs',
    name: 'Business school',
    image: '/static/images/LBS_Screenshot.png',
    blurb: 'A formal layout that suits finance, consulting and MBA applications.',
    points: ['One column, capital headings', 'Education first'],
  },
  {
    id: 'stanford',
    name: 'Compact',
    image: '/static/images/Stanford_Screenshot.png',
    blurb: 'Experience first, then education. Good if you already have work to show.',
    points: ['One column, standard headings', 'Experience at the top'],
  },
]

export const templateName = (id: TemplateId) => TEMPLATES.find((t) => t.id === id)?.name ?? ''

/** Pick one of the three layouts. A radio group: the choice is shown in words, not only by colour. */
export default function TemplateCards({
  selected,
  onSelect,
}: {
  selected: TemplateId | null
  onSelect: (id: TemplateId) => void
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Resume layout"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {TEMPLATES.map((t) => {
        const on = selected === t.id
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onSelect(t.id)}
            className={`flex gap-4 rounded-3xl bg-surface p-4 text-left shadow-lift transition-shadow md:flex-col md:p-5 ${focusRing} ${
              on ? 'ring-2 ring-signal' : 'ring-1 ring-border hover:ring-border-strong'
            }`}
          >
            <span className="relative block aspect-[8.5/11] w-24 shrink-0 overflow-hidden rounded-2xl bg-bg ring-1 ring-border md:w-full">
              <Image
                src={t.image}
                alt={`${t.name} layout preview`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 96px, 33vw"
              />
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
                  <span key={p} className="flex items-center gap-1.5">
                    <Icon name="check" className="h-3.5 w-3.5 text-leaf" />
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
