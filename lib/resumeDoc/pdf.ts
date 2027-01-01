import type { Block, Design, Run } from './model'

/**
 * Draw the resume as a real-text PDF (A4) in the browser. Nothing is sent anywhere.
 * The type size is lowered step by step until everything fits on one page; if it still does not at
 * the smallest readable size, the resume runs on to a second page at a comfortable size instead.
 */
export type FontFiles = { regular: string; bold: string } // base64 TTF
type Doc = {
  addFileToVFS: (n: string, d: string) => void
  addFont: (f: string, n: string, s: string) => void
  setFont: (n: string, s: string) => void
  setFontSize: (n: number) => void
  setTextColor: (c: string) => void
  setDrawColor: (c: string) => void
  setLineWidth: (n: number) => void
  line: (a: number, b: number, c: number, d: number) => void
  rect: (x: number, y: number, w: number, h: number, style: 'F') => void
  setFillColor: (c: string) => void
  text: (t: string, x: number, y: number) => void
  link: (x: number, y: number, w: number, h: number, o: { url: string }) => void
  getTextWidth: (t: string) => number
  addPage: () => void
  setProperties: (p: Record<string, string>) => void
  output: (t: 'blob' | 'arraybuffer') => unknown
}
const W = 595.28
const H = 841.89
const MIN = 8.6

type Piece = { t: string; b: boolean; w: number }

export function drawResume(
  make: () => Doc,
  blocks: Block[],
  d: Design,
  fonts: FontFiles,
  title: string
): { doc: Doc; pages: number; size: number } {
  const isHead = (b: Block) => b.k === 'name' || b.k === 'headline' || b.k === 'contact'
  const attempt = (
    size: number,
    draw: boolean,
    paged: boolean,
    headOnly = false
  ): { doc: Doc; pages: number; end: number } => {
    const doc = make()
    doc.addFileToVFS('r.ttf', fonts.regular)
    doc.addFileToVFS('b.ttf', fonts.bold)
    doc.addFont('r.ttf', 'body', 'normal')
    doc.addFont('b.ttf', 'body', 'bold')
    doc.setProperties({ title, creator: 'Auto Interview AI' })
    const mx = size < 9.5 ? 34 : 40
    const top = size < 9.5 ? 32 : 38
    const lh = size * (d.font === 'serif' ? 1.3 : 1.24)
    let y = top
    let pages = 1
    const font = (b: boolean, s: number, c = '#141414') => {
      doc.setFont('body', b ? 'bold' : 'normal')
      doc.setFontSize(s)
      doc.setTextColor(c)
    }
    const need = (h: number) => {
      if (paged && y + h > H - top) {
        pages++
        if (draw) doc.addPage()
        y = top
      }
    }
    const put = (t: string, x: number, yy: number) => draw && doc.text(t, x, yy)
    const widthOf = (t: string, b: boolean, s: number) => {
      doc.setFont('body', b ? 'bold' : 'normal')
      doc.setFontSize(s)
      return doc.getTextWidth(t)
    }
    /** Wrap runs to lines; a single word wider than the line is split so it can never run off. */
    const wrap = (runs: Run[], max: number, s: number): Piece[][] => {
      const lines: Piece[][] = [[]]
      let used = 0
      for (const r of runs)
        for (let w of r.t.split(/(\s+)/)) {
          if (!w) continue
          const b = !!r.b
          const space = /^\s+$/.test(w)
          if (space) w = ' '
          let ww = widthOf(w, b, s)
          if (space) {
            if (used > 0) {
              lines[lines.length - 1].push({ t: w, b, w: ww })
              used += ww
            }
            continue
          }
          while (ww > max) {
            let n = w.length - 1
            while (n > 1 && widthOf(w.slice(0, n), b, s) > max - used) n--
            lines[lines.length - 1].push({ t: w.slice(0, n), b, w: widthOf(w.slice(0, n), b, s) })
            lines.push([])
            used = 0
            w = w.slice(n)
            ww = widthOf(w, b, s)
          }
          if (used + ww > max && used > 0) {
            lines.push([])
            used = 0
          }
          lines[lines.length - 1].push({ t: w, b, w: ww })
          used += ww
        }
      return lines
    }
    const putLine = (ln: Piece[], x: number, yy: number, s: number, c?: string) => {
      // join neighbours of the same weight so a parser sees whole phrases, not single words
      let i = 0
      while (i < ln.length) {
        let t = ''
        let w = 0
        const b = ln[i].b
        while (i < ln.length && ln[i].b === b) {
          t += ln[i].t
          w += ln[i].w
          i++
        }
        font(b, s, c)
        put(t, x, yy)
        x += w
      }
    }
    const inner = W - mx * 2
    const onBand = d.band ? d.onBand : undefined
    if (d.band && draw) {
      const h = attempt(size, false, false, true).end
      doc.setFillColor(d.band)
      doc.rect(0, 0, W, h + size * 0.9, 'F')
    }
    blocks.forEach((b, i) => {
      if (headOnly && !isHead(b)) return
      if (d.band && b.k === 'h' && i && isHead(blocks[i - 1])) y += size * 1.1
      const next = blocks[i + 1]
      if (b.k === 'name') {
        const s = size * 2.05
        font(true, s, onBand ?? d.accent)
        y += s * 0.85
        for (const ln of wrap([{ t: b.t, b: true }], inner, s)) {
          const w = ln.reduce((n, p) => n + p.w, 0)
          putLine(ln, d.align === 'center' ? (W - w) / 2 : mx, y, s, onBand ?? d.accent)
          y += s * 1.05
        }
        y -= s * 0.42
      } else if (b.k === 'headline') {
        const s = size * 1.05
        for (const ln of wrap([{ t: b.t }], inner, s)) {
          const w = ln.reduce((n, p) => n + p.w, 0)
          y += lh * 0.75
          putLine(ln, d.align === 'center' ? (W - w) / 2 : mx, y, s, onBand ?? '#404040')
          y += lh * 0.3
        }
      } else if (b.k === 'contact') {
        const s = size * 0.95
        const sep = '  |  '
        const rows: { t: string; href?: string; w: number }[][] = [[]]
        let used = 0
        const sw = widthOf(sep, false, s)
        for (const p of b.parts) {
          const w = widthOf(p.t, false, s)
          if (used && used + sw + w > inner) {
            rows.push([])
            used = 0
          }
          rows[rows.length - 1].push({ ...p, w })
          used += (used ? sw : 0) + w
        }
        for (const r of rows) {
          const w = r.reduce((n, p) => n + p.w, 0) + sw * (r.length - 1)
          let x = d.align === 'center' ? (W - w) / 2 : mx
          y += lh * 0.8
          r.forEach((p, j) => {
            font(false, s, onBand ?? '#404040')
            if (j) {
              put(sep, x, y)
              x += sw
            }
            put(p.t, x, y)
            if (p.href && draw) doc.link(x, y - s, p.w, s * 1.3, { url: p.href })
            x += p.w
          })
          y += lh * 0.25
        }
      } else if (b.k === 'h') {
        y += lh * 0.55 * d.gap
        need(lh * 3.4) // never leave a heading alone at the foot of a page
        const s = size * 1.12
        y += lh * 0.85
        font(true, s, d.accent)
        put(d.caps ? b.t.toUpperCase() : b.t, mx, y)
        if (d.rule !== 'none' && draw) {
          doc.setDrawColor(d.rule === 'accent' ? d.accent : '#8A8A8A')
          doc.setLineWidth(0.6)
          doc.line(mx, y + size * 0.3, W - mx, y + size * 0.3)
        }
        y += lh * 0.35
      } else if (b.k === 'row') {
        const rw = b.right ? widthOf(b.right, false, size) + 14 : 0
        const lines = wrap(b.left, inner - rw, size)
        if (i && blocks[i - 1].k === 'bullet') y += lh * 0.3 * d.gap
        need(lh * (lines.length + (next?.k === 'bullet' ? 1 : 0)))
        lines.forEach((ln, j) => {
          y += lh * 0.8
          putLine(ln, mx, y, size)
          if (!j && b.right) {
            font(false, size, '#404040')
            put(b.right, W - mx - (rw - 14), y)
          }
          y += lh * 0.2
        })
      } else {
        const bullet = b.k === 'bullet'
        const ind = bullet ? size * 1.15 : 0
        wrap(b.runs, inner - ind, size).forEach((ln, j) => {
          need(lh)
          y += lh * 0.8
          if (bullet && !j) {
            font(false, size)
            put('•', mx + size * 0.25, y)
          }
          putLine(ln, mx + ind, y, size)
          y += lh * 0.2
        })
        y += lh * 0.06 * d.gap
      }
    })
    return { doc, pages, end: y }
  }
  for (let s = d.size; s >= MIN - 0.01; s -= 0.2)
    if (attempt(s, false, false).end <= H - 30) {
      const r = attempt(s, true, false)
      return { doc: r.doc, pages: 1, size: s }
    }
  const s = Math.min(d.size, 10)
  const r = attempt(s, true, true)
  return { doc: r.doc, pages: r.pages, size: s }
}

/** Characters our resume fonts do not hold (for example Hindi script). The Word file keeps them. */
export function unsupported(blocks: Block[]): string {
  const all = JSON.stringify(blocks)
  const bad = all.match(
    /[^\u0020-\u017F\u0192\u02C6\u02DC\u2010-\u2015\u2018-\u201E\u2020-\u2022\u2026\u2030\u2032\u2033\u2039\u203A\u20AC\u20B9\u2122\u2190-\u2193\u2212\u2248\u2264\u2265]/gu
  )
  return bad ? Array.from(new Set(bad)).slice(0, 8).join(' ') : ''
}
