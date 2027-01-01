'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { blocksOf, type Design, type FullResume, type Run } from '@/lib/resumeDoc/model'

const FACES = `@font-face{font-family:'CV Sans';src:url(/fonts/resume/sans.ttf);font-display:swap}
@font-face{font-family:'CV Sans';font-weight:700;src:url(/fonts/resume/sans-bold.ttf);font-display:swap}
@font-face{font-family:'CV Serif';src:url(/fonts/resume/serif.ttf);font-display:swap}
@font-face{font-family:'CV Serif';font-weight:700;src:url(/fonts/resume/serif-bold.ttf);font-display:swap}`

const Runs = ({ r }: { r: Run[] }) => (
  <>
    {r.map((x, i) =>
      x.b ? (
        <b key={i} style={{ fontWeight: 700 }}>
          {x.t}
        </b>
      ) : (
        <span key={i}>{x.t}</span>
      )
    )}
  </>
)

/** The page as it will print, drawn from the same blocks as the PDF and the Word file. */
export default function Preview({
  data,
  design,
  educationFirst,
  size,
}: {
  data: FullResume
  design: Design
  educationFirst: boolean
  size?: number
}) {
  const box = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0.6)
  useEffect(() => {
    const el = box.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => setK(el.clientWidth / 595.28))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const blocks = useMemo(() => blocksOf(data, educationFirst), [data, educationFirst])
  // a line that was not here a moment ago lights up as it lands
  const seen = useRef<Set<string> | null>(null)
  const textOf = (r: Run[]) => r.map((x) => x.t).join('')
  const fresh = useMemo(() => {
    const all = blocks.flatMap((b) => (b.k === 'bullet' ? [textOf(b.runs)] : []))
    const old = seen.current
    return new Set(old && all.length - old.size < 4 ? all.filter((t) => !old.has(t)) : [])
  }, [blocks])
  useEffect(() => {
    seen.current = new Set(blocks.flatMap((b) => (b.k === 'bullet' ? [textOf(b.runs)] : [])))
  }, [blocks])
  const s = size ?? design.size
  const mx = s < 9.5 ? 34 : 40
  const head = blocks.filter((b) => b.k === 'name' || b.k === 'headline' || b.k === 'contact')
  const rest = blocks.slice(head.length)
  const ink = design.band ? (design.onBand ?? '#141414') : undefined
  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden rounded-xl bg-white shadow-lift ring-1 ring-border"
      style={{ aspectRatio: '595 / 842' }}
      role="img"
      aria-label="Preview of your resume"
    >
      <style>{FACES}</style>
      <div
        aria-hidden="true"
        style={{
          width: 595.28,
          transform: `scale(${k})`,
          transformOrigin: '0 0',
          fontFamily:
            design.font === 'serif'
              ? "'CV Serif', Georgia, serif"
              : "'CV Sans', Calibri, sans-serif",
          fontSize: s,
          lineHeight: design.font === 'serif' ? 1.3 : 1.24,
          color: '#141414',
        }}
      >
        <div
          style={{
            background: design.band,
            padding: `${s * 2.6}px ${mx}px ${design.band ? s * 1.4 : 0}px`,
            textAlign: design.align,
            color: ink ?? '#404040',
          }}
        >
          {head.map((b, i) =>
            b.k === 'name' ? (
              <div
                key={i}
                style={{
                  fontSize: s * 2.05,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: ink ?? design.accent,
                }}
              >
                {b.t}
              </div>
            ) : b.k === 'headline' ? (
              <div key={i} style={{ fontSize: s * 1.05 }}>
                {b.t}
              </div>
            ) : b.k === 'contact' ? (
              <div key={i} style={{ fontSize: s * 0.95 }}>
                {b.parts.map((p) => p.t).join('  |  ')}
              </div>
            ) : null
          )}
        </div>
        <div style={{ padding: `${design.band ? s * 0.6 : 0}px ${mx}px 0` }}>
          {rest.map((b, i) => {
            if (b.k === 'h')
              return (
                <div
                  key={i}
                  style={{
                    marginTop: s * 0.75 * design.gap,
                    marginBottom: s * 0.25,
                    fontSize: s * 1.12,
                    fontWeight: 700,
                    color: design.accent,
                    borderBottom:
                      design.rule === 'none'
                        ? undefined
                        : `0.7px solid ${design.rule === 'accent' ? design.accent : '#8A8A8A'}`,
                  }}
                >
                  {design.caps ? b.t.toUpperCase() : b.t}
                </div>
              )
            if (b.k === 'row')
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 14,
                    marginTop: rest[i - 1]?.k === 'bullet' ? s * 0.35 * design.gap : 0,
                  }}
                >
                  <span>
                    <Runs r={b.left} />
                  </span>
                  <span style={{ whiteSpace: 'nowrap', color: '#404040' }}>{b.right}</span>
                </div>
              )
            if (b.k === 'bullet')
              return (
                <div
                  key={`${i}${textOf(b.runs)}`}
                  className={fresh.has(textOf(b.runs)) ? 'rg-line' : undefined}
                  style={{ paddingLeft: s * 1.15, position: 'relative', overflowWrap: 'anywhere' }}
                >
                  <span style={{ position: 'absolute', left: s * 0.25 }}>•</span>
                  <Runs r={b.runs} />
                </div>
              )
            return b.k === 'text' ? (
              <div key={i} style={{ overflowWrap: 'anywhere' }}>
                <Runs r={b.runs} />
              </div>
            ) : null
          })}
        </div>
      </div>
    </div>
  )
}
