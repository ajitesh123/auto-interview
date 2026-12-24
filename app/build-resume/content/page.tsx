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

  return (
    <DomainLayout currentPath="/free-resume-builder">
      <ResumeBuilder initialTemplate={selectedTemplate} initialData={saved as never} />
    </DomainLayout>
  )
}
