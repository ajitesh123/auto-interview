'use client'

import { useEffect, useId, useState, useRef } from 'react'
import BoldButton from './BoldButton'
import { coachBullet as coachBulletRaw } from '@/data/atsFileCheck/score'
import { AddButton, Icon, focusRing, inputCls } from './ui'

interface BulletPointsInputProps {
  bullets: string[]
  onChange: (bullets: string[]) => void
  placeholder?: string
  maxBullets?: number
  /** Heading above the lines. Looks only. */
  label?: string
}

// Coaching is a nice-to-have: if a rule ever throws on odd text, the line simply shows no coaching.
const coachBullet = (text: string) => {
  try {
    return coachBulletRaw(text)
  } catch {
    return null
  }
}

/**
 * Live coaching under a bullet (25 Dec 2026): the same rules the ATS checker scores with, shown
 * while the line is typed. Rules only, nothing is sent anywhere.
 */
function BulletCoachLine({ text }: { text: string }) {
  const c = coachBullet(text)
  if (!c) return null
  const tone = c.strength === 3 ? 'bg-leaf' : c.strength === 2 ? 'bg-sun' : 'bg-[#E5A3A3]'
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-caption">
      <span
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`Line strength ${c.strength} of 3`}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-2 w-5 rounded-full transition-colors ${i < c.strength ? tone : 'bg-muted'}`}
          />
        ))}
      </span>
      {c.good.map((g) => (
        <span
          key={g}
          className="rounded-full bg-leaf-soft px-2.5 py-0.5 font-semibold text-leaf-ink"
        >
          ✓ {g}
        </span>
      ))}
      {c.fix.map((f) => (
        <span key={f} className="rounded-full bg-sun-soft px-2.5 py-0.5 font-semibold text-sun-ink">
          {f}
        </span>
      ))}
    </div>
  )
}

/**
 * Auto-grow for browsers without CSS `field-sizing: content` (older Android Chrome and WebView,
 * Firefox). Where the CSS works we do nothing, so the two never fight.
 */
const cssGrows = () =>
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('field-sizing', 'content')

function growToFit(el: HTMLTextAreaElement | null) {
  if (!el || cssGrows()) return
  el.style.height = 'auto'
  el.style.height = `${el.scrollHeight}px`
}

const BulletPointsInput = ({
  bullets,
  onChange,
  placeholder = 'Enter bullet point...',
  maxBullets = 15,
  label = 'Bullet points',
}: BulletPointsInputProps) => {
  const uid = useId()
  const [localBullets, setLocalBullets] = useState<string[]>(bullets.length > 0 ? bullets : [''])
  // The line being typed: its coaching is read out from ONE polite region for the whole group
  // (a live region on every line made screen readers talk over each other).
  const [activeLine, setActiveLine] = useState<number | null>(null)

  // Create refs for all possible bullet inputs (up to maxBullets)
  const inputRefs = useRef<(HTMLTextAreaElement | null)[]>([])

  // Size every line after each change: covers typing, bold, a removed line and a draft that
  // opens with long lines already in it.
  useEffect(() => {
    inputRefs.current.forEach(growToFit)
  }, [localBullets])

  const handleBulletChange = (index: number, value: string) => {
    const newBullets = [...localBullets]
    newBullets[index] = value
    setLocalBullets(newBullets)
    setActiveLine(index)
    // Don't filter out empty bullets if they're the only bullets (for new entries)
    const filteredBullets = newBullets.filter((bullet) => bullet.trim() !== '')
    onChange(filteredBullets.length > 0 ? filteredBullets : newBullets)
  }

  const handleBoldText = (
    index: number,
    selectedText: string,
    startPos: number,
    endPos: number
  ) => {
    const currentBullet = localBullets[index]
    const beforeSelection = currentBullet.substring(0, startPos)
    const afterSelection = currentBullet.substring(endPos)
    const boldedText = `**${selectedText}**`

    const newBullet = beforeSelection + boldedText + afterSelection
    handleBulletChange(index, newBullet)
  }

  const addBullet = () => {
    if (localBullets.length < maxBullets) {
      const newBullets = [...localBullets, '']
      setLocalBullets(newBullets)
    }
  }

  const removeBullet = (index: number) => {
    if (localBullets.length > 1) {
      const newBullets = localBullets.filter((_, i) => i !== index)
      setLocalBullets(newBullets)
      setActiveLine(null)
      onChange(newBullets.filter((bullet) => bullet.trim() !== ''))
    }
  }

  const filled = localBullets.filter((bullet) => bullet.trim() !== '').length
  const spoken = activeLine === null ? null : coachBullet(localBullets[activeLine] ?? '')

  return (
    <div className="space-y-4" role="group" aria-labelledby={`${uid}-label`}>
      <p id={`${uid}-label`} className="text-small font-semibold text-fg">
        {label}{' '}
        <span className="font-normal text-fg-3">
          ({filled} of {maxBullets})
        </span>
      </p>

      <p className="sr-only" aria-live="polite">
        {spoken && activeLine !== null
          ? `Line ${activeLine + 1}: strength ${spoken.strength} of 3. ${spoken.fix.join('. ')}`
          : ''}
      </p>

      {localBullets.map((bullet, index) => (
        <div key={index} data-bold-scope>
          <label htmlFor={`${uid}-line-${index}`} className="sr-only">
            {label}: line {index + 1}
          </label>
          {/* A textarea so a long line wraps on a phone. It stays one line of text: Enter and
              pasted line breaks never reach the value. */}
          <textarea
            id={`${uid}-line-${index}`}
            ref={(el) => {
              inputRefs.current[index] = el
            }}
            rows={2}
            value={bullet}
            onChange={(e) => handleBulletChange(index, e.target.value.replace(/[\r\n]+/g, ' '))}
            onInput={(e) => growToFit(e.currentTarget)}
            onKeyDown={(e) => {
              // One line of text: Enter must not add a line break (and never moves a step).
              if (e.key === 'Enter') e.preventDefault()
            }}
            className={`${inputCls} block min-h-[4.5rem] resize-none [field-sizing:content]`}
            placeholder={placeholder}
          />

          <div className="mt-2 flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1 pt-1">
              <BulletCoachLine text={bullet} />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <BoldButton
                onBold={(selectedText, startPos, endPos) =>
                  handleBoldText(index, selectedText, startPos, endPos)
                }
              />

              {localBullets.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBullet(index)}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-fg-2 ring-1 ring-border-strong transition-colors hover:bg-[#FDECEC] hover:text-[#B42318] ${focusRing}`}
                  title="Remove this line"
                  aria-label={`Remove line ${index + 1}`}
                >
                  <Icon name="close" />
                </button>
              )}
            </div>
          </div>
        </div>
      ))}

      {localBullets.length < maxBullets && (
        <AddButton onClick={addBullet}>Add another line</AddButton>
      )}

      <div className="rounded-2xl bg-sun-soft p-4 text-small text-fg-2">
        <strong className="text-fg">Live coach:</strong> each line is checked as you type against
        the same rules as our ATS checker: an action word first, a number, a length a person can
        skim. Three green bars is a strong line. To bold a keyword, select it and press{' '}
        <strong>B</strong>.
      </div>
    </div>
  )
}

export default BulletPointsInput
