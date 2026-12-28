/**
 * Who runs the site, for structured data (Dec 28 2026).
 * Auto Interview AI is the free interview-prep site; Tough Tongue AI is the company that makes it.
 * They are two separate Organization nodes linked by parentOrganization / subOrganization, so search
 * engines and AI assistants do not read them as one entity. Use these ids and nodes everywhere
 * (site-wide graph in app/layout.tsx, blog post Article publisher, About page).
 * Only list sameAs profile URLs that already exist in the repo; never invent social URLs.
 */
export const SITE_URL = 'https://www.autointerviewai.com'
export const TTAI_URL = 'https://www.toughtongueai.com'

export const WEBSITE_ID = `${SITE_URL}/#website`
export const ORG_ID = `${SITE_URL}/#organization`
export const PARENT_ORG_ID = `${TTAI_URL}/#organization`
export const FOUNDER_ID = `${SITE_URL}/#founder`

export const SITE_NAME = 'Auto Interview AI'
export const PARENT_NAME = 'Tough Tongue AI'
/** The public contact address shown on /contact-policy and every policy page. */
export const CONTACT_EMAIL = 'contact@autointerviewai.com'

/** Short reference to the parent company, for nesting inside other nodes. */
export const parentOrgRef = {
  '@type': 'Organization',
  '@id': PARENT_ORG_ID,
  name: PARENT_NAME,
  url: TTAI_URL,
}

/** Publisher block for articles and pages: the site, with its parent company named. */
export const publisherRef = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/static/images/logo.png`,
  },
  parentOrganization: parentOrgRef,
}
