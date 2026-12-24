'use client'

import { useState, useEffect } from 'react'
import ResumeBuilder from '../../../features/build-resume/components/ResumeBuilder'
import DomainLayout from '@/components/domain/DomainLayout'
import { isPlaceholder } from '@/lib/cvPrefill'
import type { ResumeData } from '@/lib/resumeStore'

const text = (v: unknown) => (typeof v === 'string' ? v : '')
const texts = (v: unknown) => (Array.isArray(v) ? v.map(text) : [])
const rows = (v: unknown) =>
  Array.isArray(v)
    ? v.filter(
        (x): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
      )
    : []
const dated = (e: Record<string, unknown>, i: number, prefix: string) => ({
  id: text(e.id) || `${prefix}-${i + 1}`,
  location: text(e.location),
  startMonth: text(e.startMonth),
  startYear: text(e.startYear),
  endMonth: text(e.endMonth),
  endYear: text(e.endYear),
  isCurrent: e.isCurrent === true,
  bullets: texts(e.bullets),
})

/**
 * What the tab kept may be from an older version of the builder, or edited by hand. Rebuild it in
 * the builder's shape (every field a string, every list a list) so no step can crash on it.
 * Returns nothing when it is not a resume at all.
 */
function cleanSaved(raw: unknown): ResumeData | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const d = raw as Record<string, unknown>
  const c = (d.contact && typeof d.contact === 'object' ? d.contact : {}) as Record<string, unknown>
  const s = (d.skills && typeof d.skills === 'object' ? d.skills : {}) as Record<string, unknown>
  const certs = (
    d.certifications && typeof d.certifications === 'object' ? d.certifications : {}
  ) as Record<string, unknown>
  return {
    contact: {
      name: text(c.name),
      email: text(c.email),
      phone: text(c.phone),
      linkedin: text(c.linkedin),
      portfolio: text(c.portfolio),
      location: text(c.location),
    },
    education: rows(d.education).map((e, i) => ({
      id: text(e.id) || `edu-${i + 1}`,
      degree: text(e.degree),
      major: text(e.major),
      university: text(e.university),
      location: text(e.location),
      graduationMonth: text(e.graduationMonth),
      graduationYear: text(e.graduationYear),
      gpa: text(e.gpa),
    })),
    experience: rows(d.experience).map((e, i) => ({
      ...dated(e, i, 'exp'),
      jobTitle: text(e.jobTitle),
      company: text(e.company),
    })),
    leadership: rows(d.leadership).map((e, i) => ({
      ...dated(e, i, 'lead'),
      title: text(e.title),
      organization: text(e.organization),
    })),
    projects: rows(d.projects).map((p, i) => ({
      id: text(p.id) || `proj-${i + 1}`,
      projectName: text(p.projectName),
      bullets: texts(p.bullets),
      link: text(p.link),
    })),
    certifications: { bullets: texts(certs.bullets) },
    skills: {
      technical: texts(s.technical),
      languages: texts(s.languages),
      interests: texts(s.interests),
    },
  }
}

export default function ContentPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<'harvard' | 'lbs' | 'stanford'>(
    'harvard'
  )
  const [isLoading, setIsLoading] = useState(true)
  // What the person already typed (saved when they reached the download step), so that coming
  // back to fix a line does not start from an empty form.
  const [saved, setSaved] = useState<ResumeData | undefined>(undefined)

  // Load selected template from session storage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedTemplate = window.sessionStorage.getItem('resumeBuilder:template')
        if (
          savedTemplate === 'harvard' ||
          savedTemplate === 'lbs' ||
          savedTemplate === 'stanford'
        ) {
          setSelectedTemplate(savedTemplate)
        }
        const last = window.sessionStorage.getItem('resumeBuilder:lastResumeData')
        if (last) setSaved(cleanSaved(JSON.parse(last)))
      } catch (error) {
        console.error('Failed to load template from session storage:', error)
      }
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return null
  }

  const savedName = saved?.contact.name.trim() ?? ''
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
            {isPlaceholder.name(savedName)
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
      <ResumeBuilder initialTemplate={selectedTemplate} initialData={saved} />
    </DomainLayout>
  )
}
