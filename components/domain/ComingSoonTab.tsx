'use client'

import React, { useState } from 'react'

interface ComingSoonTabProps {
  featureName: string
  description: string
}

const ComingSoonTab: React.FC<ComingSoonTabProps> = ({ featureName, description }) => {
  const [showNotify, setShowNotify] = useState(false)

  return (
    <div className="flex flex-col items-center justify-center rounded-3xl bg-surface px-5 py-12 text-center shadow-lift ring-1 ring-border sm:px-8 sm:py-16">
      {/* Lock Icon */}
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-sun-soft">
        <svg
          className="h-10 w-10 text-fg-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      </div>

      {/* Badge */}
      <span className="mb-4 inline-block rounded-full bg-sun-soft px-4 py-1.5 text-small font-semibold text-sun-ink">
        Coming Soon
      </span>

      {/* Feature Name */}
      <h3 className="mb-3 text-h2 font-bold tracking-[-0.02em] text-fg">{featureName}</h3>

      {/* Description */}
      <p className="mb-8 max-w-md text-body text-fg-2">{description}</p>

      {/* Notify Button */}
      {!showNotify ? (
        <button
          type="button"
          onClick={() => setShowNotify(true)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-fg px-6 text-small font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          Notify Me When Available
        </button>
      ) : (
        <div className="animate-fade-rise flex flex-col items-center gap-3" role="status">
          <div className="flex items-center gap-2 text-small font-semibold text-fg">
            <svg
              className="h-5 w-5 flex-shrink-0 text-leaf"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            We&apos;ll notify you when {featureName} launches!
          </div>
          <p className="text-caption text-fg-3">Stay tuned for updates</p>
        </div>
      )}
    </div>
  )
}

export default ComingSoonTab
