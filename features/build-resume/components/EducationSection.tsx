'use client'

import { useState } from 'react'
import { AddButton, EntryCard, Field, MONTHS, SectionHeader, Tip, inputCls, selectCls } from './ui'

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

interface EducationSectionProps {
  data?: EducationEntry[]
  onChange: (data: EducationEntry[]) => void
}

const EducationSection = ({ data, onChange }: EducationSectionProps) => {
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>(
    data && data.length > 0
      ? data
      : [
          {
            id: '1',
            degree: '',
            major: '',
            university: '',
            location: '',
            graduationMonth: '',
            graduationYear: '',
            gpa: '',
          },
        ]
  )

  const handleEntryChange = (id: string, field: keyof EducationEntry, value: string) => {
    const updatedEntries = educationEntries.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry
    )
    setEducationEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const addEducationEntry = () => {
    const newEntry: EducationEntry = {
      id: Date.now().toString(),
      degree: '',
      major: '',
      university: '',
      location: '',
      graduationMonth: '',
      graduationYear: '',
      gpa: '',
    }
    const updatedEntries = [...educationEntries, newEntry]
    setEducationEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const removeEducationEntry = (id: string) => {
    if (educationEntries.length > 1) {
      const updatedEntries = educationEntries.filter((entry) => entry.id !== id)
      setEducationEntries(updatedEntries)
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
        title="Education"
        hint="Start with your latest degree or course. Still studying? Pick the month you expect to finish."
      />

      <div className="space-y-4">
        {educationEntries.map((entry, index) => (
          <EntryCard
            key={entry.id}
            title={`Education ${index + 1}`}
            onRemove={
              educationEntries.length > 1 ? () => removeEducationEntry(entry.id) : undefined
            }
            removeLabel={`Remove education ${index + 1}`}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                id={`degree-${entry.id}`}
                label="Degree or course"
                required
                className="sm:col-span-2"
              >
                <input
                  id={`degree-${entry.id}`}
                  type="text"
                  value={entry.degree}
                  onChange={(e) => handleEntryChange(entry.id, 'degree', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., B.Tech in Computer Science, B.Com, MBA"
                />
              </Field>

              <Field id={`major-${entry.id}`} label="Specialisation" optional>
                <input
                  id={`major-${entry.id}`}
                  type="text"
                  value={entry.major}
                  onChange={(e) => handleEntryChange(entry.id, 'major', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., Finance, Data Science"
                />
              </Field>

              <Field id={`university-${entry.id}`} label="College or university" required>
                <input
                  id={`university-${entry.id}`}
                  type="text"
                  value={entry.university}
                  onChange={(e) => handleEntryChange(entry.id, 'university', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., Delhi University"
                />
              </Field>

              <Field id={`location-${entry.id}`} label="City" optional>
                <input
                  id={`location-${entry.id}`}
                  type="text"
                  value={entry.location}
                  onChange={(e) => handleEntryChange(entry.id, 'location', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., New Delhi"
                />
              </Field>

              <Field
                id={`gpa-${entry.id}`}
                label="CGPA or percentage"
                optional
                hint="Printed as you type it, so write the scale too."
              >
                <input
                  id={`gpa-${entry.id}`}
                  type="text"
                  value={entry.gpa}
                  onChange={(e) => handleEntryChange(entry.id, 'gpa', e.target.value)}
                  className={inputCls}
                  placeholder="e.g., CGPA 8.4/10 or 82%"
                />
              </Field>

              <Field id={`graduation-month-${entry.id}`} label="Graduation month" required>
                <select
                  id={`graduation-month-${entry.id}`}
                  value={entry.graduationMonth}
                  onChange={(e) => handleEntryChange(entry.id, 'graduationMonth', e.target.value)}
                  className={selectCls}
                >
                  <option value="">Select month</option>
                  {months.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id={`graduation-year-${entry.id}`} label="Graduation year" required>
                <select
                  id={`graduation-year-${entry.id}`}
                  value={entry.graduationYear}
                  onChange={(e) => handleEntryChange(entry.id, 'graduationYear', e.target.value)}
                  className={selectCls}
                >
                  <option value="">Select year</option>
                  {years.map((year) => (
                    <option key={year} value={year.toString()}>
                      {year}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </EntryCard>
        ))}

        {educationEntries.length < 4 && (
          <AddButton onClick={addEducationEntry}>Add another degree or course</AddButton>
        )}
      </div>

      <Tip title="Education tips">
        <ul className="list-disc space-y-1 pl-5">
          <li>Put your highest or most recent degree first.</li>
          <li>Add your CGPA or percentage only if it helps you.</li>
          <li>Write the college name in full, not just the short form.</li>
        </ul>
      </Tip>
    </div>
  )
}

export default EducationSection
