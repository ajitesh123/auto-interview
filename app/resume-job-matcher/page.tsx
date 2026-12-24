import { Metadata } from 'next'
import { genPageMetadata } from '../seo'
import ResumeJobMatcherPage from '@/features/resume-job-matcher/ResumeJobMatcherPage'
import DomainLayout from '@/components/domain/DomainLayout'
import Link from 'next/link'

export const metadata: Metadata = genPageMetadata({
  title: 'Free Resume Job Matcher: Match Resume to JD (2026)',
  description:
    'Match your resume to any job description with AI-powered keyword analysis. Upload a job description and resume to see how well they align and get optimization suggestions.',
  keywords:
    'resume job match, job description match, resume keyword matching, resume optimization, ATS keyword matching',
  alternates: {
    canonical: 'https://www.autointerviewai.com/resume-job-matcher',
  },
})

export default function ResumeJobMatcher() {
  return (
    <DomainLayout currentPath="/resume-job-matcher">
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-10 md:px-8">
        <div className="text-center">
          <h1 className="mb-3 text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
            Resume Job Matcher
          </h1>
          <p className="mx-auto max-w-2xl text-body-lg text-fg-2">
            Match your resume to any job description with AI-powered keyword analysis.
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-4xl rounded-3xl bg-sun-soft p-5 text-small text-fg">
          Want an instant check with nothing uploaded? Paste the job post and your resume into the{' '}
          <Link
            href="/resume-keyword-checker"
            className="font-semibold text-signal-strong underline underline-offset-2"
          >
            free resume keyword checker
          </Link>
          : must-have vs missing skills and 8 format checks, all in your browser.
        </p>
      </div>
      <ResumeJobMatcherPage />
    </DomainLayout>
  )
}
