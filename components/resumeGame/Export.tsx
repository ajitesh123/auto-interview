'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  blocksOf,
  designOf,
  DESIGNS,
  fileNameOf,
  type DesignId,
  type FullResume,
} from '@/lib/resumeDoc/model'
import { builtResumeText } from '@/data/atsFileCheck/builderScore'
import Preview from './Preview'
import { hop, paper, play } from './fx'
import { primaryBtn, secondaryBtn, tile } from './bits'

const fonts: Record<string, Promise<string>> = {}
const font = (name: string) =>
  (fonts[name] ??= fetch(`/fonts/resume/${name}.ttf`)
    .then((r) => {
      if (!r.ok) throw new Error('font')
      return r.arrayBuffer()
    })
    .then((b) => {
      const u = new Uint8Array(b)
      let s = ''
      for (let i = 0; i < u.length; i += 8192)
        s += String.fromCharCode(...Array.from(u.subarray(i, i + 8192)))
      return btoa(s)
    })
    .catch((e) => {
      delete fonts[name]
      throw e
    }))

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 60000)
}

/** Six designs, a live page, and the PDF, Word and plain-text versions. All made in the browser. */
export default function Export({
  data,
  design: first = 'classic',
  onDesign,
  startWithEducation,
}: {
  data: FullResume
  design?: DesignId
  onDesign?: (d: DesignId) => void
  startWithEducation?: boolean
}) {
  const [id, setId] = useState<DesignId>(first)
  const [eduFirst, setEduFirst] = useState(startWithEducation ?? !(data.experience ?? []).length)
  const [fit, setFit] = useState<{ size: number; pages: number } | null>(null)
  const [busy, setBusy] = useState<'' | 'pdf' | 'word'>('')
  const [msg, setMsg] = useState('')
  const page = useRef<HTMLDivElement>(null)
  const d = designOf(id)
  const blocks = useMemo(() => blocksOf(data, eduFirst), [data, eduFirst])

  const draw = async () => {
    const [{ jsPDF }, { drawResume, unsupported }, regular, bold] = await Promise.all([
      import('jspdf'),
      import('@/lib/resumeDoc/pdf'),
      font(d.font),
      font(`${d.font}-bold`),
    ])
    const r = drawResume(
      () => new jsPDF({ unit: 'pt', format: 'a4', compress: true }) as never,
      blocks,
      d,
      { regular, bold },
      `${data.contact?.name || 'My'} resume`
    )
    return { ...r, bad: unsupported(blocks) }
  }

  // work out the size that fits one page, so the preview and the Word file match the PDF
  useEffect(() => {
    let live = true
    const t = window.setTimeout(() => {
      draw()
        .then((r) => live && setFit({ size: r.size, pages: r.pages }))
        .catch(() => live && setFit(null))
    }, 150)
    return () => {
      live = false
      window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks, id])

  const cheer = () => {
    play('done')
    hop()
    paper(page.current, 36)
  }
  const pdf = async () => {
    setBusy('pdf')
    setMsg('')
    try {
      const r = await draw()
      save(r.doc.output('blob') as Blob, fileNameOf(data, 'pdf'))
      cheer()
      setMsg(
        r.bad
          ? `PDF saved, but our PDF font cannot print these characters: ${r.bad}. The Word file keeps them.`
          : 'PDF saved to your downloads.'
      )
    } catch {
      setMsg(
        'The PDF could not be made. Check your connection and try again, or use the Word file.'
      )
    }
    setBusy('')
  }
  const word = async () => {
    setBusy('word')
    setMsg('')
    try {
      const { wordBlob } = await import('@/lib/resumeDoc/word')
      save(await wordBlob(blocks, d, fit?.size ?? d.size), fileNameOf(data, 'docx'))
      cheer()
      setMsg('Word file saved to your downloads.')
    } catch {
      setMsg('The Word file could not be made. Please try again.')
    }
    setBusy('')
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(builtResumeText(data))
      setMsg('Copied as plain text, ready to paste into a form.')
    } catch {
      setMsg('Your browser blocked copying. Use the Word file instead.')
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="min-w-0">
        <h3 className="text-h3 font-bold text-fg">Pick a look</h3>
        <p className="mt-1 text-small text-fg-2">
          All six are one column of real text, which hiring software reads best.
        </p>
        <div
          className="rg-tiles mt-4 grid grid-cols-2 gap-2"
          role="group"
          aria-label="Resume design"
        >
          {DESIGNS.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === id}
              className={tile(x.id === id)}
              onClick={() => {
                setId(x.id)
                play('swap')
                onDesign?.(x.id)
              }}
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 rounded-full ring-1 ring-border-strong"
                  style={{ background: x.band ?? x.accent }}
                />
                {x.name}
              </span>
              <span className="mt-0.5 block text-caption font-normal text-fg-2">{x.note}</span>
            </button>
          ))}
        </div>
        <label className="mt-4 flex min-h-11 items-center gap-3 text-small text-fg">
          <input
            type="checkbox"
            checked={eduFirst}
            onChange={(e) => setEduFirst(e.target.checked)}
            className="h-5 w-5 rounded border-border-strong text-signal focus:ring-2 focus:ring-signal"
          />
          Put education first (students and freshers)
        </label>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className={primaryBtn} onClick={pdf} disabled={!!busy}>
            {busy === 'pdf' ? 'Making the PDF…' : 'Download PDF'}
          </button>
          <button type="button" className={secondaryBtn} onClick={word} disabled={!!busy}>
            {busy === 'word' ? 'Making the file…' : 'Download Word'}
          </button>
          <button type="button" className={secondaryBtn} onClick={copy}>
            Copy text
          </button>
        </div>
        <p className="mt-3 min-h-5 text-small text-signal-ink" aria-live="polite">
          {msg}
        </p>
        <p className="text-small text-fg-2">
          {fit
            ? fit.pages > 1
              ? `This runs to ${fit.pages} pages. Cut your oldest or weakest lines to fit one.`
              : fit.size < 9.2
                ? 'Fits one page, but the print is small. Cutting two or three lines will help.'
                : 'Fits one page.'
            : 'Free, with no watermark and no sign-up. Made in your browser.'}
        </p>
      </div>
      <div ref={page} key={id} className="rg-flip min-w-0">
        <Preview data={data} design={d} educationFirst={eduFirst} size={fit?.size} />
      </div>
    </div>
  )
}
