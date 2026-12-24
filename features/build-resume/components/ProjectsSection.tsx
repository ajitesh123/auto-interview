'use client'

import { useState } from 'react'
import { AddButton, EmptyState, EntryCard, Field, Icon, SectionHeader, Tip, inputCls } from './ui'
import BulletPointsInput from './BulletPointsInput'

interface ProjectEntry {
  id: string
  projectName: string
  bullets: string[]
  link: string
}

interface ProjectsSectionProps {
  data?: ProjectEntry[]
  onChange: (data: ProjectEntry[]) => void
}

const ProjectsSection = ({ data, onChange }: ProjectsSectionProps) => {
  const [projectEntries, setProjectEntries] = useState<ProjectEntry[]>(
    data && data.length > 0 ? data : []
  )

  const handleEntryChange = (id: string, field: keyof ProjectEntry, value: string | string[]) => {
    const updatedEntries = projectEntries.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry
    )
    setProjectEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const addProjectEntry = () => {
    const newEntry: ProjectEntry = {
      id: Date.now().toString(),
      projectName: '',
      bullets: [''],
      link: '',
    }
    const updatedEntries = [...projectEntries, newEntry]
    setProjectEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const removeProjectEntry = (id: string) => {
    const updatedEntries = projectEntries.filter((entry) => entry.id !== id)
    setProjectEntries(updatedEntries)
    onChange(updatedEntries)
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Projects"
        hint="College projects, a final-year project, a hackathon build or something you made on your own. For a fresher this step matters most."
      />

      <div className="space-y-4">
        {projectEntries.length === 0 ? (
          <EmptyState
            title="No projects added yet"
            body="For students, freshers and anyone in tech or design: add one or two projects you can talk about for five minutes. Nothing to show yet? You can skip this step."
            action="Add a project"
            onAdd={addProjectEntry}
          />
        ) : (
          projectEntries.map((entry, index) => (
            <EntryCard
              key={entry.id}
              title={`Project ${index + 1}`}
              onRemove={() => removeProjectEntry(entry.id)}
              removeLabel={`Remove project ${index + 1}`}
            >
              <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field id={`projectName-${entry.id}`} label="Project name">
                  <input
                    id={`projectName-${entry.id}`}
                    type="text"
                    value={entry.projectName}
                    onChange={(e) => handleEntryChange(entry.id, 'projectName', e.target.value)}
                    className={inputCls}
                    placeholder="e.g., Attendance app for my college"
                  />
                </Field>

                <Field id={`projectLink-${entry.id}`} label="Project link" optional>
                  <input
                    id={`projectLink-${entry.id}`}
                    type="url"
                    inputMode="url"
                    value={entry.link}
                    onChange={(e) => handleEntryChange(entry.id, 'link', e.target.value)}
                    className={inputCls}
                    placeholder="https://github.com/user/project"
                  />
                </Field>
              </div>

              <BulletPointsInput
                bullets={entry.bullets}
                onChange={(bullets) => handleEntryChange(entry.id, 'bullets', bullets)}
                placeholder="e.g., Built an Android app in Kotlin that 300 students use to mark attendance"
                maxBullets={15}
                label="What you built"
              />

              {entry.link && (
                <div className="mt-4 flex items-center gap-2 rounded-2xl bg-bg px-4 py-3 text-small ring-1 ring-border">
                  <Icon name="link" className="h-4 w-4 text-fg-3" />
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-semibold text-signal-ink underline underline-offset-2"
                  >
                    {entry.link}
                  </a>
                </div>
              )}
            </EntryCard>
          ))
        )}

        {projectEntries.length > 0 && (
          <AddButton onClick={addProjectEntry}>Add another project</AddButton>
        )}
      </div>

      <Tip title="Project tips">
        <ul className="list-disc space-y-1 pl-5">
          <li>Say what problem it solved and what you built.</li>
          <li>Name the tools you used: language, framework, database.</li>
          <li>Add a number: users, speed, accuracy, marks or rank.</li>
          <li>In a team project, write only your own part.</li>
        </ul>
      </Tip>
    </div>
  )
}

export default ProjectsSection
