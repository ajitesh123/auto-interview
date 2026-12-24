'use client'

import { useState } from 'react'
import TemplateCards, { templateName } from './TemplateCards'
import { kickerCls, primaryBtn } from './ui'

interface InitialTemplateSelectionProps {
  onSelect: (template: 'harvard' | 'lbs' | 'stanford') => void
}

const InitialTemplateSelection = ({ onSelect }: InitialTemplateSelectionProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<'harvard' | 'lbs' | 'stanford' | null>(
    null
  )

  const handleTemplateSelect = (template: 'harvard' | 'lbs' | 'stanford') => {
    setSelectedTemplate(template)
  }

  const handleContinue = () => {
    if (selectedTemplate) {
      onSelect(selectedTemplate)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 max-w-3xl sm:mb-8">
        <p className={kickerCls}>Step 1 of 3: Pick a layout</p>
        <h1 className="mt-2 text-h1 font-bold text-fg">Choose how your resume looks</h1>
        <p className="mt-3 text-body text-fg-2">
          All three are one column and easy for hiring software to read. You can switch again before
          you download.
        </p>
      </div>

      <TemplateCards selected={selectedTemplate} onSelect={handleTemplateSelect} />

      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        {!selectedTemplate && (
          <p id="template-continue-hint" className="text-small text-fg-2">
            Pick a layout to continue.
          </p>
        )}
        <button
          type="button"
          onClick={handleContinue}
          disabled={!selectedTemplate}
          aria-describedby={!selectedTemplate ? 'template-continue-hint' : undefined}
          className={primaryBtn}
        >
          {selectedTemplate ? (
            <>
              Continue with {templateName(selectedTemplate)}
              <span aria-hidden="true">&rarr;</span>
            </>
          ) : (
            'Continue'
          )}
        </button>
      </div>
    </div>
  )
}

export default InitialTemplateSelection
