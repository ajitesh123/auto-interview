import React from 'react'
import type { FAQ } from '@/data/domains'

interface FAQSectionProps {
  faqs: FAQ[]
  /** If true, renders schema.org FAQPage JSON-LD (use once per page) */
  withSchema?: boolean
}

// Answers sit in <details>, so every word is in the server HTML and it works without JavaScript.
const FAQSection: React.FC<FAQSectionProps> = ({ faqs, withSchema = true }) => {
  if (faqs.length === 0) return null

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <section className="py-12 sm:py-16">
      {withSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      )}

      <h2 className="mb-6 text-h2 font-bold tracking-[-0.02em] text-fg">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl space-y-3">
        {faqs.map((faq, index) => (
          <details key={index} className="group rounded-3xl bg-surface p-5 ring-1 ring-border">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-xl text-body font-semibold text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <svg
                className="h-5 w-5 flex-shrink-0 text-fg-3 transition-transform duration-200 group-open:rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </summary>
            <p className="mt-2 text-body text-fg-2">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default FAQSection
