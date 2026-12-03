// Server-side helper: the "guess the pay" bands for a role, from employee-reported pay
// (AmbitionBox experience bands with 20+ reports, first reported set). Shared by role hubs and
// salary pages so both show the same question and the same numbers.
import type { RoleSalary } from '@/data/roleSalary'
import type { PayBand } from './GuessPay'
import type { RoleHub } from '@/data/roleHubs/types'

export function payBands(s?: RoleSalary): { role: string; bands: PayBand[] } | null {
  const set = s?.reported?.sets[0]
  if (!s || !set) return null
  const rows = (set.exp ?? []).filter((e) => e[4] >= 20)
  const step = Math.max(1, Math.ceil(rows.length / 5))
  const bands = rows
    .filter((_, k) => k % step === 0 || k === rows.length - 1)
    .slice(0, 6)
    .map((e) => ({ label: e[0], avg: e[1], n: e[4] }))
  return bands.length >= 3 ? { role: set.label ?? s.roleName, bands } : null
}

/**
 * Fallback for hubs without employee-reported bands: the India percentile table (Levels.fyi) the
 * hub already shows. The question becomes "what does the median … earn?".
 */
export function hubPayGuess(hub: RoleHub, s?: RoleSalary) {
  const rep = payBands(s)
  if (rep)
    return {
      role: rep.role,
      bands: rep.bands,
      source: 'AmbitionBox',
      href: `/${s?.slug ?? hub.slug}/salary`,
    }
  const t = hub.pay.tables.find(
    (x) =>
      x.rows.some((r) => /^median$/i.test(r.band)) &&
      x.rows.every((r) => /^₹[\d.]+ LPA$/.test(r.value))
  )
  if (!t) return null
  const bands = t.rows
    .map((r) => ({
      label: r.band.replace(/^Median$/i, 'Median'),
      avg: Number(r.value.replace(/[^\d.]/g, '')),
    }))
    .filter((b) => b.avg > 0)
  if (bands.length < 3) return null
  const src = t.sourceLabel || 'Levels.fyi'
  return {
    role: hub.shortName,
    bands,
    source: src.split(',')[0],
    question: `What does the median ${hub.shortName} in India earn a year?`,
    pickLabel: 'Median',
    bandSuffix: '',
    href: '#pay',
  }
}
