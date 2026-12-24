'use client'

import { useState } from 'react'
import {
  AddButton,
  CheckRow,
  EntryCard,
  Field,
  MONTHS,
  SectionHeader,
  Tip,
  inputCls,
  selectCls,
} from './ui'
import BulletPointsInput from './BulletPointsInput'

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

interface ExperienceSectionProps {
  data?: ExperienceEntry[]
  onChange: (data: ExperienceEntry[]) => void
}

const ExperienceSection = ({ data, onChange }: ExperienceSectionProps) => {
  const [experienceEntries, setExperienceEntries] = useState<ExperienceEntry[]>(
    data && data.length > 0
      ? data
      : [
          {
            id: '1',
            jobTitle: '',
            company: '',
            location: '',
            startMonth: '',
            startYear: '',
            endMonth: '',
            endYear: '',
            isCurrent: false,
            bullets: [''],
          },
        ]
  )

  const handleEntryChange = (
    id: string,
    field: keyof ExperienceEntry,
    value: string | boolean | string[]
  ) => {
    const updatedEntries = experienceEntries.map((entry) => {
      if (entry.id === id) {
        const updatedEntry = { ...entry, [field]: value }

        // If marking as current, clear end date
        if (field === 'isCurrent' && value === true) {
          updatedEntry.endMonth = ''
          updatedEntry.endYear = ''
        }

        return updatedEntry
      }
      return entry
    })
    setExperienceEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const addExperienceEntry = () => {
    const newEntry: ExperienceEntry = {
      id: Date.now().toString(),
      jobTitle: '',
      company: '',
      location: '',
      startMonth: '',
      startYear: '',
      endMonth: '',
      endYear: '',
      isCurrent: false,
      bullets: [''],
    }
    const updatedEntries = [...experienceEntries, newEntry]
    setExperienceEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const removeExperienceEntry = (id: string) => {
    if (experienceEntries.length > 1) {
      const updatedEntries = experienceEntries.filter((entry) => entry.id !== id)
      setExperienceEntries(updatedEntries)
      onChange(updatedEntries)
    }
  }

  const months = MONTHS

  const currentYear = new Date().getFullYear()
  const years = Array.from(
    { length: currentYear - 1950 + (2030 - currentYear) + 1 },
    (_, i) => 2030 - i
  )

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Work experience"
        hint="Internships, part-time work and freelance jobs all count. No experience yet? Leave this blank and press Next."
      />

      <div className="space-y-4">
        {experienceEntries.map((entry, index) => (
          <EntryCard
            key={entry.id}
            title={`Experience ${index + 1}`}
            onRemove={
              experienceEntries.length > 1 ? () => removeExperienceEntry(entry.id) : undefined
            }
            removeLabel={`Remove experience ${index + 1}`}
          >
            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field id={`job-title-${entry.id}`} label="Job title">
                <input
                  id={`job-title-${entry.id}`}
                  type="text"
                  value={entry.jobTitle}
                  onChange={(e) => handleEntryChange(entry.id, 'jobTitle', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., Software Engineer Intern"
                />
              </Field>

              <Field id={`company-${entry.id}`} label="Company name">
                <input
                  id={`company-${entry.id}`}
                  type="text"
                  value={entry.company}
                  onChange={(e) => handleEntryChange(entry.id, 'company', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., Infosys, Flipkart, a startup"
                />
              </Field>

              <Field id={`location-${entry.id}`} label="City" optional className="sm:col-span-2">
                <input
                  id={`location-${entry.id}`}
                  type="text"
                  value={entry.location}
                  onChange={(e) => handleEntryChange(entry.id, 'location', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., Bengaluru (or Remote)"
                />
              </Field>

              <CheckRow
                id={`current-${entry.id}`}
                checked={entry.isCurrent}
                onChange={(checked) => handleEntryChange(entry.id, 'isCurrent', checked)}
                className="sm:col-span-2"
              >
                I work here now
              </CheckRow>

              <fieldset className="min-w-0">
                <legend className="mb-1.5 text-small font-semibold text-fg">Start date</legend>
                <div className="grid grid-cols-[1.3fr_1fr] gap-3">
                  <div>
                    <label htmlFor={`start-month-${entry.id}`} className="sr-only">
                      Start month
                    </label>
                    <select
                      id={`start-month-${entry.id}`}
                      value={entry.startMonth}
                      onChange={(e) => handleEntryChange(entry.id, 'startMonth', e.target.value)}
                      className={selectCls}
                    >
                      <option value="">Month</option>
                      {months.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`start-year-${entry.id}`} className="sr-only">
                      Start year
                    </label>
                    <select
                      id={`start-year-${entry.id}`}
                      value={entry.startYear}
                      onChange={(e) => handleEntryChange(entry.id, 'startYear', e.target.value)}
                      className={selectCls}
                    >
                      <option value="">Year</option>
                      {years.map((year) => (
                        <option key={year} value={year.toString()}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              {!entry.isCurrent && (
                <fieldset className="min-w-0">
                  <legend className="mb-1.5 text-small font-semibold text-fg">End date</legend>
                  <div className="grid grid-cols-[1.3fr_1fr] gap-3">
                    <div>
                      <label htmlFor={`end-month-${entry.id}`} className="sr-only">
                        End month
                      </label>
                      <select
                        id={`end-month-${entry.id}`}
                        value={entry.endMonth}
                        onChange={(e) => handleEntryChange(entry.id, 'endMonth', e.target.value)}
                        className={selectCls}
                      >
                        <option value="">Month</option>
                        {months.map((month) => (
                          <option key={month} value={month}>
                            {month}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`end-year-${entry.id}`} className="sr-only">
                        End year
                      </label>
                      <select
                        id={`end-year-${entry.id}`}
                        value={entry.endYear}
                        onChange={(e) => handleEntryChange(entry.id, 'endYear', e.target.value)}
                        className={selectCls}
                      >
                        <option value="">Year</option>
                        {years.map((year) => (
                          <option key={year} value={year.toString()}>
                            {year}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </fieldset>
              )}
            </div>

            <div className="border-t border-border pt-5">
              <BulletPointsInput
                bullets={entry.bullets}
                onChange={(bullets) => handleEntryChange(entry.id, 'bullets', bullets)}
                placeholder="e.g., Built a Python script that sends fee reminders, saving the accounts team 6 hours a week"
                maxBullets={15}
                label="What you did"
              />
            </div>
          </EntryCard>
        ))}

        <AddButton onClick={addExperienceEntry}>Add another job or internship</AddButton>
      </div>

      <Tip title="A simple formula for each line">
        <p>
          Did <strong>[X]</strong>, measured by <strong>[Y]</strong>, by doing <strong>[Z]</strong>.
          Start with an action word and add a number where you can: a percentage, rupees, hours
          saved or people reached.
        </p>
      </Tip>
    </div>
  )
}

export default ExperienceSection
