'use client'

import { useState } from 'react'
import BulletPointsInput from './BulletPointsInput'
import BoldButton from './BoldButton'

interface CustomEntry {
  id: string
  title: string
  subtitle: string
  startDate: string
  endDate: string
  isCurrent: boolean
  bullets: string[]
}

interface CustomSectionProps {
  sectionTitle: string
  sectionNumber: number
  data?: {
    sectionTitle: string
    entries: CustomEntry[]
  }
  onChange: (data: { sectionTitle: string; entries: CustomEntry[] }) => void
}

const CustomSection = ({ sectionTitle, sectionNumber, data, onChange }: CustomSectionProps) => {
  const [customTitle, setCustomTitle] = useState(data?.sectionTitle || sectionTitle)
  const [customEntries, setCustomEntries] = useState<CustomEntry[]>(
    data?.entries && data.entries.length > 0 ? data.entries : []
  )

  const handleTitleChange = (title: string) => {
    setCustomTitle(title)
    onChange({ sectionTitle: title, entries: customEntries })
  }

  const handleEntryChange = (
    id: string,
    field: keyof CustomEntry,
    value: string | boolean | string[]
  ) => {
    const updatedEntries = customEntries.map((entry) => {
      if (entry.id === id) {
        const updatedEntry = { ...entry, [field]: value }

        // If marking as current, clear end date
        if (field === 'isCurrent' && value === true) {
          updatedEntry.endDate = ''
        }

        return updatedEntry
      }
      return entry
    })
    setCustomEntries(updatedEntries)
    onChange({ sectionTitle: customTitle, entries: updatedEntries })
  }

  const handleBoldText = (
    id: string,
    field: 'title' | 'subtitle',
    selectedText: string,
    startPos: number,
    endPos: number
  ) => {
    const updatedEntries = customEntries.map((entry) => {
      if (entry.id === id) {
        const currentText = entry[field]
        const beforeSelection = currentText.substring(0, startPos)
        const afterSelection = currentText.substring(endPos)
        const boldedText = `**${selectedText}**`

        const newText = beforeSelection + boldedText + afterSelection
        return { ...entry, [field]: newText }
      }
      return entry
    })
    setCustomEntries(updatedEntries)
    onChange({ sectionTitle: customTitle, entries: updatedEntries })
  }

  const addCustomEntry = () => {
    const newEntry: CustomEntry = {
      id: Date.now().toString(),
      title: '',
      subtitle: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      bullets: [''],
    }
    const updatedEntries = [...customEntries, newEntry]
    setCustomEntries(updatedEntries)
    onChange({ sectionTitle: customTitle, entries: updatedEntries })
  }

  const removeCustomEntry = (id: string) => {
    const updatedEntries = customEntries.filter((entry) => entry.id !== id)
    setCustomEntries(updatedEntries)
    onChange({ sectionTitle: customTitle, entries: updatedEntries })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6 xl:flex-row xl:gap-8">
        {/* Main Content - Left Side */}
        <div className="flex-1 space-y-4">
          {/* Section Title Configuration */}
          <div className="rounded-3xl bg-surface p-4 ring-1 ring-border sm:p-6">
            <div className="min-w-0">
              <label
                htmlFor="section-title"
                className="mb-1.5 block text-small font-semibold text-fg"
              >
                Custom Section Title
              </label>
              <input
                id="section-title"
                type="text"
                value={customTitle}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
                placeholder="e.g., Publications, Patents, Volunteer Work, Honors"
              />
            </div>
          </div>

          {customEntries.length === 0 ? (
            <div className="rounded-3xl bg-bg p-6 text-center ring-1 ring-border sm:p-8">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-sun text-fg">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>
              <h3 className="mb-1.5 text-h4 font-bold text-fg">No Entries Added Yet</h3>
              <p className="mb-5 text-small text-fg-2">
                Add custom items such as publications, patents, awards, or volunteer experience.
              </p>
              <button
                type="button"
                onClick={addCustomEntry}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-6 text-small font-semibold text-white"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Add Entry
              </button>
            </div>
          ) : (
            customEntries.map((entry, index) => (
              <div key={entry.id} className="rounded-3xl bg-surface p-4 ring-1 ring-border sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-h4 font-bold text-fg">Entry {index + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeCustomEntry(entry.id)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-small font-semibold text-fg-2 ring-1 ring-border transition-colors hover:bg-[#FDECEC] hover:text-[#B42318]"
                    title="Remove entry"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    <span>Remove</span>
                  </button>
                </div>

                <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Title */}
                  <div className="min-w-0">
                    <label
                      htmlFor={`title-${entry.id}`}
                      className="mb-1.5 block text-small font-semibold text-fg"
                    >
                      Title / Role / Honor
                    </label>
                    <div className="flex items-center gap-2" data-bold-scope>
                      <input
                        id={`title-${entry.id}`}
                        type="text"
                        value={entry.title}
                        onChange={(e) => handleEntryChange(entry.id, 'title', e.target.value)}
                        className="min-w-0 flex-1 rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
                        placeholder="e.g., Best Research Paper Award"
                        ref={(el) => {
                          if (el) {
                            Object.assign(el, { boldButtonRef: el })
                          }
                        }}
                      />
                      <BoldButton
                        onBold={(selectedText, startPos, endPos) =>
                          handleBoldText(entry.id, 'title', selectedText, startPos, endPos)
                        }
                      />
                    </div>
                  </div>

                  {/* Subtitle */}
                  <div className="min-w-0">
                    <label
                      htmlFor={`subtitle-${entry.id}`}
                      className="mb-1.5 block text-small font-semibold text-fg"
                    >
                      Organization / Subtitle (optional)
                    </label>
                    <div className="flex items-center gap-2" data-bold-scope>
                      <input
                        id={`subtitle-${entry.id}`}
                        type="text"
                        value={entry.subtitle}
                        onChange={(e) => handleEntryChange(entry.id, 'subtitle', e.target.value)}
                        className="min-w-0 flex-1 rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
                        placeholder="e.g., IEEE Computer Society"
                        ref={(el) => {
                          if (el) {
                            Object.assign(el, { boldButtonRef: el })
                          }
                        }}
                      />
                      <BoldButton
                        onBold={(selectedText, startPos, endPos) =>
                          handleBoldText(entry.id, 'subtitle', selectedText, startPos, endPos)
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Date Range */}
                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
                  <div className="min-w-0">
                    <label
                      htmlFor={`start-date-${entry.id}`}
                      className="mb-1.5 block text-small font-semibold text-fg"
                    >
                      Start Date (optional)
                    </label>
                    <input
                      id={`start-date-${entry.id}`}
                      type="text"
                      value={entry.startDate}
                      onChange={(e) => handleEntryChange(entry.id, 'startDate', e.target.value)}
                      className="w-full rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
                      placeholder="e.g., Jan 2023"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor={`end-date-${entry.id}`}
                      className="mb-1.5 block text-small font-semibold text-fg"
                    >
                      End Date (optional)
                    </label>
                    <input
                      id={`end-date-${entry.id}`}
                      type="text"
                      value={entry.endDate}
                      onChange={(e) => handleEntryChange(entry.id, 'endDate', e.target.value)}
                      disabled={entry.isCurrent}
                      className="w-full rounded-2xl border-0 bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal disabled:bg-muted disabled:text-fg-3"
                      placeholder={entry.isCurrent ? 'Present' : 'e.g., Dec 2023'}
                    />
                  </div>

                  <div className="flex min-h-11 items-center">
                    <label
                      htmlFor={`current-${entry.id}`}
                      className="flex cursor-pointer items-center gap-3 text-small font-semibold text-fg"
                    >
                      <input
                        id={`current-${entry.id}`}
                        type="checkbox"
                        checked={entry.isCurrent}
                        onChange={(e) => handleEntryChange(entry.id, 'isCurrent', e.target.checked)}
                        className="h-5 w-5 shrink-0 rounded border-border-strong text-signal focus:ring-2 focus:ring-signal focus:ring-offset-0"
                      />
                      <span>Ongoing / Current</span>
                    </label>
                  </div>
                </div>

                {/* Bullet Points */}
                <BulletPointsInput
                  bullets={entry.bullets}
                  onChange={(bullets) => handleEntryChange(entry.id, 'bullets', bullets)}
                  placeholder="Add details, publication citations, or scope of accomplishment..."
                  maxBullets={15}
                />
              </div>
            ))
          )}

          {/* Add Entry Button */}
          {customEntries.length > 0 && (
            <button
              type="button"
              onClick={addCustomEntry}
              className="flex min-h-[3.5rem] w-full items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-border-strong px-4 py-3 text-small font-semibold text-fg transition-colors hover:border-signal hover:bg-signal-tint"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add Another Entry
            </button>
          )}
        </div>

        {/* Tips Section - Right Side */}
        <div className="w-full xl:w-72 xl:flex-shrink-0">
          <div className="rounded-3xl bg-sun-soft p-5 text-small text-fg-2">
            <div className="flex items-start gap-2.5">
              <svg
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-fg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h4 className="mb-1.5 font-bold text-fg">Custom Section Tips</h4>
                <ul className="space-y-1 text-fg-2">
                  <li>• Use for patents, awards, publications, or volunteer work</li>
                  <li>• Keep entries structured chronologically</li>
                  <li>• Highlight impact and scope in bullet points</li>
                  <li>• Use standard citations for research papers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomSection
