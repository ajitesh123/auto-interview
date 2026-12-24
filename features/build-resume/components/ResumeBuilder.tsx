'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import ResumeBuilderLayout from './ResumeBuilderLayout'
import ContactSection from './ContactSection'
import EducationSection from './EducationSection'
import ExperienceSection from './ExperienceSection'
import LeadershipActivitiesSection from './LeadershipActivitiesSection'
import ProjectsSection from './ProjectsSection'
import CertificationsSection from './CertificationsSection'
import SkillsSection from './SkillsSection'
import PreviewPanel from './PreviewPanel'
import { resumeApi } from '../../../lib/resumeApi'
import { ResumeData as ResumeDataType, SkillsData } from '../../../lib/resumeStore'
import { useDebounce } from '../hooks/useDebounce'
import { DATE_ORDER_MESSAGE, startsAfterEnd } from './ui'
import { isPlaceholder } from '../../../lib/cvPrefill'

// Define data types for all sections
interface ContactData {
  name: string
  email: string
  phone: string
  linkedin: string
  portfolio: string
  location: string
}

interface EducationEntry {
  id: string
  degree: string
  major: string
  university: string
  location: string
  graduationMonth: string
  graduationYear: string
  gpa: string
}

interface ExperienceEntry {
  id: string
  jobTitle: string
  company: string
  location: string
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
  bullets: string[]
}

interface LeadershipEntry {
  id: string
  title: string
  organization: string
  location: string
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
  bullets: string[]
}

interface ProjectEntry {
  id: string
  projectName: string
  bullets: string[]
  link: string
}

interface CertificationEntry {
  bullets: string[]
}

interface ResumeData {
  contact: ContactData
  education: EducationEntry[]
  experience: ExperienceEntry[]
  leadership: LeadershipEntry[]
  projects: ProjectEntry[]
  certifications: CertificationEntry
  skills: { technical: string[]; languages: string[]; interests: string[] }
}

interface ResumeBuilderProps {
  initialData?: Partial<ResumeDataType>
  initialTemplate?: 'harvard' | 'lbs' | 'stanford'
}

const ResumeBuilder = ({ initialData, initialTemplate }: ResumeBuilderProps) => {
  const [currentSection, setCurrentSection] = useState(0)

  const [resumeData, setResumeData] = useState<ResumeDataType>({
    contact: {
      name: initialData?.contact?.name || '',
      email: initialData?.contact?.email || '',
      phone: initialData?.contact?.phone || '',
      linkedin: initialData?.contact?.linkedin || '',
      portfolio: initialData?.contact?.portfolio || '',
      location: initialData?.contact?.location || '',
    },
    education: Array.isArray(initialData?.education) ? initialData.education : [],
    experience: Array.isArray(initialData?.experience) ? initialData.experience : [],
    leadership: Array.isArray(initialData?.leadership) ? initialData.leadership : [],
    projects: Array.isArray(initialData?.projects) ? initialData.projects : [],
    certifications: initialData?.certifications || { bullets: [] },
    skills: initialData?.skills || { technical: [], languages: [], interests: [] },
  })
  const [savedResumeId, setSavedResumeId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [isResumeSaved, setIsResumeSaved] = useState(false)
  const router = useRouter()

  // Get selected template (default to harvard if not provided)
  const selectedTemplate = initialTemplate || 'harvard'

  // Debounce resume data for preview (800ms delay to avoid too many API calls)
  const debouncedResumeData = useDebounce(resumeData, 800)

  // Clear validation errors when user fixes the issues
  useEffect(() => {
    if (validationErrors.length > 0) {
      const errors = validateCurrentSection()
      if (errors.length === 0) {
        setValidationErrors([])
      }
    }
  }, [resumeData, currentSection, validationErrors.length])

  // Validation functions
  const validateContactSection = (): string[] => {
    const errors: string[] = []
    const { name, email, phone, location } = resumeData.contact

    // A sample CV opens with placeholders ("Your Name"): they count as not filled in, so nobody
    // downloads a resume that carries a made-up name or phone number.
    if (!name.trim()) errors.push('Full name is required')
    else if (isPlaceholder.name(name)) errors.push('Replace the sample name with yours')
    if (!email.trim()) errors.push('Email address is required')
    else if (isPlaceholder.email(email)) errors.push('Replace the sample email with yours')
    if (!phone.trim()) errors.push('Phone number is required')
    else if (isPlaceholder.phone(phone)) errors.push('Replace the sample phone number with yours')
    if (!location.trim()) errors.push('City is required')
    else if (isPlaceholder.location(location)) errors.push('Replace "Your city" with your city')

    return errors
  }

  const validateEducationSection = (): string[] => {
    const errors: string[] = []

    if (resumeData.education.length === 0) {
      errors.push('Add at least one degree or course')
      return errors
    }

    resumeData.education.forEach((edu, index) => {
      if (!edu.degree.trim()) errors.push(`Education ${index + 1}: Degree or course is required`)
      else if (isPlaceholder.degree(edu.degree))
        errors.push(`Education ${index + 1}: Replace "Your degree" with your degree or course`)
      if (!edu.university.trim())
        errors.push(`Education ${index + 1}: College or university is required`)
      else if (isPlaceholder.college(edu.university))
        errors.push(`Education ${index + 1}: Replace the sample college with yours`)
      if (!edu.graduationMonth.trim())
        errors.push(`Education ${index + 1}: Graduation month is required`)
      if (!edu.graduationYear.trim())
        errors.push(`Education ${index + 1}: Graduation year is required`)
    })

    return errors
  }

  // Experience and Positions stay optional: the only things that stop you are a start date that
  // falls after the end date (the Word file would print an impossible range) and, in Experience,
  // the sample's "Company name" left as it is.
  const validateDateOrder = (
    entries: Parameters<typeof startsAfterEnd>[0][] | undefined,
    label: string
  ): string[] =>
    (entries ?? []).flatMap((entry, index) =>
      startsAfterEnd(entry) ? [`${label} ${index + 1}: ${DATE_ORDER_MESSAGE}`] : []
    )

  const validateExperienceSection = () => [
    ...(resumeData.experience ?? []).flatMap((exp, index) =>
      isPlaceholder.company(exp.company)
        ? [
            `Experience ${index + 1}: Replace "Company name" with where you worked, or clear this job if it is not yours`,
          ]
        : []
    ),
    ...validateDateOrder(resumeData.experience, 'Experience'),
  ]
  const validateLeadershipSection = () => validateDateOrder(resumeData.leadership, 'Position')

  const validateCurrentSection = (): string[] => {
    switch (currentSection) {
      case 0:
        return validateContactSection()
      case 1:
        return validateEducationSection()
      case 2:
        return validateExperienceSection()
      case 3:
        return validateLeadershipSection()
      default:
        return []
    }
  }

  // Keep a copy in this tab (same keys the download step reads), so a reload of the builder
  // opens with what was typed.
  const cacheInTab = (resumeId: string) => {
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('resumeBuilder:lastResumeData', JSON.stringify(resumeData))
        window.sessionStorage.setItem('resumeBuilder:lastResumeId', resumeId)
        window.sessionStorage.setItem('resumeBuilder:lastTemplate', selectedTemplate)
      }
    } catch (error) {
      console.error('Failed to cache resume in this tab', error)
    }
  }

  const LOCAL_DRAFT_ID = 'local_draft'
  const SAVED_MESSAGE = 'Saved. Finish also saves by itself.'
  const SAVE_FAILED_MESSAGE = 'Could not save. Check your connection and tap Save again.'

  // Save resume data to API
  const saveResume = async (): Promise<string | null> => {
    setIsSaving(true)
    setSaveMessage(null)
    // Keep a copy in this tab before the network call, so a failed save or a reload of the page
    // does not lose what was typed.
    cacheInTab(savedResumeId ?? LOCAL_DRAFT_ID)

    try {
      let result
      if (savedResumeId) {
        // Update existing resume
        result = await resumeApi.updateResume(savedResumeId, resumeData)
        if (!result.success) {
          // The server may have forgotten the earlier copy (it restarts). Save it as a new one
          // instead of telling the person their work could not be saved.
          const fresh = await resumeApi.saveResume(resumeData)
          if (fresh.success && fresh.data) {
            setSavedResumeId(fresh.data.id)
            setSaveMessage(SAVED_MESSAGE)
            setTimeout(() => setSaveMessage(null), 4000)
            setIsResumeSaved(true)
            setHasUnsavedChanges(false)
            cacheInTab(fresh.data.id)
            return fresh.data.id
          }
        }
        if (result.success) {
          setSaveMessage(SAVED_MESSAGE)
          setTimeout(() => setSaveMessage(null), 4000)
          setIsResumeSaved(true)
          setHasUnsavedChanges(false)
          cacheInTab(savedResumeId)
          return savedResumeId
        }
      } else {
        // Save new resume
        result = await resumeApi.saveResume(resumeData)
        if (result.success && result.data) {
          setSavedResumeId(result.data.id)
          setSaveMessage(SAVED_MESSAGE)
          setTimeout(() => setSaveMessage(null), 4000)
          setIsResumeSaved(true)
          setHasUnsavedChanges(false)
          cacheInTab(result.data.id)
          return result.data.id
        }
      }

      // Reached when the server said no (or sent no id). The technical reason goes to the
      // console; the person gets one thing to do.
      setSaveMessage(SAVE_FAILED_MESSAGE)
      setTimeout(() => setSaveMessage(null), 8000)
      console.error('Save resume failed:', result.message)
      return null
    } catch (error) {
      setSaveMessage(SAVE_FAILED_MESSAGE)
      setTimeout(() => setSaveMessage(null), 8000)
      console.error('Save resume error:', error)
      return null
    } finally {
      setIsSaving(false)
    }
  }

  const handleNext = async () => {
    // Validate current section before proceeding
    const errors = validateCurrentSection()

    if (errors.length > 0) {
      setValidationErrors(errors)
      // the message sits at the top of the form; bring it into view
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
      return // Don't proceed if there are validation errors
    }

    // Clear validation errors if validation passes
    setValidationErrors([])

    if (currentSection < 6) {
      setCurrentSection(currentSection + 1)
    } else {
      // Last step: check the two required sections again (people jump between steps with the tabs)
      // and take them to the first one that is incomplete, instead of a button that does nothing.
      // Date order in Experience and Positions is checked here too, for the same reason.
      const checks = [
        validateContactSection,
        validateEducationSection,
        validateExperienceSection,
        validateLeadershipSection,
      ]
      for (let step = 0; step < checks.length; step++) {
        const stepErrors = checks[step]()
        if (stepErrors.length) {
          setCurrentSection(step)
          setValidationErrors(stepErrors)
          if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
      }
      // Handle completion - automatically save and navigate to template selection
      const resumeId = await saveResume()
      // The Word file is made in the browser from what was typed, so a failed save on our server
      // must not stop the download. Carry on with a local id.
      persistAndNavigateToDownload(resumeId ?? `local_${Date.now()}`)
    }
  }

  const persistAndNavigateToDownload = (resumeId: string) => {
    cacheInTab(resumeId)
    router.push('/build-resume/download')
  }

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
    }
  }

  const handleSectionChange = (section: number) => {
    setCurrentSection(section)
    setValidationErrors([]) // Clear validation errors when changing sections
  }

  // Memoized onChange handlers to prevent unnecessary re-renders
  const handleContactChange = useCallback((data: ContactData) => {
    setResumeData((prev) => ({ ...prev, contact: data }))
  }, [])

  const handleEducationChange = useCallback((data: EducationEntry[]) => {
    setResumeData((prev) => ({ ...prev, education: data }))
  }, [])

  const handleExperienceChange = useCallback((data: ExperienceEntry[]) => {
    setResumeData((prev) => ({ ...prev, experience: data }))
  }, [])

  const handleLeadershipChange = useCallback((data: LeadershipEntry[]) => {
    setResumeData((prev) => ({ ...prev, leadership: data }))
  }, [])

  const handleProjectsChange = useCallback((data: ProjectEntry[]) => {
    setResumeData((prev) => ({ ...prev, projects: data }))
  }, [])

  const handleCertificationsChange = useCallback((data: CertificationEntry) => {
    setResumeData((prev) => ({ ...prev, certifications: data }))
  }, [])

  const handleSkillsChange = useCallback((data: SkillsData) => {
    setResumeData((prev) => ({ ...prev, skills: data }))
  }, [])

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0:
        return <ContactSection data={resumeData.contact} onChange={handleContactChange} />
      case 1:
        return <EducationSection data={resumeData.education} onChange={handleEducationChange} />
      case 2:
        return <ExperienceSection data={resumeData.experience} onChange={handleExperienceChange} />
      case 3:
        return (
          <LeadershipActivitiesSection
            data={resumeData.leadership}
            onChange={handleLeadershipChange}
          />
        )
      case 4:
        return <ProjectsSection data={resumeData.projects} onChange={handleProjectsChange} />
      case 5:
        return (
          <CertificationsSection
            data={resumeData.certifications}
            onChange={handleCertificationsChange}
          />
        )
      case 6:
        return <SkillsSection data={resumeData.skills} onChange={handleSkillsChange} />
      default:
        return null
    }
  }

  // Create preview panel
  const previewPanel = (
    <PreviewPanel
      resumeData={debouncedResumeData}
      template={selectedTemplate}
      resumeId={savedResumeId}
    />
  )

  return (
    <ResumeBuilderLayout
      currentSection={currentSection}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onSectionChange={handleSectionChange}
      onSave={saveResume}
      isSaving={isSaving}
      saveMessage={saveMessage}
      validationErrors={validationErrors}
      isResumeSaved={isResumeSaved}
      previewPanel={previewPanel}
    >
      {renderCurrentSection()}
    </ResumeBuilderLayout>
  )
}

export default ResumeBuilder
