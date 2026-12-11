import { ROLE_KITS } from '../../data/roleKits'
import { ROLE_HUBS } from '../../data/roleHubs'
import { CV_DEEP } from '../../data/cvDeep'
import { CV_ROLES } from '../../data/cvRolesData'
import { writeFileSync } from 'fs'
const out: Record<string, unknown> = {}
for (const [slug, k] of Object.entries(ROLE_KITS))
  out[slug] = { roleName: ROLE_HUBS[slug].roleName, sample: k.resume.sample }
// Deep CV pages (/cv-templates/<slug>) get the same one-page Indian table template
for (const [slug, d] of Object.entries(CV_DEEP))
  out[slug] = { roleName: CV_ROLES[slug].roleName.replace(/\s*\(.*\)$/, ''), sample: d.sample }
writeFileSync(
  process.argv[2] ?? 'scripts/resume-templates/samples.json',
  JSON.stringify(out, null, 1)
)
