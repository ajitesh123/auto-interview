'use client'

import { useState } from 'react'
import { EmptyState, SectionHeader, Tip } from './ui'
import BulletPointsInput from './BulletPointsInput'

interface CertificationsSectionProps {
  data?: {
    bullets: string[]
  }
  onChange: (data: { bullets: string[] }) => void
}

const CertificationsSection = ({ data, onChange }: CertificationsSectionProps) => {
  const [bullets, setBullets] = useState<string[]>(
    data?.bullets && data.bullets.length > 0 ? data.bullets : []
  )

  const handleBulletsChange = (newBullets: string[]) => {
    setBullets(newBullets)
    onChange({ bullets: newBullets })
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Certifications"
        hint="Courses and certificates that match the job: NPTEL, Coursera, AWS, Google, Tally, NISM."
      />

      {bullets.length === 0 ? (
        <EmptyState
          title="No certifications added yet"
          body="For anyone who finished a course or exam that fits the job. One line each: its name, who gave it and the year. None yet? You can skip this step."
          action="Add a certification"
          onAdd={() => handleBulletsChange([''])}
        />
      ) : (
        <div className="rounded-3xl bg-surface p-4 ring-1 ring-border sm:p-6">
          <BulletPointsInput
            bullets={bullets}
            onChange={handleBulletsChange}
            placeholder="e.g., AWS Certified Cloud Practitioner (Amazon Web Services, 2026)"
            maxBullets={20}
            label="Your certifications, one per line"
          />
        </div>
      )}

      <Tip title="Certification tips">
        <ul className="list-disc space-y-1 pl-5">
          <li>Write the name, who issued it and the year.</li>
          <li>Add the credential ID or a link if the certificate has one.</li>
          <li>Leave out expired ones and those that have nothing to do with the job.</li>
          <li>The coach bars under each line are made for work bullets. Ignore them here.</li>
        </ul>
      </Tip>
    </div>
  )
}

export default CertificationsSection
