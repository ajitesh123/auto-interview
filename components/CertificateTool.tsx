'use client'

import { useState } from 'react'
import CertificateGenerator from '@/components/CertificateGenerator'

const STEPS = [
  'Enter your name in the input field above',
  'Preview your certificate in real time',
  'Click "Download PDF" or "Download PNG" to save your certificate',
  'Share your achievement on social media! 🎉',
]

export default function CertificateTool() {
  const [userName, setUserName] = useState('')

  return (
    <div className="py-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-4xl font-bold text-fg md:text-5xl">Certificate Generator</h1>
          <p className="mx-auto max-w-2xl text-lg text-fg-2">
            Create your personalized Certificate of Recognition from Tough Tongue AI. Simply enter
            your name and download your certificate instantly!
          </p>
        </div>

        {/* Certificate Generator Component */}
        <CertificateGenerator userName={userName} onUserNameChange={setUserName} />

        {/* Instructions */}
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-8">
          <h2 className="mb-4 text-2xl font-bold text-fg">How to Use</h2>
          <ol className="space-y-3 text-fg-2">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-start">
                <span className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-signal-tint text-sm font-bold text-signal-ink">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
