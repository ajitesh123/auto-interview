import type { PickerRole } from '@/components/resources/NextStepPicker'
import { CASE_GAMES } from '@/data/caseGames'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { KIT_PATHS, ROLE_KITS } from '@/data/roleKits'
import { ROLE_SALARIES } from '@/data/roleSalary'

/* Role-specific links for the picker, built from the pages that exist for each role. */
export const PICKER_ROLES: PickerRole[] = ROLE_HUB_LIST.map((h) => ({
  slug: h.slug,
  name: h.roleName,
  guide: `/${h.slug}`,
  questions: {
    href: `/${h.slug}#questions`,
    count: h.questionGroups.reduce((n, g) => n + g.questions.length, 0),
  },
  resume: ROLE_KITS[h.slug] ? KIT_PATHS.resume(h.slug) : undefined,
  salary: ROLE_SALARIES[h.slug] ? `/${h.slug}/salary` : undefined,
  cases: CASE_GAMES[h.slug]
    ? { href: `/${h.slug}#play-a-case`, count: CASE_GAMES[h.slug].length }
    : undefined,
})).sort((a, b) => a.name.localeCompare(b.name))
