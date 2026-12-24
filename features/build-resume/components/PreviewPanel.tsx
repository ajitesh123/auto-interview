'use client'

import { useState, useEffect } from 'react'
import { ResumeData } from '../../../lib/resumeStore'
import { Spinner, errorBox, kickerCls } from './ui'

interface PreviewPanelProps {
  resumeData: ResumeData
  template: 'harvard' | 'lbs' | 'stanford'
  resumeId?: string | null
}

const PreviewPanel = ({ resumeData, template, resumeId }: PreviewPanelProps) => {
  const [previewHTML, setPreviewHTML] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // a slow earlier reply must not overwrite a newer one
    const ctrl = new AbortController()
    const generatePreview = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch('/api/resume/generate-pdf', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            resumeId: resumeId || 'preview',
            template,
            data: resumeData,
            preview: true,
          }),
          signal: ctrl.signal,
        })

        if (!response.ok) {
          throw new Error(`Failed to generate preview: ${response.status}`)
        }

        const html = await response.text()
        setPreviewHTML(html)
      } catch (err) {
        if (ctrl.signal.aborted) return
        console.error('Error generating preview:', err)
        setError(err instanceof Error ? err.message : 'Failed to generate preview')
        setPreviewHTML('')
      } finally {
        if (!ctrl.signal.aborted) setIsLoading(false)
      }
    }

    generatePreview()
    return () => ctrl.abort()
  }, [resumeData, template, resumeId])

  return (
    <div className="h-[70vh] w-full overflow-hidden rounded-3xl bg-surface shadow-lift ring-1 ring-border lg:sticky lg:top-20 lg:h-[calc(100vh-11rem)]">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
          <h3 className={kickerCls}>Live preview</h3>
          <p className="text-caption text-fg-3" role="status">
            {isLoading ? (
              <span className="inline-flex items-center gap-1.5">
                <Spinner className="h-3.5 w-3.5" />
                Updating...
              </span>
            ) : (
              'Updates as you type'
            )}
          </p>
        </div>

        {/* Simple scrollable preview */}
        <div
          // A scrolling area must take keyboard focus, or arrow keys cannot scroll it.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          role="region"
          aria-label="Resume preview"
          className="flex-1 overflow-auto bg-white p-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal"
        >
          {error ? (
            <div className="flex h-full items-center justify-center">
              <p role="alert" className={`text-center ${errorBox}`}>
                {error}
              </p>
            </div>
          ) : previewHTML ? (
            <div dangerouslySetInnerHTML={{ __html: previewHTML }} style={{ color: '#000000' }} />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-small text-fg-3">Loading live preview...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PreviewPanel
