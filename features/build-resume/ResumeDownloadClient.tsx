'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Export from '@/components/resumeGame/Export'
import { ResumeData } from '@/lib/resumeStore'
import { scoreBuiltResume } from '@/data/atsFileCheck/builderScore'
import { findSampleText } from '@/lib/cvPrefill'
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

    // Some browsers block storage; then there is nothing to download, so go back to the start.
    let storedData: string | null = null
    let storedId: string | null = null
    let storedTemplate: TemplateOption | null = null
    try {
      storedData = window.sessionStorage.getItem(STORAGE_KEYS.data)
      storedId = window.sessionStorage.getItem(STORAGE_KEYS.id)
      storedTemplate = window.sessionStorage.getItem(STORAGE_KEYS.template) as TemplateOption | null
    } catch {
      router.replace('/free-resume-builder')
      return
    }

    if (!storedData || !storedId) {
      router.replace('/free-resume-builder')
      return
    }

    try {
      const parsed = JSON.parse(storedData)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
        throw new Error('empty resume data')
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
  // Text left over from one of our sample CVs: placeholders or the "(fictional)" mark.
  const sampleLeft = findSampleText(resumeData)
  const hasSample = sampleLeft.length > 0
  // "Ready to send" needs strong lines AND a resume of a sensible length.
  const tier = !built ? 0 : built.score >= 85 && built.lengthOk ? 3 : built.score >= 60 ? 2 : 1

  return (
    <>
      {(built || hasSample) && (
        <div className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
          <div className={cardCls}>
            {hasSample && (
              <div role="alert" className="mb-5 rounded-2xl bg-[#FDECEC] p-4">
                <p className="text-h4 font-bold text-[#B42318]">
                  This still has sample text. Replace it before you send it.
                </p>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-small text-fg">
                  {sampleLeft.slice(0, 8).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                  {sampleLeft.length > 8 && <li>and {sampleLeft.length - 8} more places</li>}
                </ul>
              </div>
            )}
            {built && (
              <div className="flex flex-wrap items-center gap-5">
                <div
                  className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-h2 font-bold text-fg ${
                    tier === 3 ? 'bg-leaf-soft' : tier === 2 ? 'bg-sun-soft' : 'bg-[#FDECEC]'
                  }`}
                  role="img"
                  aria-label={`Writing score ${built.score} out of 100`}
                >
                  {built.score}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={kickerCls}>Before you download</p>
                  <p className="mt-1 text-h3 font-bold text-fg">
                    {hasSample
                      ? 'The score below is for the sample lines, not yours yet.'
                      : tier === 3
                        ? 'Your lines are strong. Ready to send.'
                        : built.thin
                          ? 'A good start, but short. Add a project, internship or position before you send it.'
                          : tier === 2
                            ? built.score >= 85
                              ? 'Your lines are strong. Fix the length before you send it.'
                              : 'Good. One or two fixes will lift it.'
                            : 'Worth ten more minutes before you send it.'}
                  </p>
                  <p className="mt-1 text-small text-fg-2">
                    Writing score out of 100, by the same rules as our ATS checker. {built.good} of{' '}
                    {built.total} checks pass. The score is worked out in your browser by fixed
                    rules, with no AI.
                  </p>
                </div>
              </div>
            )}
            {built && built.fixes.length > 0 && (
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
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className={cardCls}>
            <Export
              data={resumeData}
              design={
                initialTemplate === 'lbs'
                  ? 'campus'
                  : initialTemplate === 'stanford'
                    ? 'compact'
                    : 'classic'
              }
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default ResumeDownloadClient
