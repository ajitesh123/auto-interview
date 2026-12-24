'use client'

import { useState, useEffect, useRef } from 'react'
import TemplateCards, { templateName } from './TemplateCards'
import {
  Icon,
  Spinner,
  errorBox,
  focusRing,
  kickerCls,
  okBox,
  primaryBtn,
  secondaryBtn,
} from './ui'
import { ResumeData } from '../../../lib/resumeStore'
import { generateDOCX } from '../../../lib/docxGenerator'

interface TemplateSelectionPageProps {
  resumeData: ResumeData
  resumeId: string
  onBack: () => void
  initialTemplate?: 'harvard' | 'lbs' | 'stanford'
}

const TemplateSelectionPage = ({
  resumeData,
  resumeId,
  onBack,
  initialTemplate,
}: TemplateSelectionPageProps) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [previewHTML, setPreviewHTML] = useState<string>('')
  const [selectedTemplate, setSelectedTemplate] = useState<'harvard' | 'lbs' | 'stanford'>(
    initialTemplate || 'harvard'
  )

  // Debug log to track when component is rendered
  console.log('TemplateSelectionPage rendered with resumeId:', resumeId)

  // Preview is now only loaded when user clicks "Preview Resume" button

  // Preview dialog: focus moves into it, Escape closes it, focus goes back to where it was.
  const closePreviewRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!showPreview) return
    const opener = document.activeElement as HTMLElement | null
    closePreviewRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPreview(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [showPreview])

  const loadPreview = async (template: 'harvard' | 'lbs' | 'stanford' = selectedTemplate) => {
    try {
      console.log('Loading preview with resumeId:', resumeId, 'template:', template)
      const response = await fetch('/api/resume/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeId,
          template,
          data: resumeData,
          preview: true,
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Preview generation failed:', response.status, errorText)
        throw new Error(`Failed to generate preview: ${response.status} ${errorText}`)
      }

      const html = await response.text()
      setPreviewHTML(html)
      setShowPreview(true)
    } catch (error) {
      console.error('Error generating preview:', error)
      setDownloadMessage(
        `Error generating preview: ${error instanceof Error ? error.message : 'Unknown error'}`
      )
      setTimeout(() => setDownloadMessage(null), 5000)
    }
  }

  const handleTemplateSelect = (template: 'harvard' | 'lbs' | 'stanford') => {
    setSelectedTemplate(template)
    // Preview will be loaded when user clicks "Preview Resume" button
  }

  const handlePreview = async () => {
    try {
      const response = await fetch('/api/resume/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeId,
          template: selectedTemplate,
          data: resumeData,
          preview: true,
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Preview generation failed:', response.status, errorText)
        throw new Error(`Failed to generate preview: ${response.status} ${errorText}`)
      }

      const html = await response.text()

      // Use modal popup for all templates
      setPreviewHTML(html)
      setShowPreview(true)
    } catch (error) {
      console.error('Error generating preview:', error)
      setDownloadMessage(
        'Error: the preview did not load. Check your connection and tap Preview again.'
      )
      setTimeout(() => setDownloadMessage(null), 5000)
    }
  }

  const handleDownload = async () => {
    setIsGenerating(true)
    setDownloadMessage(null)

    try {
      // Generate DOCX using client-side generation
      await generateDOCX(resumeData, selectedTemplate)

      setDownloadMessage('Resume downloaded successfully!')
      setTimeout(() => setDownloadMessage(null), 3000)
    } catch (error) {
      console.error('Error generating DOCX:', error)
      setDownloadMessage('Error: the Word file was not made. Tap Download again.')
      setTimeout(() => setDownloadMessage(null), 5000)
    } finally {
      setIsGenerating(false)
    }
  }

  const messageIsError = !!downloadMessage && downloadMessage.includes('Error')

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Header */}
        <div className="mb-6 max-w-3xl sm:mb-8">
          <p className={kickerCls}>Step 3 of 3: Download</p>
          <h1 className="mt-2 text-h1 font-bold text-fg">Your resume is ready</h1>
          <p className="mt-3 text-body text-fg-2">
            Pick a layout, look at the preview and download a Word (.docx) file.
          </p>
        </div>

        {/* Success Message */}
        <div className="mb-6 flex items-start gap-3 rounded-3xl bg-leaf-soft p-5 sm:mb-8">
          <Icon name="check" className="mt-0.5 h-5 w-5 text-leaf-ink" />
          <div>
            <h2 className="text-h4 font-bold text-fg">Your sections are filled in</h2>
            <p className="mt-1 text-small text-fg-2">
              Before you send it, paste it and the job post into the free resume keyword checker.
            </p>
          </div>
        </div>

        <TemplateCards selected={selectedTemplate} onSelect={handleTemplateSelect} />

        {/* Download Message / Status */}
        {downloadMessage && (
          <div
            role={messageIsError ? 'alert' : 'status'}
            className={`mt-6 flex items-center gap-2.5 ${messageIsError ? errorBox : okBox}`}
          >
            <Icon name={messageIsError ? 'alert' : 'check'} className="h-5 w-5" />
            {downloadMessage}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
          <button type="button" onClick={onBack} className={secondaryBtn}>
            <span aria-hidden="true">&larr;</span>
            Builder home
          </button>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={handlePreview} className={secondaryBtn}>
              Preview resume
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isGenerating}
              className={primaryBtn}
            >
              {isGenerating ? (
                <>
                  <Spinner />
                  Making your file...
                </>
              ) : (
                <>
                  <Icon name="download" />
                  Download Word file (.docx)
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-fg/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-surface shadow-lift ring-1 ring-border sm:rounded-3xl">
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
              <h2 id="resume-preview-title" className="text-h4 font-bold text-fg">
                Preview: {templateName(selectedTemplate)} layout
              </h2>
              <button
                ref={closePreviewRef}
                type="button"
                onClick={() => setShowPreview(false)}
                aria-label="Close preview"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-fg-2 ring-1 ring-border transition-colors hover:bg-sun-soft ${focusRing}`}
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto bg-bg p-3 sm:p-4">
              <div
                className="min-h-[50vh] w-full overflow-x-auto rounded-2xl bg-white p-4 ring-1 ring-border sm:p-6"
                style={{ color: '#000000' }}
                dangerouslySetInnerHTML={{ __html: previewHTML }}
              />
            </div>
            <div className="flex justify-end gap-3 border-t border-border bg-surface px-5 py-3">
              <button type="button" onClick={() => setShowPreview(false)} className={secondaryBtn}>
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPreview(false)
                  handleDownload()
                }}
                className={primaryBtn}
              >
                Download Word file
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TemplateSelectionPage
