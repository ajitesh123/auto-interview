// Store for resume data: in memory, with a best-effort copy in a temp file.
// In a real application, this would be replaced with a database connection

import fs from 'fs'
import os from 'os'
import path from 'path'
import { randomUUID } from 'crypto'

export interface ContactData {
  name: string
  email: string
  phone: string
  linkedin: string
  portfolio: string
  location: string
}

export interface EducationEntry {
  id: string
  degree: string
  major: string
  university: string
  location: string
  graduationMonth: string
  graduationYear: string
  gpa: string
}

export interface ExperienceEntry {
  id: string
  jobTitle: string
  company: string
  location: string
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
  bullets: string[] // Changed from responsibilities to bullets array
}

export interface LeadershipEntry {
  id: string
  title: string
  organization: string
  location: string
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
  bullets: string[] // Changed from description to bullets array
}

export interface ProjectEntry {
  id: string
  projectName: string
  bullets: string[] // Changed from description to bullets array
  link: string
}

export interface CertificationEntry {
  bullets: string[]
}

export interface SkillsData {
  technical: string[]
  languages: string[]
  interests: string[]
}

export interface ResumeData {
  contact: ContactData
  education: EducationEntry[]
  experience: ExperienceEntry[]
  leadership: LeadershipEntry[]
  projects: ProjectEntry[]
  certifications: CertificationEntry
  skills: SkillsData // Changed from other2 to skills
}

export interface StoredResumeData extends ResumeData {
  id: string
  createdAt: string
  updatedAt: string
}

// Where saved resumes live. A temp directory, never the repository: a file inside the repo ends up
// in git, and resumes hold names, emails and phone numbers (moved 25 Dec 2026). The old
// data/resumes/resumes.json is not read any more.
const STORAGE_DIR = path.join(os.tmpdir(), 'resumes')
const STORAGE_FILE = path.join(STORAGE_DIR, 'resumes.json')

/** Largest request body the save and update routes accept. */
export const MAX_RESUME_BYTES = 200 * 1024

let resumeStore = new Map<string, StoredResumeData>()
let loaded = false

// Read the file the first time the store is used, not when the module is imported. Any disk
// problem (read-only or missing directory, broken file) leaves the store working in memory.
const ensureLoaded = () => {
  if (loaded) return
  loaded = true
  try {
    if (fs.existsSync(STORAGE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(STORAGE_FILE, 'utf8'))
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        resumeStore = new Map(Object.entries(parsed as Record<string, StoredResumeData>))
      }
    }
  } catch {
    resumeStore = new Map<string, StoredResumeData>()
  }
}

// Helper function to save data to file. Never throws: on failure the resume stays in memory.
const saveToFile = () => {
  try {
    fs.mkdirSync(STORAGE_DIR, { recursive: true })
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(Object.fromEntries(resumeStore)))
  } catch {
    // disk not writable: memory only
  }
}

// Store operations
export const resumeStoreOperations = {
  // Save a new resume
  save: (data: ResumeData): { id: string; createdAt: string } => {
    ensureLoaded()
    // An id nobody can guess: it is the only key to the resume.
    const resumeId = `resume_${randomUUID()}`
    const now = new Date().toISOString()

    const storedData: StoredResumeData = {
      ...data,
      id: resumeId,
      createdAt: now,
      updatedAt: now,
    }

    resumeStore.set(resumeId, storedData)
    saveToFile()
    return { id: resumeId, createdAt: now }
  },

  // Get a resume by ID
  get: (id: string): StoredResumeData | undefined => {
    ensureLoaded()
    return resumeStore.get(id)
  },

  // Update an existing resume
  update: (id: string, data: Partial<ResumeData>): boolean => {
    ensureLoaded()
    const existing = resumeStore.get(id)
    if (!existing) return false

    const updatedData: StoredResumeData = {
      ...existing,
      ...data,
      id, // Keep original ID
      createdAt: existing.createdAt, // Keep original creation date
      updatedAt: new Date().toISOString(),
    }

    resumeStore.set(id, updatedData)
    saveToFile()
    return true
  },
}

/** The resume sections only: anything else a request carries is dropped before it is stored. */
export function pickResumeData(body: ResumeData): ResumeData {
  const { contact, education, experience, leadership, projects, certifications, skills } = body
  return { contact, education, experience, leadership, projects, certifications, skills }
}

// Validation function
export function validateResumeData(data: unknown): { isValid: boolean; errors: string[] } {
  const errors: string[] = []

  // Check if data exists
  if (!data) {
    errors.push('Resume data is required')
    return { isValid: false, errors }
  }

  // Type guard to check if data has the expected structure
  if (typeof data !== 'object' || data === null) {
    errors.push('Resume data must be an object')
    return { isValid: false, errors }
  }

  const resumeData = data as Record<string, unknown>

  // Validate contact data structure
  if (!resumeData.contact || typeof resumeData.contact !== 'object') {
    errors.push('Contact data is required')
  } else {
    const contact = resumeData.contact as Record<string, unknown>
    if (typeof contact.name !== 'string') errors.push('Contact name must be a string')
    if (typeof contact.email !== 'string') errors.push('Contact email must be a string')
    if (contact.phone && typeof contact.phone !== 'string')
      errors.push('Contact phone must be a string')
    if (contact.linkedin && typeof contact.linkedin !== 'string')
      errors.push('Contact LinkedIn must be a string')
    if (contact.portfolio && typeof contact.portfolio !== 'string')
      errors.push('Contact portfolio must be a string')
    if (contact.location && typeof contact.location !== 'string')
      errors.push('Contact location must be a string')
  }

  // Validate arrays exist
  if (!Array.isArray(resumeData.education)) errors.push('Education must be an array')
  if (!Array.isArray(resumeData.experience)) errors.push('Experience must be an array')
  if (!Array.isArray(resumeData.leadership)) errors.push('Leadership must be an array')
  if (!Array.isArray(resumeData.projects)) errors.push('Projects must be an array')

  // Validate certifications section
  if (!resumeData.certifications || typeof resumeData.certifications !== 'object') {
    errors.push('Certifications section is required')
  } else {
    const certifications = resumeData.certifications as Record<string, unknown>
    if (!Array.isArray(certifications.bullets))
      errors.push('Certifications bullets must be an array')
  }

  if (!resumeData.skills || typeof resumeData.skills !== 'object') {
    errors.push('Skills section is required')
  } else {
    const skills = resumeData.skills as Record<string, unknown>
    if (!Array.isArray(skills.technical)) errors.push('Skills technical must be an array')
    if (!Array.isArray(skills.languages)) errors.push('Skills languages must be an array')
    if (!Array.isArray(skills.interests)) errors.push('Skills interests must be an array')
  }

  return { isValid: errors.length === 0, errors }
}
