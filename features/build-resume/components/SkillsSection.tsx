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
  onSave?: () => void
}

const SkillsSection = ({ data, onChange, onSave }: SkillsSectionProps) => {
  // Use ref to store the actual data to avoid re-renders
  const skillsDataRef = useRef<SkillsData>(
    data || {
      technical: [],
      languages: [],
      interests: [],
    }
  )

  // State only for triggering re-renders when needed (like adding/removing skills)
  const [renderTrigger, setRenderTrigger] = useState(0)

  // Create refs for all possible skill inputs (up to 10 per category)
  const inputRefs = useRef<Record<string, (HTMLInputElement | null)[]>>({
    technical: [],
    languages: [],
    interests: [],
  })

  // Use ref to store the latest onChange function to avoid dependency issues
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  // Track if data has been saved to parent
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  const [enabledFields, setEnabledFields] = useState<Record<keyof SkillsData, boolean>>({
    technical: data?.technical?.some((skill) => skill.trim() !== '') || false,
    languages: data?.languages?.some((skill) => skill.trim() !== '') || false,
    interests: data?.interests?.some((skill) => skill.trim() !== '') || false,
  })

  // What we last sent up, so the sync below does not reset the inputs with our own data.
  const lastSentRef = useRef<string>('')

  /**
   * Send what was typed to the resume (25 Dec 2026). Before this, nothing called saveData(), so
   * skills never reached the preview, the saved resume or the Word file. Runs when focus leaves a
   * field and when the step is left, not on every key, so typing never loses focus.
   */
  const commit = useCallback(() => {
    const copy: SkillsData = {
      technical: [...(skillsDataRef.current.technical ?? [])],
      languages: [...(skillsDataRef.current.languages ?? [])],
      interests: [...(skillsDataRef.current.interests ?? [])],
    }
    const json = JSON.stringify(copy)
    if (json === lastSentRef.current) return
    lastSentRef.current = json
    onChangeRef.current(copy)
  }, [])

  useEffect(() => () => commit(), [commit])

  // Sync with external data changes
  useEffect(() => {
    if (data && JSON.stringify(data) === lastSentRef.current) return
    if (data) {
      skillsDataRef.current = data
      setEnabledFields({
        technical: data.technical?.some((skill) => skill.trim() !== '') || false,
        languages: data.languages?.some((skill) => skill.trim() !== '') || false,
        interests: data.interests?.some((skill) => skill.trim() !== '') || false,
      })
      setHasUnsavedChanges(false)
      setRenderTrigger((prev) => prev + 1) // Trigger re-render to update display
    }
  }, [data])

  // Function to save data to parent
  const saveData = useCallback(() => {
    onChangeRef.current(skillsDataRef.current)
    setHasUnsavedChanges(false)
    onSave?.()
  }, [onSave])

  // Note: saveData function is available but not exposed via ref

  // Stable function that doesn't depend on changing values
  const handleSkillsChange = useCallback((field: keyof SkillsData, value: string[]) => {
    skillsDataRef.current = { ...skillsDataRef.current, [field]: value }
    setHasUnsavedChanges(true)
    setRenderTrigger((prev) => prev + 1) // Trigger re-render to update display
    commit()
  }, [])

  const handleFieldToggle = useCallback(
    (field: keyof SkillsData, enabled: boolean) => {
      setEnabledFields((prev) => ({ ...prev, [field]: enabled }))

      if (enabled) {
        // When enabling, add an empty skill if none exist
        if (skillsDataRef.current[field].length === 0) {
          skillsDataRef.current = { ...skillsDataRef.current, [field]: [''] }
          setHasUnsavedChanges(true)
          setRenderTrigger((prev) => prev + 1)
          commit()
        }
      } else {
        // When disabling, clear all skills
        handleSkillsChange(field, [])
      }
    },
    [handleSkillsChange]
  )

  const addSkill = useCallback((field: keyof SkillsData) => {
    const currentSkills = skillsDataRef.current[field]
    if (currentSkills.length < 10) {
      // Limit to 10 skills per category
      const newSkills = [...currentSkills, '']
      skillsDataRef.current = { ...skillsDataRef.current, [field]: newSkills }
      setHasUnsavedChanges(true)
      setRenderTrigger((prev) => prev + 1)
      commit()
    }
  }, [])

  const removeSkill = useCallback((field: keyof SkillsData, index: number) => {
    const currentSkills = skillsDataRef.current[field]
    if (currentSkills.length > 1) {
      const newSkills = currentSkills.filter((_, i) => i !== index)
      skillsDataRef.current = { ...skillsDataRef.current, [field]: newSkills }
      setHasUnsavedChanges(true)
      setRenderTrigger((prev) => prev + 1)
      commit()
    }
  }, [])

  const updateSkill = useCallback((field: keyof SkillsData, index: number, value: string) => {
    // Update the ref directly without causing re-renders
    skillsDataRef.current[field][index] = value
    setHasUnsavedChanges(true)
    // NO setRenderTrigger here - this prevents re-renders during typing!
  }, [])

  const handleBoldText = useCallback(
    (
      field: keyof SkillsData,
      index: number,
      selectedText: string,
      startPos: number,
      endPos: number
    ) => {
      const currentSkills = [...skillsDataRef.current[field]]
      const currentSkill = currentSkills[index]
      const beforeSelection = currentSkill.substring(0, startPos)
      const afterSelection = currentSkill.substring(endPos)
      const boldedText = `**${selectedText}**`

      const newSkill = beforeSelection + boldedText + afterSelection
      currentSkills[index] = newSkill
      skillsDataRef.current = { ...skillsDataRef.current, [field]: currentSkills }
      setHasUnsavedChanges(true)
      setRenderTrigger((prev) => prev + 1) // Trigger re-render for bold text display
      commit()
    },
    []
  )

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
    const skills = skillsDataRef.current[field]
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
            {skills.map((skill, index) => (
              <div key={`${field}-${index}`} className="flex items-center gap-2">
                <input
                  ref={(el) => {
                    if (inputRefs.current[field]) {
                      inputRefs.current[field][index] = el
                    }
                  }}
                  type="text"
                  defaultValue={skill}
                  onChange={(e) => updateSkill(field, index, e.target.value)}
                  className={`${inputCls} min-w-0 flex-1`}
                  placeholder={placeholder}
                  aria-label={`${title}: line ${index + 1}`}
                />

                <div className="flex flex-shrink-0 items-center gap-2">
                  <BoldButton
                    inputRef={{ current: inputRefs.current[field][index] }}
                    onBold={(selectedText, startPos, endPos) =>
                      handleBoldText(field, index, selectedText, startPos, endPos)
                    }
                  />

                  {skills.length > 1 && (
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

            {skills.length < 10 && (
              <AddButton onClick={() => addSkill(field)}>Add another line</AddButton>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6" onBlur={commit}>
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
