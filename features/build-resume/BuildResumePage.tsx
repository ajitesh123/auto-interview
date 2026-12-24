'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ResumeBuilder from './components/ResumeBuilder'
import ResumeUploadPage from './components/ResumeUploadPage'
import InitialTemplateSelection from './components/InitialTemplateSelection'
import { ResumeData } from '../../lib/resumeStore'
import { Icon, kickerCls, primaryBtn, secondaryBtn } from './components/ui'

const BuildResumePage = () => {
  const router = useRouter()
  const [hasResume, setHasResume] = useState<boolean | null>(null)
  const [parsedResumeData, setParsedResumeData] = useState<Partial<ResumeData> | null>(null)
  const [pendingParsedResumeData, setPendingParsedResumeData] =
    useState<Partial<ResumeData> | null>(null)
  const [showUploadPage, setShowUploadPage] = useState(false)
  const [showTemplateSelection, setShowTemplateSelection] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<'harvard' | 'lbs' | 'stanford' | null>(
    null
  )

  const handleUploadComplete = (parsedData: Partial<ResumeData>) => {
    setPendingParsedResumeData(parsedData)
    setShowUploadPage(false)
    setShowTemplateSelection(true)
  }

  const handleBackFromUpload = () => {
    setShowUploadPage(false)
  }

  const handleStartBuilding = () => {
    router.push('/build-resume/templates')
  }

  const handleTemplateSelected = (template: 'harvard' | 'lbs' | 'stanford') => {
    setSelectedTemplate(template)
    setShowTemplateSelection(false)
    setParsedResumeData(pendingParsedResumeData)
    setPendingParsedResumeData(null)
    setHasResume(false)
  }

  // Show Upload Page FIRST - this takes priority
  if (showUploadPage) {
    return (
      <ResumeUploadPage onUploadComplete={handleUploadComplete} onBack={handleBackFromUpload} />
    )
  }

  // Show Template Selection when user clicks "Create from scratch"
  if (showTemplateSelection) {
    return <InitialTemplateSelection onSelect={handleTemplateSelected} />
  }

  if (hasResume === null) {
    return (
      <div className="w-full">
        {/* Main Action Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Card 1: Create from Scratch */}
          <div className="flex flex-col justify-between rounded-3xl bg-sun-soft p-5 sm:p-8">
            <div>
              <p className={kickerCls}>Recommended</p>
              <h2 className="mt-2 text-h3 font-bold text-fg">Make a new resume</h2>
              <p className="mt-2 text-body text-fg-2">
                Fill in 7 short steps and download a Word file. Pick from three one-column layouts:
                Classic, Business school or Compact. No AI, no sign-up.
              </p>
            </div>

            <button
              onClick={handleStartBuilding}
              type="button"
              className={`mt-6 w-full ${primaryBtn}`}
            >
              Pick a layout and start
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>

          {/* Card 2: Check the resume you have */}
          <div className="flex flex-col justify-between rounded-3xl bg-bg p-5 ring-1 ring-border sm:p-8">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.08em] text-fg-2">
                Already have one
              </p>
              <h2 className="mt-2 text-h3 font-bold text-fg">Check the resume you have</h2>
              <p className="mt-2 text-body text-fg-2">
                Paste your resume and a job post into the free keyword checker to see which skills
                are missing and 8 format checks. It runs in your browser.
              </p>
            </div>

            <a href="/resume-keyword-checker" className={`mt-6 w-full ${secondaryBtn}`}>
              Open the keyword checker
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Feature checklist */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {[
            'Free, no sign-up',
            'One column, plain text a parser can read',
            'Download as Word (.docx)',
          ].map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-1.5 rounded-full bg-leaf-soft px-3 py-1.5 text-caption font-semibold text-leaf-ink"
            >
              <Icon name="check" className="h-3.5 w-3.5" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  // Create New Resume Flow (with or without pre-filled data)
  if (hasResume === false) {
    return (
      <ResumeBuilder
        initialData={parsedResumeData || undefined}
        initialTemplate={selectedTemplate || undefined}
      />
    )
  }

  // This should never be reached, but just in case
  return <ResumeBuilder initialData={undefined} initialTemplate={undefined} />
}

export default BuildResumePage
