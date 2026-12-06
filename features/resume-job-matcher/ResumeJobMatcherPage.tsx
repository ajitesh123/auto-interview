'use client'

import { useState } from 'react'

interface MatchResult {
  matchScore: number
  matchedKeywords: {
    technical: string[]
    softSkills: string[]
  }
  missingKeywords: {
    technical: string[]
    softSkills: string[]
  }
  keywordAnalysis: {
    matched: string[]
    missing: string[]
    matchRate: number
  }
  recommendations: Array<{
    priority: 'high' | 'medium' | 'low'
    category: string
    issue: string
    action: string
    example?: string
  }>
  resumeText?: string
  jobDescriptionText?: string
}

const ResumeJobMatcherPage = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [jobDescription, setJobDescription] = useState('')
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [isMatching, setIsMatching] = useState(false)
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleJobDescChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJobDescription(e.target.value)
    setError(null)
  }

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (
        file.type === 'application/pdf' ||
        file.type.includes('word') ||
        file.name.endsWith('.pdf') ||
        file.name.endsWith('.docx')
      ) {
        setResumeFile(file)
        setError(null)
      } else {
        setError('Please upload a PDF or DOCX file')
      }
    }
  }

  const handleNext = () => {
    if (step === 1) {
      if (jobDescription.trim().length < 50) {
        setError('Please paste a job description (at least 50 characters)')
        return
      }
      setStep(2)
    } else if (step === 2) {
      if (!resumeFile) {
        setError('Please upload your resume')
        return
      }
      handleMatch()
    }
  }

  const handleMatch = async () => {
    if (!resumeFile || !jobDescription.trim()) return

    setIsMatching(true)
    setError(null)
    setStep(3)

    try {
      const formData = new FormData()
      formData.append('file', resumeFile)
      formData.append('jobDescription', jobDescription)

      const response = await fetch('/api/resume-job-matcher/match', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to match resume with job description')
      }

      const data = await response.json()
      setMatchResult(data)
    } catch (err: any) {
      setError(err.message || 'Failed to match resume. Please try again.')
      setStep(2)
    } finally {
      setIsMatching(false)
    }
  }

  const handleStartOver = () => {
    setStep(1)
    setJobDescription('')
    setResumeFile(null)
    setMatchResult(null)
    setError(null)
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
      {/* Step Navigation */}
      <div className="mb-8 flex items-center justify-center space-x-4">
        <div className={`flex items-center ${step >= 1 ? 'text-signal-ink' : 'text-fg-3'}`}>
          <div
            className={`mr-3 flex h-10 w-10 items-center justify-center rounded-full border-2 ${
              step >= 1 ? 'border-signal bg-signal text-white' : 'border-border-input'
            }`}
          >
            <span className="font-bold">1</span>
          </div>
          <span className="font-semibold">The Job</span>
        </div>
        <div className={`h-1 w-16 ${step >= 2 ? 'bg-signal' : 'bg-border'}`}></div>
        <div className={`flex items-center ${step >= 2 ? 'text-signal-ink' : 'text-fg-3'}`}>
          <div
            className={`mr-3 flex h-10 w-10 items-center justify-center rounded-full border-2 ${
              step >= 2 ? 'border-signal bg-signal text-white' : 'border-border-input'
            }`}
          >
            <span className="font-bold">2</span>
          </div>
          <span className="font-semibold">Your Resume</span>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-8">
          {/* Step 1: Job Description */}
          {step === 1 && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-fg underline decoration-signal underline-offset-4">
                1. PASTE YOUR JOB DESCRIPTION
              </h2>
              <p className="mb-6 text-fg-2">
                To start, copy and paste the job description you want to compare your resume to.
              </p>
              <p className="mb-6 text-sm text-fg-3">
                To make things more accurate, paste in the full job description (e.g. roles,
                responsibilities, qualifications) but exclude sections like the 'About Us/Company'
                or information around salary/benefits or diversity, which don't mention hard skills.
                Only English job descriptions please.
              </p>

              <div className="mb-6">
                <textarea
                  value={jobDescription}
                  onChange={handleJobDescChange}
                  placeholder="Paste job description here..."
                  className="h-64 w-full rounded-2xl border border-border-input bg-surface p-4 text-fg placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
                />
                <div className="mt-2 text-xs text-fg-3">{jobDescription.length} characters</div>
              </div>

              {error && (
                <div className="mb-4 rounded-2xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">
                  {error}
                </div>
              )}

              <button
                onClick={handleNext}
                disabled={jobDescription.trim().length < 50}
                className="rounded-full bg-signal px-5 py-2.5 font-semibold text-white transition-colors hover:bg-signal-strong disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue to Step 2 →
              </button>
            </div>
          )}

          {/* Step 2: Resume Upload */}
          {step === 2 && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-fg underline decoration-signal underline-offset-4">
                2. UPLOAD YOUR RESUME
              </h2>
              <p className="mb-6 text-fg-2">
                Upload your resume to match it against the job description you provided.
              </p>

              <div className="mb-6">
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                  id="resume-upload"
                />
                <label
                  htmlFor="resume-upload"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-border-input bg-bg p-12 transition-colors hover:border-signal hover:bg-signal-tint"
                >
                  <svg
                    className="mb-4 h-16 w-16 text-fg-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="mb-2 font-semibold text-fg">
                    {resumeFile ? resumeFile.name : 'Click here or drop your resume'}
                  </p>
                  <p className="text-sm text-fg-3">
                    English resumes in PDF or DOCX only. Readable text only (no scans).
                  </p>
                  <p className="mt-1 text-sm text-fg-3">Max 5MB file size.</p>
                </label>
              </div>

              {error && (
                <div className="mb-4 rounded-2xl bg-red-50 p-4 text-red-700 ring-1 ring-red-200">
                  {error}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="rounded-full bg-surface px-5 py-2.5 font-semibold text-fg ring-1 ring-border transition-colors hover:bg-muted"
                >
                  ← Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!resumeFile || isMatching}
                  className="rounded-full bg-signal px-5 py-2.5 font-semibold text-white transition-colors hover:bg-signal-strong disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isMatching ? 'Matching...' : 'Match Resume →'}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Results */}
          {step === 3 && (isMatching || matchResult) && (
            <div>
              {isMatching ? (
                <div className="py-12 text-center">
                  <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-signal border-t-transparent"></div>
                  <p className="text-lg text-fg">Analyzing resume match...</p>
                  <p className="mt-2 text-sm text-fg-2">This may take a few moments</p>
                </div>
              ) : matchResult ? (
                <div>
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="text-2xl font-bold text-fg">Match Results</h2>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => {
                          setStep(1)
                          setJobDescription('')
                          setMatchResult(null)
                          setError(null)
                        }}
                        className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-signal-strong"
                      >
                        Upload Another Job Description
                      </button>
                      <button
                        onClick={handleStartOver}
                        className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-fg ring-1 ring-border transition-colors hover:bg-muted"
                      >
                        Start Over
                      </button>
                    </div>
                  </div>

                  {/* Match Score */}
                  <div className="mb-8 rounded-3xl bg-signal-tint p-6 text-signal-ink">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-xl font-bold">Match Score</h3>
                      <div className="text-4xl font-bold text-signal-ink">
                        {matchResult.matchScore}%
                      </div>
                    </div>
                    <div className="h-4 w-full overflow-hidden rounded-full bg-surface ring-1 ring-border">
                      <div
                        className="h-full bg-signal transition-all duration-1000"
                        style={{ width: `${matchResult.matchScore}%` }}
                      ></div>
                    </div>
                    <p className="mt-4 text-fg-2">
                      {matchResult.matchScore >= 80
                        ? 'Excellent! Your resume matches well with the job description.'
                        : matchResult.matchScore >= 60
                          ? 'Good match, but there are opportunities to improve.'
                          : 'Your resume needs optimization to better match this job description.'}
                    </p>
                  </div>

                  {/* Keywords Analysis */}
                  <div className="mb-8 space-y-6">
                    {/* Matched Keywords */}
                    <div>
                      <h3 className="mb-4 text-xl font-bold text-fg">Matched Keywords</h3>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-3xl bg-signal-tint p-6 ring-1 ring-signal/15">
                          <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-signal-ink">
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                              />
                            </svg>
                            Technical Keywords
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {matchResult.matchedKeywords.technical.length > 0 ? (
                              matchResult.matchedKeywords.technical.map((keyword, idx) => (
                                <span
                                  key={idx}
                                  className="rounded-full bg-surface px-3 py-1 text-sm text-signal-ink ring-1 ring-signal/20"
                                >
                                  {keyword}
                                </span>
                              ))
                            ) : (
                              <span className="text-fg-3">No technical keywords matched</span>
                            )}
                          </div>
                          <p className="mt-4 text-sm text-fg-2">
                            {matchResult.matchedKeywords.technical.length} technical keywords found
                          </p>
                        </div>

                        <div className="rounded-3xl bg-leaf-soft p-6 ring-1 ring-leaf/20">
                          <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-leaf-ink">
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                              />
                            </svg>
                            Soft Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {matchResult.matchedKeywords.softSkills.length > 0 ? (
                              matchResult.matchedKeywords.softSkills.map((keyword, idx) => (
                                <span
                                  key={idx}
                                  className="rounded-full bg-surface px-3 py-1 text-sm text-leaf-ink ring-1 ring-leaf/30"
                                >
                                  {keyword}
                                </span>
                              ))
                            ) : (
                              <span className="text-fg-3">No soft skills matched</span>
                            )}
                          </div>
                          <p className="mt-4 text-sm text-fg-2">
                            {matchResult.matchedKeywords.softSkills.length} soft skills found
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Missing Keywords */}
                    <div>
                      <h3 className="mb-4 text-xl font-bold text-fg">Missing Keywords</h3>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-3xl bg-red-50 p-6 text-red-700 ring-1 ring-red-200">
                          <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-red-700">
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                              />
                            </svg>
                            Technical Keywords
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {matchResult.missingKeywords.technical.length > 0 ? (
                              matchResult.missingKeywords.technical
                                .slice(0, 20)
                                .map((keyword, idx) => (
                                  <span
                                    key={idx}
                                    className="rounded-full bg-surface px-3 py-1 text-sm text-red-700 ring-1 ring-red-200"
                                  >
                                    {keyword}
                                  </span>
                                ))
                            ) : (
                              <span className="text-fg-3">
                                All important technical keywords are present!
                              </span>
                            )}
                          </div>
                          <p className="mt-4 text-sm text-fg-2">
                            {matchResult.missingKeywords.technical.length} technical keywords
                            missing
                          </p>
                        </div>

                        <div className="rounded-3xl bg-red-50 p-6 text-red-700 ring-1 ring-red-200">
                          <h4 className="mb-3 flex items-center gap-2 text-lg font-bold text-red-700">
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                              />
                            </svg>
                            Soft Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {matchResult.missingKeywords.softSkills.length > 0 ? (
                              matchResult.missingKeywords.softSkills
                                .slice(0, 20)
                                .map((keyword, idx) => (
                                  <span
                                    key={idx}
                                    className="rounded-full bg-surface px-3 py-1 text-sm text-red-700 ring-1 ring-red-200"
                                  >
                                    {keyword}
                                  </span>
                                ))
                            ) : (
                              <span className="text-fg-3">
                                All important soft skills are present!
                              </span>
                            )}
                          </div>
                          <p className="mt-4 text-sm text-fg-2">
                            {matchResult.missingKeywords.softSkills.length} soft skills missing
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  {matchResult.recommendations.length > 0 && (
                    <div className="rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border">
                      <h4 className="mb-4 text-lg font-bold text-fg">Recommendations</h4>
                      <div className="space-y-4">
                        {matchResult.recommendations.map((rec, idx) => (
                          <div key={idx} className="rounded-2xl bg-bg p-4 ring-1 ring-border">
                            <div className="mb-2 flex items-center gap-2">
                              <span
                                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                  rec.priority === 'high'
                                    ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                                    : rec.priority === 'medium'
                                      ? 'bg-sun-soft text-sun-ink'
                                      : 'bg-muted text-fg-2'
                                }`}
                              >
                                {rec.priority.toUpperCase()}
                              </span>
                              <span className="font-semibold text-signal-ink">{rec.category}</span>
                            </div>
                            <p className="mb-2 font-semibold text-fg">{rec.issue}</p>
                            <p className="text-fg-2">{rec.action}</p>
                            {rec.example && (
                              <p className="mt-2 text-sm italic text-fg-3">
                                Example: {rec.example}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ResumeJobMatcherPage
