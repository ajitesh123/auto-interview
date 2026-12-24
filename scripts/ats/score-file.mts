// Score real files with the same code the page runs. Usage: npx tsx scripts/ats/score-file.mts <file.pdf> ...
import fs from 'node:fs'
import path from 'node:path'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'
import { extractPdf } from '../../data/atsFileCheck/extract'
import { runChecks } from '../../data/atsFileCheck/checks'
import { contentChecks, lineFeedback, scoreOf } from '../../data/atsFileCheck/score'
import { matchRole } from '../../data/atsFileCheck/match'
import { ROLES } from '../../data/atsFileCheck/roles'

for (const f of process.argv.slice(2)) {
  const data = new Uint8Array(fs.readFileSync(f))
  const ex = await extractPdf(data, path.basename(f), pdfjs as never)
  const checks = runChecks(ex)
  const content = contentChecks(ex)
  const s = scoreOf(checks, content)
  const fb = lineFeedback(ex)
  console.log('\n==', path.basename(f), '==')
  console.log('total', s.total, s.band, '| pillars', JSON.stringify(s.pillars))
  console.log('file:', checks.map((c) => `${c.id}:${c.status}`).join(' '))
  console.log(
    'content:',
    content.map((c) => `${c.id}:${c.status}(${(c.credit ?? 0).toFixed(2)})`).join(' ')
  )
  console.log(
    'fixes:',
    s.fixes
      .slice(0, 5)
      .map((x: any) => `${x.id ?? x.title}+${x.gain ?? x.points}`)
      .join(', ')
  )
  console.log(
    'roles:',
    ROLES.map((r) => {
      const m = matchRole(r.id, ex.streamText)!
      return `${r.id}=${scoreOf(checks, content, m).total}(${m.matched.length}/${m.keywords}${m.titleFound ? ',title' : ''})`
    }).join(' ')
  )
  console.log(
    'lines:',
    ex.lines.length,
    'strong',
    fb.strong.length,
    'rewrite',
    fb.rewrite.map((r) => r.tags.join('/') + ': ' + r.text.slice(0, 60))
  )
}
