'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'
import {
  Icon,
  Spinner,
  StepNavContext,
  errorBox,
  focusRing,
  kickerCls,
  okBox,
  primaryPill,
  secondaryBtn,
  secondaryPill,
} from './ui'

interface ResumeBuilderLayoutProps {
  children: ReactNode
  currentSection: number
  onNext: () => void
  onPrevious: () => void
  onSectionChange: (section: number) => void
  onSave: () => void
  isSaving?: boolean
  saveMessage?: string | null
  totalSections?: number
  isResumeSaved?: boolean
  validationErrors?: string[]
  previewPanel?: ReactNode
}

// `short` is the pill label on a phone; `required` matches the checks in ResumeBuilder
// (only Contact and Education stop you from moving on).
const SECTIONS = [
  { name: 'Contact', short: 'Contact', required: true },
  { name: 'Education', short: 'Education', required: true },
  { name: 'Experience', short: 'Experience', required: false },
  { name: 'Positions of Responsibility', short: 'Positions', required: false },
  { name: 'Projects', short: 'Projects', required: false },
  { name: 'Certifications', short: 'Certificates', required: false },
  { name: 'Skills and Interests', short: 'Skills', required: false },
]

const ResumeBuilderLayout = ({
  children,
  currentSection,
  onNext,
  onPrevious,
  onSectionChange,
  onSave,
  isSaving = false,
  saveMessage = null,
  totalSections = SECTIONS.length,
  validationErrors = [],
  previewPanel,
}: ResumeBuilderLayoutProps) => {
  const progress = ((currentSection + 1) / totalSections) * 100
  const step = SECTIONS[currentSection]
  const [showPreview, setShowPreview] = useState(false)
  const pillsRef = useRef<HTMLOListElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  // Keep the current pill in view inside its own scroller, and start each new step from its top
  // (on a phone "Next" is pressed at the bottom of a long form).
  useEffect(() => {
    const list = pillsRef.current
    const pill = list?.querySelector<HTMLElement>('[aria-current="step"]')
    if (list && pill && typeof list.scrollTo === 'function') {
      list.scrollTo({
        left: pill.offsetLeft - (list.clientWidth - pill.offsetWidth) / 2,
        behavior: 'smooth',
      })
    }
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [currentSection])

  const isLast = currentSection >= totalSections - 1
  const saveIsError =
    !!saveMessage &&
    (saveMessage.startsWith('Could not') ||
      saveMessage.includes('Error') ||
      saveMessage.includes('Failed'))

  return (
    <div className="w-full bg-bg">
      {/* Where am I: step count, progress bar, step pills */}
      <div ref={topRef} className="scroll-mt-16 border-b border-border bg-bg">
        <div className="mx-auto max-w-7xl px-4 pb-3 pt-5 sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className={kickerCls}>
              Step {currentSection + 1} of {totalSections}
              {step ? `: ${step.name}` : ''}
            </p>
            {step && (
              <p className="text-caption font-semibold text-fg-2">
                {step.required ? 'Required step' : 'Optional step: skip it if it does not apply'}
              </p>
            )}
          </div>
          <div
            role="progressbar"
            aria-label="Resume progress"
            aria-valuemin={1}
            aria-valuemax={totalSections}
            aria-valuenow={currentSection + 1}
            aria-valuetext={`Step ${currentSection + 1} of ${totalSections}`}
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-leaf transition-[width] duration-300 ease-out motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>

          <nav aria-label="Resume steps" className="-mx-4 mt-3 sm:mx-0">
            <ol
              ref={pillsRef}
              className="relative flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {SECTIONS.map((section, index) => {
                const isCurrent = index === currentSection
                const isBefore = index < currentSection
                return (
                  <li key={section.name} className="shrink-0">
                    <button
                      onClick={() => onSectionChange(index)}
                      type="button"
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-small font-semibold ring-1 transition-colors ${focusRing} ${
                        isCurrent
                          ? 'bg-fg text-white ring-fg'
                          : isBefore
                            ? 'bg-leaf-soft text-fg ring-border hover:bg-sun-soft'
                            : 'bg-surface text-fg-2 ring-border hover:bg-sun-soft'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-caption font-bold ${
                          isCurrent
                            ? 'bg-white text-fg'
                            : isBefore
                              ? 'bg-leaf text-white'
                              : 'bg-bg text-fg-2 ring-1 ring-border'
                        }`}
                      >
                        {isBefore ? <Icon name="check" className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      <span className="sm:hidden">{section.short}</span>
                      <span className="hidden sm:inline">{section.name}</span>
                      {isBefore && <span className="sr-only">(earlier step)</span>}
                      {isCurrent && <span className="sr-only">(current step)</span>}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
          <p className="mt-2 text-caption text-fg-3">
            Contact and Education are required. The other five steps are optional.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1800px] px-3 pb-28 pt-5 sm:px-6 sm:pt-8">
        {previewPanel && (
          <div className="mb-4 lg:hidden">
            <button
              type="button"
              aria-expanded={showPreview}
              aria-controls="resume-live-preview"
              onClick={() => setShowPreview((v) => !v)}
              className={`${secondaryBtn} w-full`}
            >
              {showPreview ? 'Hide preview' : 'Preview my resume'}
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_500px] lg:gap-6 xl:grid-cols-[1.3fr_550px]">
          {/* Left Column - Form Content */}
          <div className="order-2 min-w-0 lg:order-1">
            {/* Validation Errors */}
            {validationErrors.length > 0 && (
              <div role="alert" className={`mb-4 ${errorBox}`}>
                <div className="flex items-start gap-2.5">
                  <Icon name="alert" className="mt-0.5 h-5 w-5" />
                  <div>
                    <h3 className="font-bold">Fix these to move on:</h3>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5">
                      {validationErrors.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* "Skip this step" inside a step does what Next does */}
            <StepNavContext.Provider value={{ onNext, isLast }}>
              <div className="rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border sm:p-8">
                {children}
              </div>
            </StepNavContext.Provider>
          </div>

          {/* Right Column - Preview Panel: beside the form on desktop, behind the toggle on a phone */}
          {previewPanel && (
            <div
              id="resume-live-preview"
              className={`order-1 min-w-0 lg:order-2 lg:block ${showPreview ? 'block' : 'hidden'}`}
            >
              {previewPanel}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Buttons. The owl sits above this bar (bottom-24), so the bar stays one row tall;
          the save message is a short strip on top of it that leaves the owl's corner free. */}
      <div className="sticky bottom-0 z-30 border-t border-border bg-bg/95 px-3 py-2.5 backdrop-blur-md sm:px-6">
        {/* Always in the page so screen readers announce the text when it arrives. It sits next to
            the Save button because on a phone the top of the form is far out of view. */}
        <div aria-live="polite" aria-atomic="true" className="mx-auto max-w-7xl">
          {saveMessage && (
            <p
              className={`mb-2 mr-16 flex items-start gap-2 !px-3 !py-2 sm:mr-20 ${
                saveIsError ? errorBox : okBox
              }`}
            >
              <Icon name={saveIsError ? 'alert' : 'check'} className="mt-0.5 h-4 w-4" />
              <span>
                {saveIsError && <span className="sr-only">Error: </span>}
                {saveMessage}
              </span>
            </p>
          )}
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <button
            onClick={onPrevious}
            disabled={currentSection === 0}
            type="button"
            className={`${secondaryPill} px-4 sm:px-5`}
          >
            <span aria-hidden="true">&larr;</span>
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Previous</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onSave}
              disabled={isSaving}
              type="button"
              aria-busy={isSaving}
              className={`${secondaryPill} px-4 sm:px-5`}
            >
              {isSaving ? (
                <>
                  <Spinner />
                  Saving...
                </>
              ) : (
                <>
                  <span className="sm:hidden">Save</span>
                  <span className="hidden sm:inline">Save Draft</span>
                </>
              )}
            </button>

            {!isLast ? (
              <button onClick={onNext} type="button" className={`${primaryPill} px-4 sm:px-6`}>
                Next
                <span aria-hidden="true">&rarr;</span>
              </button>
            ) : (
              <button
                onClick={onNext}
                disabled={isSaving}
                type="button"
                className={`${primaryPill} px-4 disabled:cursor-wait sm:px-6`}
              >
                {isSaving ? (
                  'Saving…'
                ) : (
                  <>
                    <span className="sm:hidden">Finish</span>
                    <span className="hidden sm:inline">Finish &amp; Download</span>
                    <span aria-hidden="true">&rarr;</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilderLayout
