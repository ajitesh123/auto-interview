// Finds prices that markdown reads as maths ("$5 to $10" becomes a formula) and escapes the dollar signs.
// Usage: node scripts/fix-price-math.mjs          (report only, exit 1 if any)
//        node scripts/fix-price-math.mjs --write  (fix the files)
import fs from 'fs'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkMdx from 'remark-mdx'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { visit } from 'unist-util-visit'

const write = process.argv.includes('--write')
const dir = 'data/blog/'
const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm).use(remarkMath)
// Real formulas use a backslash command, =, ^, _ or braces; "$16$" and "$|S(t, f)|$" are formulas too.
const isPrice = (raw) => {
  const v = raw.replace(/\\(\$|$)/g, '') // an escaped dollar sign still closes a formula
  if (/^(\d+|\|[A-Z]\(t, f\)\|)$/.test(v.trim())) return false
  return !/[\\=^_{}]/.test(v) && (/^\s*[\d.]/.test(v) || /\|/.test(v) || /\*\*/.test(v))
}
let files = 0
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
  const src = fs.readFileSync(dir + f, 'utf8')
  const fm = (src.match(/^---\n[\s\S]*?\n---\n/) || [''])[0]
  let body = src.slice(fm.length)
  let n = 0
  for (let round = 0; round < 40; round++) {
    let tree
    try {
      tree = parser.parse(body)
    } catch (e) {
      console.log('parse error', f, e.message)
      break
    }
    const at = []
    visit(tree, 'inlineMath', (node) => {
      if (isPrice(node.value)) at.push(node.position.start.offset)
    })
    if (!at.length) break
    // escape one opening sign per paragraph round: the next pair can change once it is gone
    for (const o of at.sort((a, b) => b - a)) body = body.slice(0, o) + '\\' + body.slice(o)
    n += at.length
  }
  if (n) {
    files++
    console.log(`${f}: ${n}`)
    if (write) fs.writeFileSync(dir + f, fm + body)
  }
}
console.log(
  files
    ? `${files} posts with prices read as maths${write ? ' (fixed)' : ''}`
    : 'no prices read as maths'
)
if (files && !write) process.exit(1)
