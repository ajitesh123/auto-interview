'use client'

import { useState } from 'react'
import { Field, SectionHeader, Tip, inputCls } from './ui'

interface ContactData {
  name: string
  email: string
  phone: string
  linkedin: string
  portfolio: string
  location: string
}

interface ContactSectionProps {
  data?: ContactData
  onChange: (data: ContactData) => void
}

const ContactSection = ({ data, onChange }: ContactSectionProps) => {
  const [contactData, setContactData] = useState<ContactData>({
    name: data?.name || '',
    email: data?.email || '',
    phone: data?.phone || '',
    linkedin: data?.linkedin || '',
    portfolio: data?.portfolio || '',
    location: data?.location || '',
  })

  const handleInputChange = (field: keyof ContactData, value: string) => {
    const updatedData = { ...contactData, [field]: value }
    setContactData(updatedData)
    onChange(updatedData)
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Contact details"
        hint="This goes at the top of your resume, so a recruiter can call or email you."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required className="sm:col-span-2">
          <input
            type="text"
            id="name"
            autoComplete="name"
            value={contactData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={inputCls}
            placeholder="e.g., Asha Verma"
          />
        </Field>

        <Field id="email" label="Email address" required hint="Use one you check every day.">
          <input
            type="email"
            id="email"
            autoComplete="email"
            inputMode="email"
            value={contactData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={inputCls}
            placeholder="asha.verma@example.com"
          />
        </Field>

        <Field id="phone" label="Phone number" required hint="Start with the country code, +91.">
          <input
            type="tel"
            id="phone"
            autoComplete="tel"
            inputMode="tel"
            value={contactData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className={inputCls}
            placeholder="+91 98765 43210"
          />
        </Field>

        <Field
          id="location"
          label="City"
          required
          hint="City and country are enough. No full address."
        >
          <input
            type="text"
            id="location"
            autoComplete="address-level2"
            value={contactData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            className={inputCls}
            placeholder="Bengaluru, India"
          />
        </Field>

        <Field id="linkedin" label="LinkedIn link" optional>
          <input
            type="url"
            id="linkedin"
            inputMode="url"
            value={contactData.linkedin}
            onChange={(e) => handleInputChange('linkedin', e.target.value)}
            className={inputCls}
            placeholder="linkedin.com/in/username"
          />
        </Field>

        <Field id="portfolio" label="Portfolio or GitHub link" optional className="sm:col-span-2">
          <input
            type="url"
            id="portfolio"
            inputMode="url"
            value={contactData.portfolio}
            onChange={(e) => handleInputChange('portfolio', e.target.value)}
            className={inputCls}
            placeholder="https://github.com/username"
          />
        </Field>
      </div>

      <Tip title="Before you move on">
        <ul className="list-disc space-y-1 pl-5">
          <li>Use an email that looks professional, such as firstname.lastname@...</li>
          <li>Check the phone number twice. One wrong digit and the call never reaches you.</li>
          <li>Keep the LinkedIn link short and clean, without tracking text after it.</li>
        </ul>
      </Tip>
    </div>
  )
}

export default ContactSection
