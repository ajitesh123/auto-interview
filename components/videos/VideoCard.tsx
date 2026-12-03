'use client'

import { useState } from 'react'

/**
 * A YouTube video in the Lesson Cards frame (Dec 2026). The thumbnail, title, channel and the
 * one line on why it is worth watching are plain HTML (crawlable); the player itself loads only
 * when the reader presses play, from youtube-nocookie.com, so pages stay fast and private.
 */
export interface Video {
  id: string
  title: string
  channel: string
  why: string
  /** sun, blue, leaf or white frame */
  tone?: 'sun' | 'blue' | 'leaf' | 'white'
}

const FRAME = {
  sun: 'bg-sun',
  blue: 'bg-signal',
  leaf: 'bg-leaf-soft ring-1 ring-leaf/30',
  white: 'bg-surface ring-1 ring-border',
} as const

export default function VideoCard({ v, tone = 'sun' }: { v: Video; tone?: Video['tone'] }) {
  const [play, setPlay] = useState(false)
  const t = v.tone ?? tone ?? 'sun'
  const onBlue = t === 'blue'
  return (
    <figure
      className={`not-prose flex h-full flex-col rounded-3xl p-2.5 shadow-lift transition-transform duration-base hover:-translate-y-1 ${FRAME[t]}`}
    >
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-fg">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            aria-label={`Play: ${v.title}`}
            className="group absolute inset-0 block h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-slow group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-fg shadow-e3 transition-transform duration-base group-hover:scale-110">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 h-6 w-6">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col px-2.5 pb-2 pt-3">
        <span className={`text-caption font-semibold ${onBlue ? 'text-white/80' : 'text-fg-2'}`}>
          {v.channel} · YouTube
        </span>
        <span
          className={`mt-1 block text-body font-bold leading-snug ${onBlue ? 'text-white' : 'text-fg'}`}
        >
          {v.title}
        </span>
        <span
          className={`mt-1.5 block text-small leading-relaxed ${onBlue ? 'text-white/85' : 'text-fg-2'}`}
        >
          {v.why}
        </span>
      </figcaption>
    </figure>
  )
}
