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
    // Try to find the input element
    let inputElement: HTMLInputElement | HTMLTextAreaElement | null = null

    if (inputRef && inputRef.current) {
      inputElement = inputRef.current
    } else {
      // Fallback: find the nearest input element
      const button = buttonRef.current
      if (button) {
        const container = button.closest('[data-bold-scope], .flex')
        if (container) {
          inputElement = container.querySelector('input, textarea') as
            | HTMLInputElement
            | HTMLTextAreaElement
        }
      }
    }

    if (!inputElement) {
      console.log('No input element found')
      return
    }

    const startPos = inputElement.selectionStart || 0
    const endPos = inputElement.selectionEnd || 0

    if (startPos === endPos) {
      // No text selected
      console.log('No text selected')
      return
    }

    const selectedText = inputElement.value.substring(startPos, endPos).trim()

    if (selectedText.length === 0) {
      console.log('No text selected')
      return
    }

    console.log('Selected text:', selectedText, 'from', startPos, 'to', endPos)

    // Call the parent's bold handler
    onBold(selectedText, startPos, endPos)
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
