import { CV_DEEP } from '@/data/cvDeep'
import { CV_ROLES } from '@/data/cvRolesData'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { KIT_PATHS, ROLE_KITS } from '@/data/roleKits'

/**
 * Every Word resume file we host, for /cv-templates (the download cards and the ItemList schema), so the
 * count, the cards and the schema cannot disagree. Files live in public/downloads/resume-templates.
 */
export interface CvWordFile {
  slug: string
  name: string
  docx: string
  /** The page with this role's filled sample, bullets and keywords */
  guide: string
  /** Key in the page's PrefillProvider */
  prefillKey: string
  /** Letter of recommendation page, where the role has one */
  lor?: string
}

/** Students first, then the job titles most people look for; the rest keep their own order. */
const FIRST = [
  'internship-resume',
  'data-analyst',
  'business-analyst',
  'financial-analyst',
  'frontend-developer',
  'product-manager',
]

const files: CvWordFile[] = [
  ...ROLE_HUB_LIST.filter((h) => ROLE_KITS[h.slug]).map((h) => ({
    slug: h.slug,
    name: h.roleName,
    docx: `/downloads/resume-templates/${h.slug}-resume-template.docx`,
    guide: KIT_PATHS.resume(h.slug),
    prefillKey: `kit:${h.slug}`,
    lor: KIT_PATHS.lor(h.slug),
  })),
  ...Object.entries(CV_DEEP)
    .filter(([slug]) => CV_ROLES[slug])
    .map(([slug, deep]) => ({
      slug,
      name:
        slug === 'internship-resume'
          ? 'Internship and student'
          : CV_ROLES[slug].roleName.replace(/\s*\(.*\)$/, ''),
      docx: deep.docx,
      guide: `/cv-templates/${slug}`,
      prefillKey: `cv:${slug}`,
    })),
]

const rank = (slug: string) => {
  const i = FIRST.indexOf(slug)
  return i < 0 ? FIRST.length : i
}

export const CV_WORD_FILES = files.sort((a, b) => rank(a.slug) - rank(b.slug))
