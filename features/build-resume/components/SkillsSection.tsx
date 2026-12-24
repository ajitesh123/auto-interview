'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { SkillsData } from '../../../lib/resumeStore'
import BoldButton from './BoldButton'
import {
  AddButton,
  Icon,
  SectionHeader,
  SkipNote,
  Tip,
  checkboxCls,
  focusRing,
  inputCls,
} from './ui'

interface SkillsSectionProps {
  data?: SkillsData
  onChange: (data: SkillsData) => void
}

// Saved drafts and old tabs may hold anything: keep only lists of text.
const list = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
const normalise = (d?: Partial<SkillsData> | null): SkillsData => ({
  technical: list(d?.technical),
  languages: list(d?.languages),
  interests: list(d?.interests),
})
// What goes on the resume: lines with text only (an empty box is not a skill).
const filled = (d: SkillsData): SkillsData => ({
  technical: d.technical.filter((x) => x.trim() !== ''),
  languages: d.languages.filter((x) => x.trim() !== ''),
  interests: d.interests.filter((x) => x.trim() !== ''),
})
const enabledFrom = (d: SkillsData): Record<keyof SkillsData, boolean> => ({
  technical: d.technical.some((x) => x.trim() !== ''),
  languages: d.languages.some((x) => x.trim() !== ''),
  interests: d.interests.some((x) => x.trim() !== ''),
})

/**
 * Skills step. The boxes are controlled: what you see is what is saved, and every change goes to
 * the resume at once, so Finish and Save always have the latest text (25 Dec 2026; before this the
 * boxes kept their own text, so removing a line showed the wrong lines, and text typed just before
 * Finish could be missed when the box never lost focus).
 */
const SkillsSection = ({ data, onChange }: SkillsSectionProps) => {
  const [skills, setSkills] = useState<SkillsData>(() => normalise(data))
  const [enabledFields, setEnabledFields] = useState<Record<keyof SkillsData, boolean>>(() =>
    enabledFrom(normalise(data))
  )

  // Latest values for the handlers, so two changes in one event never work from an old copy.
  const skillsRef = useRef(skills)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  // What we last sent up, so the sync below does not reset the boxes with our own data.
  const lastSentRef = useRef<string>(JSON.stringify(filled(skills)))

  const parkedRef = useRef<Partial<Record<keyof SkillsData, string[]>>>({})

  const apply = useCallback((next: SkillsData) => {
    skillsRef.current = next
    setSkills(next)
    const out = filled(next)
    const json = JSON.stringify(out)
    if (json === lastSentRef.current) return
    lastSentRef.current = json
    onChangeRef.current(out)
  }, [])

  // Data changed from outside (not by this step): show it.
  useEffect(() => {
    if (!data) return
    const incoming = normalise(data)
    if (JSON.stringify(filled(incoming)) === lastSentRef.current) return
    lastSentRef.current = JSON.stringify(filled(incoming))
    skillsRef.current = incoming
    setSkills(incoming)
    setEnabledFields(enabledFrom(incoming))
  }, [data])

  const setField = useCallback(
    (field: keyof SkillsData, value: string[]) => apply({ ...skillsRef.current, [field]: value }),
    [apply]
  )

  const handleFieldToggle = (field: keyof SkillsData, enabled: boolean) => {
    setEnabledFields((prev) => ({ ...prev, [field]: enabled }))
    // Unticking takes the group off the resume but remembers its lines, so ticking it again
    // brings them back. Ticking an empty group opens one empty line.
    if (!enabled) {
      parkedRef.current[field] = skillsRef.current[field]
      setField(field, [])
    } else if (skillsRef.current[field].length === 0) {
      const parked = parkedRef.current[field]
      setField(field, parked && parked.length ? parked : [''])
    }
  }

  const addSkill = (field: keyof SkillsData) => {
    const current = skillsRef.current[field]
    if (current.length < 10) setField(field, [...current, ''])
  }

  const removeSkill = (field: keyof SkillsData, index: number) => {
    const current = skillsRef.current[field]
    if (current.length > 1)
      setField(
        field,
        current.filter((_, i) => i !== index)
      )
  }

  const updateSkill = (field: keyof SkillsData, index: number, value: string) =>
    setField(
      field,
      skillsRef.current[field].map((x, i) => (i === index ? value : x))
    )

  const handleBoldText = (
    field: keyof SkillsData,
    index: number,
    selectedText: string,
    startPos: number,
    endPos: number
  ) => {
    const current = skillsRef.current[field][index] ?? ''
    updateSkill(
      field,
      index,
      `${current.substring(0, startPos)}**${selectedText}**${current.substring(endPos)}`
    )
  }

  // A render function, not a component: a component declared in here is a new type on every
  // render, so React remounted every input and the keyboard closed after one letter.
  const renderSkillInput = ({
    field,
    title,
    placeholder,
  }: {
    field: keyof SkillsData
    title: string
    placeholder: string
  }) => {
    const lines = skills[field]
    const isEnabled = enabledFields[field]

    return (
      <div
        className={`rounded-3xl p-4 ring-1 ring-border transition-colors sm:p-6 ${isEnabled ? 'bg-surface' : 'bg-bg'}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-h4 font-bold text-fg">{title}</h3>
            <span
              className={`rounded-full px-2.5 py-0.5 text-caption font-semibold ${
                isEnabled ? 'bg-leaf-soft text-leaf-ink' : 'bg-muted text-fg-2'
              }`}
            >
              {isEnabled ? 'On your resume' : 'Left out'}
            </span>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-small font-semibold text-fg">
            <input
              type="checkbox"
              checked={isEnabled}
              onChange={(e) => handleFieldToggle(field, e.target.checked)}
              className={checkboxCls}
            />
            <span>
              Add to my resume<span className="sr-only">: {title}</span>
            </span>
          </label>
        </div>

        {isEnabled && (
          <div className="mt-3 space-y-3">
            {lines.map((skill, index) => (
              <div key={`${field}-${index}`} className="flex items-center gap-2" data-bold-scope>
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => updateSkill(field, index, e.target.value)}
                  className={`${inputCls} min-w-0 flex-1`}
                  placeholder={placeholder}
                  aria-label={`${title}: line ${index + 1}`}
                />

                <div className="flex flex-shrink-0 items-center gap-2">
                  <BoldButton
                    onBold={(selectedText, startPos, endPos) =>
                      handleBoldText(field, index, selectedText, startPos, endPos)
                    }
                  />

                  {lines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSkill(field, index)}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-fg-2 ring-1 ring-border-strong transition-colors hover:bg-[#FDECEC] hover:text-[#B42318] ${focusRing}`}
                      title="Remove this line"
                      aria-label={`Remove ${title} line ${index + 1}`}
                    >
                      <Icon name="close" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {lines.length < 10 && (
              <AddButton onClick={() => addSkill(field)}>Add another line</AddButton>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Skills and interests"
        hint="Tick a group to add it. Put related skills on one line with commas between them."
      />

      {!enabledFields.technical && !enabledFields.languages && !enabledFields.interests && (
        <SkipNote>
          Almost everyone should tick at least <strong className="text-fg">Technical skills</strong>
          : job posts are searched by the tools you name. Nothing to add right now? You can skip
          this step and finish.
        </SkipNote>
      )}

      <div className="space-y-4">
        <div key="technical">
          {renderSkillInput({
            field: 'technical',
            title: 'Technical skills',
            placeholder: 'e.g., Python, SQL, Excel, Power BI, Tally',
          })}
        </div>

        <div key="languages">
          {renderSkillInput({
            field: 'languages',
            title: 'Languages',
            placeholder: 'e.g., English (fluent), Hindi (native), Tamil (basic)',
          })}
        </div>

        <div key="interests">
          {renderSkillInput({
            field: 'interests',
            title: 'Interests and activities',
            placeholder: 'e.g., Cricket, chess, blogging, open source',
          })}
        </div>
      </div>

      <Tip title="Skills tips">
        <ul className="list-disc space-y-1 pl-5">
          <li>List only skills you can answer questions on in an interview.</li>
          <li>Group related tools together on one line.</li>
          <li>Give an honest level for each language.</li>
          <li>Keep interests real and short.</li>
        </ul>
      </Tip>
    </div>
  )
}

export default SkillsSection
