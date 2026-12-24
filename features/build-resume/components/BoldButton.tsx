'use client'

import { useRef } from 'react'
import { focusRing } from './ui'

interface BoldButtonProps {
  onBold: (selectedText: string, startPos: number, endPos: number) => void
  disabled?: boolean
  inputRef?: React.RefObject<HTMLInputElement | HTMLTextAreaElement>
}

const BoldButton = ({ onBold, disabled = false, inputRef }: BoldButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleBoldClick = () => {
    // The field this button belongs to is the one inside the same [data-bold-scope] wrapper.
    // Looked up at click time: a ref captured during render is still empty on the first render.
    const scope = buttonRef.current?.closest('[data-bold-scope]')
    const inputElement =
      scope?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        'input[type="text"], textarea'
      ) ??
      inputRef?.current ??
      null
    if (!inputElement) return

    const startPos = inputElement.selectionStart || 0
    const endPos = inputElement.selectionEnd || 0
    if (startPos === endPos) return

    // Bold only the words: spaces at either end of the selection stay outside the marks.
    const raw = inputElement.value.substring(startPos, endPos)
    const selectedText = raw.trim()
    if (selectedText.length === 0) return
    const from = startPos + (raw.length - raw.trimStart().length)

    onBold(selectedText, from, from + selectedText.length)
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleBoldClick}
      disabled={disabled}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-fg ring-1 ring-border-strong transition-colors hover:bg-sun-soft disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
      title="Bold: select some words first, then press B"
      aria-label="Make the selected words bold"
    >
      <span aria-hidden="true" className="text-body font-bold leading-none">
        B
      </span>
    </button>
  )
}

export default BoldButton
