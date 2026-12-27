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
        {/* JSON-LD Structured Data: WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': 'https://www.autointerviewai.com/#website',
              name: 'Auto Interview AI',
              alternateName: ['Autointerviewai', 'autointerviewai.com'],
              url: 'https://www.autointerviewai.com/',
              publisher: {
                '@id': 'https://www.autointerviewai.com/#organization',
              },
              description: `Free interview prep: reported interview questions for ${ROLE_HUB_LIST.length} roles, salary data, one-page CV templates, Learn AI lessons, free job-search tools and a free AI mock interview by Tough Tongue AI. Plus guides on voice AI and AI sales training.`,
            }),
          }}
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://www.autointerviewai.com/#organization',
              name: 'Auto Interview AI',
              alternateName: ['Tough Tongue AI', 'Autointerviewai', 'Auto Interview AI Platform'],
              url: 'https://www.autointerviewai.com/',
              logo: {
                '@type': 'ImageObject',
                '@id': 'https://www.autointerviewai.com/#logo',
                url: 'https://www.autointerviewai.com/static/images/logo.png',
                caption: 'Auto Interview AI Logo',
              },
              founder: {
                '@type': 'Person',
                '@id': 'https://www.autointerviewai.com/#founder',
                name: 'Ajitesh Abhishek',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Support',
                email: 'ajiteshleo@gmail.com',
                availableLanguage: ['English', 'Hindi'],
              },
              description:
                'Auto Interview AI is the free interview-prep, learning and blog site of Tough Tongue AI, which makes AI voice agents for calls and meetings and AI sales roleplay for training teams.',
              areaServed: [
                { '@type': 'Country', name: 'United States' },
                { '@type': 'Country', name: 'India' },
                { '@type': 'Country', name: 'United Kingdom' },
                { '@type': 'Country', name: 'United Arab Emirates' },
              ],
              knowsAbout: [
                'Voice AI Calling',
                'AI Sales Training',
                'SDR Onboarding',
                'Cold Calling Practice',
                'Objection Handling Simulation',
                'MEDDPICC Sales Methodology',
                'Applicant Tracking Systems',
                'Interview Preparation',
              ],
            }),
          }}
        />

        {/* SoftwareApplication Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              '@id': 'https://www.autointerviewai.com/#software',
              name: 'Auto Interview AI & Tough Tongue AI',
              alternateName: ['Tough Tongue AI', 'Autointerviewai', 'AI Sales Roleplay Platform'],
              operatingSystem: 'Web',
              applicationCategory: 'BusinessApplication',
              applicationSubCategory: 'SalesTrainingSoftware, CommunicationSoftware',
              url: 'https://www.autointerviewai.com/',
              image: 'https://www.autointerviewai.com/static/images/og-interview-ready.png',
              description:
                'Voice AI roleplay for practising interviews and sales calls (Tough Tongue AI), plus free in-browser career tools: resume keyword and ATS checks, answer builders, salary and notice-period calculators.',
              author: {
                '@id': 'https://www.autointerviewai.com/#organization',
              },
              featureList: [
                'Voice mock interviews and sales call roleplay (Tough Tongue AI)',
                `Reported interview questions with model answers for ${ROLE_HUB_LIST.length} roles`,
                'One-page CV and resume Word templates',
                'Free resume keyword checker and ATS resume checker',
                'Free answer builders: tell me about yourself, why should we hire you, STAR',
                'Free salary, notice period and gratuity calculators',
              ],
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                description: 'Free to start; the career tools on this site are free.',
                seller: {
                  '@id': 'https://www.autointerviewai.com/#organization',
                },
              },
            }),
          }}
        />

        {/* Person Schema for E-E-A-T (Founder Credentials) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              '@id': 'https://www.autointerviewai.com/#founder',
              name: 'Ajitesh Abhishek',
              jobTitle: 'Founder',
              worksFor: {
                '@id': 'https://www.autointerviewai.com/#organization',
              },
              description:
                'Founder of Auto Interview AI & Tough Tongue AI. Former Product Manager at Google Cloud; studied engineering at IIT Delhi and an MBA at the Kellogg School of Management.',
              url: 'https://www.autointerviewai.com/about',
              image: 'https://www.autointerviewai.com/static/images/avatar.png',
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
