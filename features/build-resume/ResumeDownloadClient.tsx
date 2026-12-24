'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import TemplateSelectionPage from './components/TemplateSelectionPage'
import { ResumeData } from '@/lib/resumeStore'
import { scoreBuiltResume } from '@/data/atsFileCheck/builderScore'
import Link from 'next/link'
import { Spinner, cardCls, kickerCls, primaryBtn, secondaryBtn } from './components/ui'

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
      const parsed = JSON.parse(storedData)
      if (!parsed || typeof parsed !== 'object') throw new Error('empty resume data')
      setResumeData(parsed)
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
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <div className="text-center text-fg">
          <Spinner className="mx-auto mb-4 h-8 w-8" />
          <p className="text-small text-fg-2">Preparing your download options...</p>
        </div>
      </div>
    )
  }

  const built = scoreBuiltResume(resumeData)

  return (
    <>
      {built && (
        <div className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
          <div className={cardCls}>
            <div className="flex flex-wrap items-center gap-5">
              <div
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-h2 font-bold text-fg ${
                  built.score >= 85
                    ? 'bg-leaf-soft'
                    : built.score >= 60
                      ? 'bg-sun-soft'
                      : 'bg-[#FDECEC]'
                }`}
                role="img"
                aria-label={`Writing score ${built.score} out of 100`}
              >
                {built.score}
              </div>
              <div className="min-w-0 flex-1">
                <p className={kickerCls}>Before you download</p>
                <p className="mt-1 text-h3 font-bold text-fg">
                  {built.score >= 85
                    ? 'Your lines are strong. Ready to send.'
                    : built.score >= 60
                      ? 'Good. One or two fixes will lift it.'
                      : 'Worth ten more minutes before you send it.'}
                </p>
                <p className="mt-1 text-small text-fg-2">
                  Writing score out of 100, by the same rules as our ATS checker. {built.good} of{' '}
                  {built.total} checks pass. The score is worked out in your browser by fixed rules,
                  with no AI.
                </p>
              </div>
            </div>
            {built.fixes.length > 0 && (
              <ol className="mt-5 space-y-3">
                {built.fixes.map((f, i) => (
                  <li key={f.label} className="flex gap-3 rounded-2xl bg-sun-soft p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-small text-fg-2">
                      <span className="font-semibold text-fg">{f.label}.</span> {f.detail} {f.fix}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/build-resume/content" className={primaryBtn}>
                Go back and fix
              </Link>
              <a href="#download-options" className={secondaryBtn}>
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
