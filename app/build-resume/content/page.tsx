'use client'

import { useState, useEffect } from 'react'
import ResumeBuilder from '../../../features/build-resume/components/ResumeBuilder'
import DomainLayout from '@/components/domain/DomainLayout'

export default function ContentPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<'harvard' | 'lbs' | 'stanford'>(
    'harvard'
  )
  const [isLoading, setIsLoading] = useState(true)
  // What the person already typed (saved when they reached the download step), so that coming
  // back to fix a line does not start from an empty form.
  const [saved, setSaved] = useState<Record<string, unknown> | undefined>(undefined)

  // Load selected template from session storage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedTemplate = window.sessionStorage.getItem('resumeBuilder:template')
        if (savedTemplate) {
          setSelectedTemplate(savedTemplate as 'harvard' | 'lbs' | 'stanford')
        }
        const last = window.sessionStorage.getItem('resumeBuilder:lastResumeData')
        if (last) setSaved(JSON.parse(last))
      } catch (error) {
        console.error('Failed to load template from session storage:', error)
      }
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return null
  }

  const savedName =
    (saved as { contact?: { name?: string } } | undefined)?.contact?.name?.trim() || ''
  const startNew = () => {
    try {
      for (const k of ['lastResumeData', 'lastResumeId', 'lastTemplate'])
        window.sessionStorage.removeItem(`resumeBuilder:${k}`)
    } catch {
      /* ignore */
    }
    window.location.reload()
  }

  return (
    <DomainLayout currentPath="/free-resume-builder">
      {saved && (
        <div className="mx-auto mt-4 flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <p className="rounded-2xl bg-sun-soft px-4 py-2.5 text-small text-fg">
            {savedName === 'Your Name'
              ? 'This is a sample CV to edit. Change every line to your own, starting with your name.'
              : `We brought back the resume you were working on in this tab${savedName ? ` (${savedName})` : ''}. Not yours?`}
          </p>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-border-strong hover:bg-sun-soft"
          >
            Start with a blank one
          </button>
        </div>
      )}
      <ResumeBuilder initialTemplate={selectedTemplate} initialData={saved as never} />
    </DomainLayout>
  )
}
