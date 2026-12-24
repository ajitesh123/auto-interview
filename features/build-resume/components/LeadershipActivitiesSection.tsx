'use client'

import { useState } from 'react'
import {
  AddButton,
  CheckRow,
  DateOrderHint,
  EmptyState,
  EntryCard,
  Field,
  MONTHS,
  SectionHeader,
  Tip,
  inputCls,
  selectCls,
  startsAfterEnd,
  yearOptions,
} from './ui'
import BulletPointsInput from './BulletPointsInput'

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

interface LeadershipActivitiesSectionProps {
  data?: LeadershipEntry[]
  onChange: (data: LeadershipEntry[]) => void
}

const LeadershipActivitiesSection = ({ data, onChange }: LeadershipActivitiesSectionProps) => {
  const [leadershipEntries, setLeadershipEntries] = useState<LeadershipEntry[]>(
    data && data.length > 0 ? data : []
  )

  const handleEntryChange = (
    id: string,
    field: keyof LeadershipEntry,
    value: string | boolean | string[]
  ) => {
    const updatedEntries = leadershipEntries.map((entry) => {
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
    setLeadershipEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const addLeadershipEntry = () => {
    const newEntry: LeadershipEntry = {
      id: Date.now().toString(),
      title: '',
      organization: '',
      location: '',
      startMonth: '',
      startYear: '',
      endMonth: '',
      endYear: '',
      isCurrent: false,
      bullets: [''],
    }
    const updatedEntries = [...leadershipEntries, newEntry]
    setLeadershipEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const removeLeadershipEntry = (id: string) => {
    const updatedEntries = leadershipEntries.filter((entry) => entry.id !== id)
    setLeadershipEntries(updatedEntries)
    onChange(updatedEntries)
  }

  const months = MONTHS

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Positions of responsibility"
        hint="Club roles, college fest committees, class representative, NSS or NCC, volunteering."
      />

      <div className="space-y-4">
        {leadershipEntries.length === 0 ? (
          <EmptyState
            title="No positions added yet"
            body="For students and freshers who ran a club, an event or a team, even a small one. Nothing like that? You can skip this step."
            action="Add a position"
            onAdd={addLeadershipEntry}
          />
        ) : (
          leadershipEntries.map((entry, index) => (
            <EntryCard
              key={entry.id}
              title={`Position ${index + 1}`}
              onRemove={() => removeLeadershipEntry(entry.id)}
              removeLabel={`Remove position ${index + 1}`}
            >
              <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id={`title-${entry.id}`} label="Your role">
                  <input
                    id={`title-${entry.id}`}
                    type="text"
                    value={entry.title}
                    onChange={(e) => handleEntryChange(entry.id, 'title', e.target.value)}
                    className={inputCls}
                    placeholder="e.g., President, Event Head, Volunteer"
                  />
                </Field>

                <Field id={`organization-${entry.id}`} label="Club or organisation">
                  <input
                    id={`organization-${entry.id}`}
                    type="text"
                    value={entry.organization}
                    onChange={(e) => handleEntryChange(entry.id, 'organization', e.target.value)}
                    className={inputCls}
                    placeholder="e.g., Coding Club, NSS, Rotaract"
                  />
                </Field>

                <Field id={`location-${entry.id}`} label="City" optional className="sm:col-span-2">
                  <input
                    id={`location-${entry.id}`}
                    type="text"
                    value={entry.location}
                    onChange={(e) => handleEntryChange(entry.id, 'location', e.target.value)}
                    className={inputCls}
                    placeholder="e.g., Pune"
                  />
                </Field>

                <CheckRow
                  id={`current-${entry.id}`}
                  checked={entry.isCurrent}
                  onChange={(checked) => handleEntryChange(entry.id, 'isCurrent', checked)}
                  className="sm:col-span-2"
                >
                  I hold this position now
                </CheckRow>

                <fieldset className="min-w-0">
                  <legend className="mb-1.5 text-small font-semibold text-fg">Start date</legend>
                  <div className="grid grid-cols-[1.3fr_1fr] gap-3">
                    <div>
                      <label htmlFor={`startMonth-${entry.id}`} className="sr-only">
                        Start month
                      </label>
                      <select
                        id={`startMonth-${entry.id}`}
                        value={entry.startMonth}
                        onChange={(e) => handleEntryChange(entry.id, 'startMonth', e.target.value)}
                        aria-invalid={startsAfterEnd(entry) || undefined}
                        aria-describedby={
                          startsAfterEnd(entry) ? `date-order-${entry.id}` : undefined
                        }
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
                      <label htmlFor={`startYear-${entry.id}`} className="sr-only">
                        Start year
                      </label>
                      <select
                        id={`startYear-${entry.id}`}
                        value={entry.startYear}
                        onChange={(e) => handleEntryChange(entry.id, 'startYear', e.target.value)}
                        aria-invalid={startsAfterEnd(entry) || undefined}
                        aria-describedby={
                          startsAfterEnd(entry) ? `date-order-${entry.id}` : undefined
                        }
                        className={selectCls}
                      >
                        <option value="">Year</option>
                        {yearOptions(0, entry.startYear).map((year) => (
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
                        <label htmlFor={`endMonth-${entry.id}`} className="sr-only">
                          End month
                        </label>
                        <select
                          id={`endMonth-${entry.id}`}
                          value={entry.endMonth}
                          onChange={(e) => handleEntryChange(entry.id, 'endMonth', e.target.value)}
                          aria-invalid={startsAfterEnd(entry) || undefined}
                          aria-describedby={
                            startsAfterEnd(entry) ? `date-order-${entry.id}` : undefined
                          }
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
                        <label htmlFor={`endYear-${entry.id}`} className="sr-only">
                          End year
                        </label>
                        <select
                          id={`endYear-${entry.id}`}
                          value={entry.endYear}
                          onChange={(e) => handleEntryChange(entry.id, 'endYear', e.target.value)}
                          aria-invalid={startsAfterEnd(entry) || undefined}
                          aria-describedby={
                            startsAfterEnd(entry) ? `date-order-${entry.id}` : undefined
                          }
                          className={selectCls}
                        >
                          <option value="">Year</option>
                          {yearOptions(3, entry.endYear).map((year) => (
                            <option key={year} value={year.toString()}>
                              {year}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>
                )}
                <DateOrderHint id={`date-order-${entry.id}`} show={startsAfterEnd(entry)} />
              </div>

              <div className="border-t border-border pt-5">
                <BulletPointsInput
                  bullets={entry.bullets}
                  onChange={(bullets) => handleEntryChange(entry.id, 'bullets', bullets)}
                  placeholder="e.g., Organised the annual hackathon for 400+ students and raised ₹5 lakh in sponsorships"
                  maxBullets={15}
                  label="What you did"
                />
              </div>
            </EntryCard>
          ))
        )}

        {leadershipEntries.length > 0 && (
          <AddButton onClick={addLeadershipEntry}>Add another position</AddButton>
        )}
      </div>

      <Tip title="What to write here">
        <ul className="list-disc space-y-1 pl-5">
          <li>Say how big it was: team size, budget in rupees, number of people who came.</li>
          <li>Show that you started something or solved a problem, not only the title you held.</li>
        </ul>
      </Tip>
    </div>
  )
}

export default LeadershipActivitiesSection
