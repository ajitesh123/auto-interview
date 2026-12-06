'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface StoredCoverLetter {
  jobTitle: string
  company: string
  jobDescription: string
  coverLetter: string
}

const CoverLetterResultClient = () => {
  const router = useRouter()
  const [data, setData] = useState<StoredCoverLetter | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.sessionStorage.getItem('coverLetter:lastResult')

    if (!stored) {
      router.replace('/cover-letter')
      return
    }

    try {
      setData(JSON.parse(stored))
    } catch (error) {
      console.error('Failed to parse stored cover letter', error)
      router.replace('/cover-letter')
      return
    }
  }, [router])

  const handleDownload = async () => {
    if (!data) return
    setIsDownloading(true)
    setMessage(null)
    try {
      const response = await fetch('/api/cover-letter/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          coverLetter: data.coverLetter,
          jobTitle: data.jobTitle,
          company: data.company,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate document')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Cover_Letter_${data.company}_${data.jobTitle}.docx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      setMessage('Cover letter downloaded successfully!')
    } catch (error) {
      console.error('Error downloading cover letter:', error)
      setMessage(
        `Error downloading: ${error instanceof Error ? error.message : 'Failed to download'}`
      )
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCopy = async () => {
    if (!data) return
    try {
      await navigator.clipboard.writeText(data.coverLetter)
      setMessage('Cover letter copied to clipboard!')
    } catch (error) {
      console.error('Error copying cover letter:', error)
      setMessage('Failed to copy to clipboard')
    }
  }

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-fg">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-signal border-t-transparent"></div>
          <p className="text-fg-2">Loading your cover letter...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 px-5 py-12 md:px-8">
      <div className="text-center">
        <h1 className="mb-3 text-4xl font-bold text-fg">Your Cover Letter is Ready</h1>
        <p className="text-fg-2">
          Download, copy, or generate another cover letter anytime. This page provides a dedicated
          URL to track completion events.
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border">
          <div className="mb-4 text-sm font-semibold uppercase tracking-wide text-fg-3">
            {data.jobTitle} @ {data.company}
          </div>
          <div className="max-h-[70vh] overflow-y-auto text-sm leading-relaxed text-fg">
            {data.coverLetter.split('\n').map((line, index) => (
              <p key={index} className="mb-3">
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-surface p-6 text-fg shadow-lift ring-1 ring-border">
          <h2 className="mb-4 text-2xl font-bold text-fg">Next Steps</h2>
          <ul className="mb-6 space-y-3 text-fg-2">
            <li>• Review the generated cover letter</li>
            <li>• Download as DOCX or copy to clipboard</li>
            <li>• Return to the builder to create another version</li>
          </ul>

          {message && (
            <div
              className={`mb-4 rounded-2xl p-3 text-sm ${
                message.toLowerCase().startsWith('error')
                  ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                  : 'bg-leaf-soft text-leaf-ink ring-1 ring-leaf/30'
              }`}
            >
              {message}
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex w-full items-center justify-center rounded-full bg-signal px-5 py-2.5 font-semibold text-white transition-colors hover:bg-signal-strong disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isDownloading ? 'Preparing DOCX...' : 'Download DOCX'}
            </button>
            <button
              onClick={handleCopy}
              className="w-full rounded-full bg-surface px-5 py-2.5 font-semibold text-fg ring-1 ring-border transition-colors hover:bg-muted"
            >
              Copy to Clipboard
            </button>
            <button
              onClick={() => router.push('/cover-letter')}
              className="w-full rounded-full bg-surface px-5 py-2.5 font-semibold text-fg ring-1 ring-border transition-colors hover:bg-muted"
            >
              Create Another Cover Letter
            </button>
          </div>

          <div className="mt-6 rounded-2xl bg-signal-tint p-4 text-signal-ink">
            <h3 className="mb-2 text-sm font-bold">Job Description Reference</h3>
            <p className="text-sm">{data.jobDescription}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoverLetterResultClient
