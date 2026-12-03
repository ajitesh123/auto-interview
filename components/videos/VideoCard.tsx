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
  /** start the player at this second */
  start?: number
  minutes?: number
  /** a link under the card, e.g. the lesson the video belongs to */
  link?: { href: string; label: string }
}

const FRAME = {
  sun: 'bg-sun',
  blue: 'bg-signal',
  leaf: 'bg-leaf-soft ring-1 ring-leaf/30',
  white: 'bg-surface ring-1 ring-border',
} as const

export default function VideoCard({
  v,
  tone = 'sun',
  size = 'md',
}: {
  v: Video
  tone?: Video['tone']
  /** lg: a big player for the one or two videos on a page */
  size?: 'md' | 'lg'
}) {
  const lg = size === 'lg'
  const [play, setPlay] = useState(false)
  const t = v.tone ?? tone ?? 'sun'
  const onBlue = t === 'blue'
  return (
    <figure
      className={`not-prose flex h-full flex-col rounded-3xl shadow-lift ${lg ? 'p-3 md:p-4' : 'p-2.5'} transition-transform duration-base hover:-translate-y-1 ${FRAME[t]}`}
    >
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-fg">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0${v.start ? `&start=${v.start}` : ''}`}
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
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-slow group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <span
              className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 ${lg ? 'h-20 w-20' : 'h-14 w-14'} items-center justify-center rounded-full bg-white text-fg shadow-e3 transition-transform duration-base group-hover:scale-110`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 h-6 w-6">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption
        className={`flex flex-1 flex-col ${lg ? 'px-3 pb-3 pt-4 md:px-4' : 'px-2.5 pb-2 pt-3'}`}
      >
        <span className={`text-caption font-semibold ${onBlue ? 'text-white/80' : 'text-fg-2'}`}>
          {v.channel} · YouTube{v.minutes ? ` · ${v.minutes} min` : ''}
        </span>
        <span
          className={`mt-1 block font-bold leading-snug ${lg ? 'text-h3' : 'text-body'} ${onBlue ? 'text-white' : 'text-fg'}`}
        >
          {v.title}
        </span>
        <span
          className={`mt-1.5 block leading-relaxed ${lg ? 'text-body' : 'text-small'} ${onBlue ? 'text-white/85' : 'text-fg-2'}`}
        >
          {v.why}
        </span>
        {v.link && (
          <a
            href={v.link.href}
            className={`mt-auto inline-flex min-h-9 items-end pt-2 text-caption font-semibold underline-offset-4 hover:underline ${onBlue ? 'text-white' : 'text-signal-strong'}`}
          >
            {v.link.label} →
          </a>
        )}
      </figcaption>
    </figure>
  )
}
