import type { Extracted, PdfJs, ZipLib } from '@/data/atsFileCheck/extract'
import { blank, extractPdf, kindOf } from '@/data/atsFileCheck/extract'
import { parseResume, wordLines, type Parsed } from '@/data/resumeGame/parse'

/* The same pdf.js files the ATS checker uses, loaded only when somebody picks a PDF. */
const PDFJS = '/vendor/pdfjs-4.10.38/'
type PdfJsModule = PdfJs & { GlobalWorkerOptions: { workerSrc: string } }
let pdfjs: Promise<PdfJsModule> | null = null
const loadPdfJs = () => {
  const url = `${PDFJS}pdf.min.mjs`
  return import(/* webpackIgnore: true */ url).then((m: PdfJsModule) => {
    m.GlobalWorkerOptions.workerSrc = `${PDFJS}pdf.worker.min.mjs`
    return m
  })
}
export type ReadResult = { ok: true; parsed: Parsed } | { ok: false; why: string }

const SCAN =
  'That file is a picture of a resume, so there is no text to read. Open the original in Word or Google Docs, save it again and try that. Or paste the text.'

export function readText(text: string): ReadResult {
  const ex = blank('other', 'pasted', text.length)
  ex.lines = text
    .slice(0, 40000)
    .split(/\r?\n/)
    .map((t, i) => ({ text: t, page: 1, y: -i }))
  return { ok: true, parsed: parseResume(ex) }
}

/** Read a resume file in the browser. It is never uploaded. */
export async function readFile(f: File): Promise<ReadResult> {
  if (f.size > 25 * 1024 * 1024)
    return { ok: false, why: 'That file is over 25 MB. Try a smaller one.' }
  const data = new Uint8Array(await f.arrayBuffer())
  const kind = kindOf(f.name, data)
  let ex: Extracted
  if (kind === 'pdf') {
    pdfjs = pdfjs ?? loadPdfJs()
    try {
      ex = await extractPdf(data, f.name, await pdfjs, {
        cMapUrl: `${PDFJS}cmaps/`,
        standardFontDataUrl: `${PDFJS}standard_fonts/`,
      })
    } catch {
      pdfjs = null
      return { ok: false, why: 'The PDF reader did not load. Check your connection and try again.' }
    }
    if (ex.password)
      return { ok: false, why: 'That PDF has a password. Save a copy without one and try again.' }
    if (ex.error) return { ok: false, why: ex.error }
  } else if (kind === 'docx') {
    const JSZip = (await import('jszip')).default as unknown as ZipLib
    ex = blank('docx', f.name, data.byteLength)
    try {
      const zip = await JSZip.loadAsync(data)
      const main = zip.file('word/document.xml')
      if (!main) throw new Error('no document')
      const head = Object.keys(zip.files).filter((p) => /^word\/header\d*\.xml$/.test(p))
      const top: string[] = []
      for (const p of head) top.push(...wordLines((await zip.file(p)?.async('string')) ?? ''))
      ex.lines = [...Array.from(new Set(top)), ...wordLines(await main.async('string'))].map(
        (t, i) => ({
          text: t,
          page: 1,
          y: -i,
        })
      )
    } catch {
      return {
        ok: false,
        why: 'That Word file could not be opened. Save it again as .docx and try once more.',
      }
    }
  } else if (/\.txt$/i.test(f.name)) return readText(new TextDecoder().decode(data))
  else
    return {
      ok: false,
      why:
        kind === 'doc'
          ? 'That is an old .doc file. Open it, choose Save As, pick .docx or PDF, and try again.'
          : 'Please use a PDF or a Word (.docx) file, or paste the text.',
    }
  const chars = ex.lines.reduce((n, l) => n + l.text.replace(/\s/g, '').length, 0)
  if (chars < 80) return { ok: false, why: SCAN }
  return { ok: true, parsed: parseResume(ex) }
}
