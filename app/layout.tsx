// Import required styles
import 'css/tailwind.css'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'

// Import necessary dependencies and components
import { Outfit, JetBrains_Mono } from 'next/font/google'
import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import { SearchProvider, SearchConfig } from 'pliny/search'
import SectionContainer from '@/components/SectionContainer'
import MitraBuddy from '@/components/mitra/MitraBuddy'
import SiteMotion from '@/components/SiteMotion'
import siteMetadata from '@/data/siteMetadata'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import {
  SITE_URL,
  TTAI_URL,
  WEBSITE_ID,
  ORG_ID,
  PARENT_ORG_ID,
  FOUNDER_ID,
  SITE_NAME,
  PARENT_NAME,
  CONTACT_EMAIL,
} from '@/lib/siteEntities'
import { ThemeProviders } from './theme-providers'
import { Metadata } from 'next'
import { Analytics as VercelAnalytics } from '@vercel/analytics/react'

// Initialize fonts — Geist Sans substitute (Inter) + Geist Mono substitute (JetBrains Mono)
// Lesson Cards theme (Dec 2026): Outfit for everything, rounded and friendly
const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
})

/**
 * Metadata configuration for the application
 * This defines various SEO-related properties and meta tags
 */
export const metadata: Metadata = {
  // Set the base URL for all relative URLs in the metadata
  metadataBase: new URL(siteMetadata.siteUrl),

  // Configure title template and default title
  title: {
    default: siteMetadata.title,
    template: '%s',
  },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,

  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/static/images/logo.svg', type: 'image/svg+xml' },
      { url: '/static/favicons/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/static/favicons/android-chrome-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/static/favicons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/static/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/static/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/static/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/static/favicons/site.webmanifest',
  // Open Graph metadata for social media sharing
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },

  // Alternative formats and canonical URL
  alternates: {
    canonical: siteMetadata.siteUrl,
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },

  // Search engine crawler configurations
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Twitter card metadata
  twitter: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

/**
 * Root Layout Component
 * This is the main layout component that wraps all pages in the application
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to be rendered within the layout
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Get the base path from environment variables or default to empty string
  const basePath = process.env.BASE_PATH || ''

  return (
    <html
      lang={siteMetadata.language}
      className={`${outfit.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning // Suppress hydration warnings for client/server mismatch
    >
      {/* Favicon and PWA configurations */}
      <link rel="icon" type="image/svg+xml" href={`${basePath}/static/images/logo.svg`} />
      <link
        rel="icon"
        type="image/png"
        sizes="48x48"
        href={`${basePath}/static/favicons/favicon-48x48.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="96x96"
        href={`${basePath}/static/favicons/android-chrome-96x96.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="192x192"
        href={`${basePath}/static/favicons/android-chrome-192x192.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${basePath}/static/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${basePath}/static/favicons/favicon-16x16.png`}
      />
      <link rel="shortcut icon" href={`${basePath}/favicon.ico`} />
      <link rel="apple-touch-icon" sizes="180x180" href={`${basePath}/apple-touch-icon.png`} />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />

      {/* Theme and display configurations */}
      <meta name="msapplication-TileColor" content="#F7F5F0" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#F7F5F0" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#F7F5F0" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />

      {/* Google Search Console Verification */}
      <meta name="google-site-verification" content="eTOb6OL-8x8-f47xo-azolhMsoPH_N0QoOgNPX-lCoM" />
      <meta
        name="business-profile-verification"
        content="UJXRmCd3lVrRqQpEG3eMTQxglUJKvRGCADbdIXFHrGA"
      />

      {/* Bing Webmaster Tools Verification */}
      <meta name="msvalidate.01" content="DCE0AC8E258C8B66E1E4F10414746DCF" />

      {/* Main body content */}
      <body className="bg-bg pl-[calc(100vw-100%)] text-fg antialiased">
        {/* Site-wide JSON-LD (Dec 28 2026): one linked graph. Auto Interview AI (the site, its
            organization and its free tools) and Tough Tongue AI (the company that makes it) are separate
            nodes joined by parentOrganization, so engines do not merge the two brands. Ids: lib/siteEntities.ts */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': WEBSITE_ID,
                  name: SITE_NAME,
                  alternateName: ['Autointerviewai', 'autointerviewai.com'],
                  url: `${SITE_URL}/`,
                  inLanguage: 'en',
                  publisher: { '@id': ORG_ID },
                  description: `Free interview prep: reported interview questions for ${ROLE_HUB_LIST.length} roles, salary data, one-page CV templates, Learn AI lessons, free job-search tools and a free AI mock interview by Tough Tongue AI. Plus guides on voice AI and AI sales training.`,
                },
                {
                  '@type': 'Organization',
                  '@id': ORG_ID,
                  name: SITE_NAME,
                  alternateName: ['Autointerviewai'],
                  url: `${SITE_URL}/`,
                  logo: {
                    '@type': 'ImageObject',
                    '@id': `${SITE_URL}/#logo`,
                    url: `${SITE_URL}/static/images/logo.png`,
                    caption: 'Auto Interview AI logo',
                  },
                  description:
                    'Auto Interview AI is the free interview-prep, learning and blog site of Tough Tongue AI, which makes AI voice agents for calls and meetings and AI sales roleplay for training teams.',
                  parentOrganization: { '@id': PARENT_ORG_ID },
                  founder: { '@id': FOUNDER_ID },
                  publishingPrinciples: `${SITE_URL}/about`,
                  contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'customer support',
                    email: CONTACT_EMAIL,
                    url: `${SITE_URL}/contact-policy`,
                    availableLanguage: ['English', 'Hindi'],
                  },
                  areaServed: [
                    { '@type': 'Country', name: 'United States' },
                    { '@type': 'Country', name: 'India' },
                    { '@type': 'Country', name: 'United Kingdom' },
                    { '@type': 'Country', name: 'United Arab Emirates' },
                  ],
                  knowsAbout: [
                    'Interview Preparation',
                    'Applicant Tracking Systems',
                    'Resume Writing',
                    'Salary Negotiation',
                    'Voice AI Calling',
                    'AI Sales Training',
                  ],
                },
                {
                  '@type': 'Organization',
                  '@id': PARENT_ORG_ID,
                  name: PARENT_NAME,
                  url: TTAI_URL,
                  description:
                    'Tough Tongue AI makes AI voice agents for calls and meetings and AI voice roleplays for interview and sales practice. It runs the voice mock interviews on Auto Interview AI.',
                  subOrganization: { '@id': ORG_ID },
                  founder: { '@id': FOUNDER_ID },
                },
                {
                  '@type': 'SoftwareApplication',
                  '@id': `${SITE_URL}/#software`,
                  name: SITE_NAME,
                  alternateName: ['Autointerviewai'],
                  operatingSystem: 'Web',
                  applicationCategory: 'EducationalApplication',
                  url: `${SITE_URL}/`,
                  image: `${SITE_URL}/static/images/og-interview-ready.png`,
                  description:
                    'Free career tools: resume builder, resume keyword and ATS checks, cover letter builder, answer builders, salary and notice-period calculators, plus free voice mock interviews run by Tough Tongue AI.',
                  author: { '@id': ORG_ID },
                  publisher: { '@id': ORG_ID },
                  featureList: [
                    `Reported interview questions with model answers for ${ROLE_HUB_LIST.length} roles`,
                    'Free resume builder and one-page CV and resume Word templates',
                    'Free resume keyword checker and ATS resume checker',
                    'Free answer builders: tell me about yourself, why should we hire you, STAR',
                    'Free salary, notice period and gratuity calculators',
                    'Free voice mock interviews (run by Tough Tongue AI)',
                  ],
                  offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'USD',
                    description: 'The career tools on this site are free.',
                    seller: { '@id': ORG_ID },
                  },
                },
                {
                  '@type': 'Person',
                  '@id': FOUNDER_ID,
                  name: 'Ajitesh Abhishek',
                  jobTitle: 'Founder',
                  worksFor: [{ '@id': ORG_ID }, { '@id': PARENT_ORG_ID }],
                  description:
                    'Founder of Auto Interview AI & Tough Tongue AI. Former Product Manager at Google Cloud; studied engineering at IIT Delhi and an MBA at the Kellogg School of Management.',
                  url: `${SITE_URL}/about`,
                  image: `${SITE_URL}/static/images/avatar.png`,
                  sameAs: [
                    'https://www.linkedin.com/in/ajiteshnandan/',
                    'https://github.com/ajitesh123',
                    'https://x.com/ajiteshleo',
                    'https://www.youtube.com/@ajiteshleo',
                  ],
                  alumniOf: [
                    {
                      '@type': 'CollegeOrUniversity',
                      name: 'Indian Institute of Technology Delhi (IIT Delhi)',
                    },
                    {
                      '@type': 'CollegeOrUniversity',
                      name: 'Kellogg School of Management, Northwestern University',
                    },
                  ],
                  knowsAbout: [
                    'Artificial Intelligence',
                    'Voice AI Calling',
                    'Speech-to-Speech Latency',
                    'B2B Sales Training',
                    'Sales Roleplay Simulation',
                    'SDR Onboarding Readiness',
                    'MEDDPICC Sales Methodology',
                    'Cold Calling Objection Handling',
                    'Applicant Tracking Systems',
                    'Natural Language Processing',
                    'Machine Learning',
                    'India TRAI & DPDP Compliance',
                    'USA TCPA Compliance',
                  ],
                },
              ],
            }),
          }}
        />

        {/* Clear body scroll locks on page load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                // Clear any body scroll locks that might be preventing clicks
                document.body.style.overflow = '';
                document.body.style.paddingRight = '';
                document.documentElement.style.overflow = '';
                document.documentElement.style.paddingRight = '';
              }
            `,
          }}
        />
        {/* Theme provider wrapper — forced light mode */}
        <ThemeProviders>
          {/* Analytics component for tracking - disabled in development */}
          {process.env.NODE_ENV === 'production' && (
            <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
          )}
          {/* Main content container */}
          <SectionContainer>
            {/* Search provider wrapper for search functionality - simplified in development */}
            {process.env.NODE_ENV === 'production' ? (
              <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
                <div className="mb-auto">{children}</div>
              </SearchProvider>
            ) : (
              <div className="mb-auto">{children}</div>
            )}
          </SectionContainer>
          <MitraBuddy />
          <SiteMotion />
          {process.env.NODE_ENV === 'production' && <VercelAnalytics />}
        </ThemeProviders>
      </body>
    </html>
  )
}
