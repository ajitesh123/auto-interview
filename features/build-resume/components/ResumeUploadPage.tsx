'use client'

import { useState, useRef } from 'react'
import { ResumeData } from '../../../lib/resumeStore'
import { Icon, errorBox, kickerCls, okBox, primaryBtn, secondaryBtn } from './ui'

interface ResumeUploadPageProps {
  onUploadComplete: (parsedData: Partial<ResumeData>) => void
  onBack: () => void
}

const ResumeUploadPage = ({ onUploadComplete, onBack }: ResumeUploadPageProps) => {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadMessage, setUploadMessage] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    if (!file) return

    console.log('File selected:', { name: file.name, size: file.size, type: file.type })

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]

    if (!allowedTypes.includes(file.type)) {
      console.log('Invalid file type:', file.type)
      setUploadMessage(
        `Please upload a PDF or Word document (.pdf, .doc, .docx). File type: ${file.type}`
      )
      setTimeout(() => setUploadMessage(null), 5000)
      return
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setUploadMessage('File size must be less than 10MB')
      setTimeout(() => setUploadMessage(null), 5000)
      return
    }

    uploadFile(file)
  }

  const uploadFile = async (file: File) => {
    setIsUploading(true)
    setUploadMessage(null)

    try {
      console.log('Uploading file:', { name: file.name, type: file.type, size: file.size })
      const formData = new FormData()
      formData.append('resume', file)

      const response = await fetch('/api/resume/upload-and-parse', {
        method: 'POST',
        body: formData,
      })

      console.log('Response status:', response.status)
      const result = await response.json()
      console.log('Response result:', result)

      // Log detailed error information
      if (!response.ok) {
        console.log('Error response details:', {
          status: response.status,
          statusText: response.statusText,
          result: result,
        })
      }

      if (!response.ok) {
        // Show more helpful error messages
        if (result.suggestion) {
          throw new Error(`${result.error}. ${result.suggestion}`)
        } else {
          throw new Error(result.error || 'Upload failed')
        }
      }

      if (result.success) {
        setUploadMessage('Resume parsed successfully! Review and edit the information below.')
        onUploadComplete(result.data)
      } else {
        throw new Error(result.message || 'Parsing failed')
      }
    } catch (error) {
      console.error('Error uploading resume:', error)
      const errorMessage = error instanceof Error ? error.message : 'Upload failed'
      setUploadMessage(`Error: ${errorMessage}`)
      console.log('Upload error details:', {
        error,
        file: { name: file.name, size: file.size, type: file.type },
      })
      setTimeout(() => setUploadMessage(null), 5000)
    } finally {
      setIsUploading(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    console.log('File dropped')
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      console.log('Dropped file:', e.dataTransfer.files[0])
      handleFileSelect(e.dataTransfer.files[0])
    } else {
      console.log('No file in drop event')
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('File input changed')
    if (e.target.files && e.target.files[0]) {
      console.log('Selected file from input:', e.target.files[0])
      handleFileSelect(e.target.files[0])
    } else {
      console.log('No file selected')
    }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  const messageIsError =
    !!uploadMessage && (uploadMessage.includes('Error') || uploadMessage.includes('failed'))

  return (
    <div className="w-full">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className={kickerCls}>Bring your old resume</p>
          <h2 className="mt-2 text-h2 font-bold text-fg">Upload your resume</h2>
          <p className="mt-2 text-body text-fg-2">
            We read your experience, education and skills from the file and fill the builder for
            you. Then you check and edit each step.
          </p>
        </div>

        {/* Upload Message */}
        {uploadMessage && (
          <div
            role={messageIsError ? 'alert' : 'status'}
            className={`mb-6 ${messageIsError ? errorBox : okBox}`}
          >
            {uploadMessage}
          </div>
        )}

        {/* Upload Area */}
        <div className="mb-6">
          <div
            className={`relative cursor-pointer rounded-3xl border-2 border-dashed p-6 text-center transition-colors sm:p-10 ${
              dragActive
                ? 'border-signal bg-signal-tint'
                : 'border-border-strong bg-bg hover:border-signal'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={openFileDialog}
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sun text-fg">
              <Icon name="upload" className="h-5 w-5" />
            </div>

            <h3 className="text-h4 font-bold text-fg">
              {isUploading ? 'Reading your resume...' : 'Drop your resume file here'}
            </h3>
            {/* A real button for keyboards; its click bubbles to the drop area, which opens the picker */}
            <button type="button" disabled={isUploading} className={`mt-4 ${primaryBtn}`}>
              Choose a file
            </button>
            <p className="mt-3 text-caption text-fg-3">PDF, DOCX or DOC. Up to 2.5 MB.</p>
            <p className="mx-auto mt-2 max-w-md text-caption text-fg-3">
              This step sends your file to our server, where an AI model reads it to fill the form.
              Prefer not to? Type your details in instead.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileInputChange}
              className="hidden"
              disabled={isUploading}
              aria-label="Resume file"
            />
          </div>
        </div>

        {/* Upload Progress */}
        {isUploading && (
          <div role="status" className="mb-6 rounded-3xl bg-surface p-5 ring-1 ring-border">
            <p className="mb-2 text-small font-semibold text-fg">
              Reading your resume. Please wait, this can take a few seconds.
            </p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-full animate-pulse rounded-full bg-leaf motion-reduce:animate-none"></div>
            </div>
          </div>
        )}

        {/* Supported Formats */}
        <div className="mb-6 rounded-3xl bg-surface p-5 ring-1 ring-border">
          <h3 className="text-small font-bold text-fg">File types that work</h3>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['PDF', 'Saved from Word or Google Docs, not a photo or scan'],
              ['DOCX', 'Word file, the usual kind'],
              ['DOC', 'Older Word file'],
            ].map(([type, note]) => (
              <li key={type} className="flex items-start gap-3 rounded-2xl bg-bg p-3">
                <span className="rounded-full bg-fg px-2.5 py-0.5 text-caption font-bold text-white">
                  {type}
                </span>
                <span className="text-caption text-fg-2">{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-start">
          <button type="button" onClick={onBack} disabled={isUploading} className={secondaryBtn}>
            <span aria-hidden="true">&larr;</span>
            Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResumeUploadPage
