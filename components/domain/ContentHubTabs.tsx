'use client'

import React, { useState } from 'react'
import type { SubDomain } from '@/data/domains'
import ResourceCard from './ResourceCard'
import ComingSoonTab from './ComingSoonTab'

interface ContentHubTabsProps {
  subDomain: SubDomain
  domainSlug: string
}

type TabId = 'resources' | 'mock-interview' | 'resume-building'

const ContentHubTabs: React.FC<ContentHubTabsProps> = ({ subDomain, domainSlug }) => {
  const [activeTab, setActiveTab] = useState<TabId>('resources')

  const tabs: { id: TabId; label: string; isComingSoon: boolean }[] = [
    { id: 'resources', label: 'Resources', isComingSoon: false },
    { id: 'mock-interview', label: 'Mock Interview', isComingSoon: true },
    { id: 'resume-building', label: 'Resume Building with AI', isComingSoon: true },
  ]

  return (
    <div>
      <div
        role="tablist"
        aria-label={`${subDomain.name} sections`}
        className="mb-6 flex flex-wrap gap-2"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`hub-tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls="hub-tabpanel"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-small font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
              activeTab === tab.id
                ? 'bg-fg text-white'
                : 'bg-surface text-fg ring-1 ring-border-strong hover:bg-sun-soft'
            }`}
          >
            {tab.label}
            {tab.isComingSoon && (
              <span
                className={`rounded-full px-2 py-0.5 text-kicker font-semibold uppercase tracking-[0.08em] ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-sun-soft text-sun-ink'
                }`}
              >
                Soon
              </span>
            )}
          </button>
        ))}
      </div>

      <div
        className="animate-fade-rise"
        key={activeTab}
        role="tabpanel"
        id="hub-tabpanel"
        aria-labelledby={`hub-tab-${activeTab}`}
      >
        {activeTab === 'resources' && (
          <div>
            {subDomain.resources.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subDomain.resources.map((resource) => (
                  <ResourceCard
                    key={resource.slug}
                    resource={resource}
                    domainSlug={domainSlug}
                    subDomainSlug={subDomain.slug}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-surface px-5 py-12 text-center ring-1 ring-border">
                <p className="text-body-lg text-fg-2">
                  Resources for {subDomain.name} are being prepared. Check back soon!
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'mock-interview' && (
          <ComingSoonTab
            featureName="Mock Interview"
            description={`AI-powered mock interviews for ${subDomain.name}. Practice with realistic scenarios and get instant feedback.`}
          />
        )}

        {activeTab === 'resume-building' && (
          <ComingSoonTab
            featureName="Resume Building with AI"
            description={`Create a tailored resume for ${subDomain.name} roles with AI-optimized keywords and formatting.`}
          />
        )}
      </div>
    </div>
  )
}

export default ContentHubTabs
