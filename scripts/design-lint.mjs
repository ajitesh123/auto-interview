#!/usr/bin/env node
// Signal Paper design lint (report-only; see the signal-paper-ui skill, section 6).
// Usage: node scripts/design-lint.mjs [--top 30] [--json] [path ...]
// Flags per file: raw hex colours, Tailwind palette classes, arbitrary colour classes,
// gradients, backdrop-blur outside the nav, font-extrabold/black, and the legacy green
// `accent` utility (tailwind `accent` is #297a3a; use `signal-*`).
// Exits 0: legacy pages still use hex. Start with the files at the top of the list.
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const json = args.includes('--json')
const topIdx = args.indexOf('--top')
const top = topIdx >= 0 ? Number(args[topIdx + 1]) : 30
const roots = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--top')
const ROOTS = roots.length ? roots : ['app', 'components', 'layouts']

// Places where hex is the definition, not a use.
const ALLOW = [
  /^components\/viz\//, // validated chart palette lives here
  /^app\/design\//, // noindex style guide
  /\/opengraph-image\.tsx$/,
  /\/icon\.tsx$/,
  /^app\/api\//,
]
const NAV = /components\/domain\/GlassNav\.tsx$/

const RULES = {
  hex: /(?<![\w&])#[0-9a-fA-F]{6}\b|(?<![\w&])#[0-9a-fA-F]{3}\b(?![0-9a-fA-F-])/g,
  palette:
    /\b(?:bg|text|border|from|via|to|ring|fill|stroke|outline|divide|decoration|shadow)-(?:slate|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|gray)-\d{2,3}\b/g,
  arbitraryColour:
    /\b(?:bg|text|border|ring|fill|stroke|from|via|to|shadow)-\[(?:#|rgb|hsl)[^\]]*\]/g,
  gradient: /\bbg-gradient-to-|linear-gradient\(|radial-gradient\(/g,
  blur: /\bbackdrop-blur/g,
  heavyWeight: /\bfont-(?:extrabold|black)\b/g,
  legacyAccent: /\b(?:bg|text|border|ring)-accent(?:-\d{2,3})?\b(?!-)/g,
}

function walk(dir, out) {
  if (!fs.existsSync(dir)) return out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name.startsWith('.')) continue
      walk(p, out)
    } else if (/\.(tsx|ts|jsx|css)$/.test(e.name)) out.push(p)
  }
  return out
}

const rows = []
for (const root of ROOTS) {
  const files = fs.statSync(root).isFile() ? [root] : walk(root, [])
  for (const f of files) {
    const rel = f.split(path.sep).join('/')
    if (ALLOW.some((r) => r.test(rel))) continue
    const src = fs.readFileSync(f, 'utf8')
    const counts = {}
    let total = 0
    for (const [k, re] of Object.entries(RULES)) {
      if (k === 'blur' && NAV.test(rel)) continue
      const n = (src.match(re) || []).length
      if (n) {
        counts[k] = n
        total += n
      }
    }
    if (total) rows.push({ file: rel, total, ...counts })
  }
}
rows.sort((a, b) => b.total - a.total)

if (json) {
  console.log(JSON.stringify(rows, null, 2))
} else {
  const sum = rows.reduce((s, r) => s + r.total, 0)
  console.log(`design-lint: ${rows.length} files, ${sum} findings (report-only)\n`)
  for (const r of rows.slice(0, top)) {
    const parts = Object.keys(RULES)
      .filter((k) => r[k])
      .map((k) => `${k} ${r[k]}`)
      .join(', ')
    console.log(`${String(r.total).padStart(4)}  ${r.file}  (${parts})`)
  }
  if (rows.length > top) console.log(`\n… ${rows.length - top} more files (--top N to see more)`)
}
