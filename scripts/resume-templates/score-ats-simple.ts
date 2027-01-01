// Scores the table-free Word templates with the site's own checker. Run: npx tsx scripts/resume-templates/score-ats-simple.ts
import fs from 'fs'
import JSZip from 'jszip'
import { extractDocx, type ZipLib } from '../../data/atsFileCheck/extract'
import { runChecks } from '../../data/atsFileCheck/checks'
import { contentChecks, scoreOf } from '../../data/atsFileCheck/score'

const DIR = 'public/downloads/resume-templates/'
async function main() {
  for (const f of [
    'ats-friendly-resume-template.docx',
    'ats-friendly-resume-format-fresher.docx',
  ]) {
    const ex = await extractDocx(
      new Uint8Array(fs.readFileSync(DIR + f)),
      f,
      JSZip as unknown as ZipLib
    )
    const file = runChecks(ex)
    const content = contentChecks(ex)
    const s = scoreOf(file, content)
    console.log(f, JSON.stringify(s).slice(0, 300))
    for (const c of [...file, ...content])
      if (c.status === 'warn' || c.status === 'fail')
        console.log('  ', c.status, JSON.stringify(c).slice(0, 220))
  }
}
main()
