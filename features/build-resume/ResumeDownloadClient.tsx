'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import TemplateSelectionPage from './components/TemplateSelectionPage'
import { ResumeData } from '@/lib/resumeStore'
import { scoreBuiltResume } from '@/data/atsFileCheck/builderScore'
import Link from 'next/link'

type TemplateOption = 'harvard' | 'lbs' | 'stanford'

const STORAGE_KEYS = {
  data: 'resumeBuilder:lastResumeData',
  id: 'resumeBuilder:lastResumeId',
  template: 'resumeBuilder:lastTemplate',
}

const ResumeDownloadClient = () => {
  const router = useRouter()
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [resumeId, setResumeId] = useState<string | null>(null)
  const [initialTemplate, setInitialTemplate] = useState<TemplateOption>('harvard')
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const storedData = window.sessionStorage.getItem(STORAGE_KEYS.data)
    const storedId = window.sessionStorage.getItem(STORAGE_KEYS.id)
    const storedTemplate = window.sessionStorage.getItem(
      STORAGE_KEYS.template
    ) as TemplateOption | null

    if (!storedData || !storedId) {
      router.replace('/free-resume-builder')
      return
    }

    try {
      setResumeData(JSON.parse(storedData))
      setResumeId(storedId)
      if (storedTemplate && ['harvard', 'lbs', 'stanford'].includes(storedTemplate)) {
        setInitialTemplate(storedTemplate)
      }
      setIsReady(true)
    } catch (error) {
      console.error('Failed to parse stored resume data', error)
      router.replace('/free-resume-builder')
    }
  }, [router])

  if (!isReady || !resumeData || !resumeId) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#171717] border-t-transparent"></div>
          <p className="text-sm text-[#666666]">Preparing your download options...</p>
        </div>
      </div>
    )
  }

  const built = scoreBuiltResume(resumeData)

  return (
    <>
      {built && (
        <div className="mx-auto mt-28 max-w-3xl px-4">
          <div className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_-12px_rgba(20,20,20,0.18)] ring-1 ring-[#ebebeb] sm:p-8">
            <div className="flex flex-wrap items-center gap-5">
              <div
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-[#141414] ${
                  built.score >= 85
                    ? 'bg-[#E8F5EC]'
                    : built.score >= 60
                      ? 'bg-[#FFF6D6]'
                      : 'bg-[#FDECEC]'
                }`}
                aria-label={`Writing score ${built.score} out of 100`}
              >
                {built.score}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#4A6CF7]">
                  Before you download
                </p>
                <p className="mt-1 text-xl font-bold text-[#141414]">
                  {built.score >= 85
                    ? 'Your lines are strong. Ready to send.'
                    : built.score >= 60
                      ? 'Good. One or two fixes will lift it.'
                      : 'Worth ten more minutes before you send it.'}
                </p>
                <p className="mt-1 text-sm text-[#666666]">
                  Writing score out of 100, by the same rules as our ATS checker. {built.good} of{' '}
                  {built.total} checks pass. The score is worked out in your browser by fixed rules,
                  with no AI.
                </p>
              </div>
            </div>
            {built.fixes.length > 0 && (
              <ol className="mt-5 space-y-3">
                {built.fixes.map((f, i) => (
                  <li key={f.label} className="flex gap-3 rounded-2xl bg-[#F7F5F0] p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#141414] text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#666666]">
                      <span className="font-semibold text-[#141414]">{f.label}.</span> {f.detail}{' '}
                      {f.fix}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/build-resume/content"
                className="inline-flex min-h-11 items-center rounded-full bg-[#141414] px-5 text-sm font-semibold text-white"
              >
                Go back and fix
              </Link>
              <a
                href="#download-options"
                className="inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold text-[#141414] ring-1 ring-[#d4d4d4]"
              >
                Download as it is ↓
              </a>
            </div>
          </div>
        </div>
      )}
      <div id="download-options" className="scroll-mt-24">
        <TemplateSelectionPage
          resumeData={resumeData}
          resumeId={resumeId}
          onBack={() => router.push('/free-resume-builder')}
          initialTemplate={initialTemplate}
        />
      </div>
    </>
  )
}

export default ResumeDownloadClient
