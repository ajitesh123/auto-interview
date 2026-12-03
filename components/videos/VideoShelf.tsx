import VideoCard from './VideoCard'
import { VIDEO_SHELVES } from '@/data/videos'

const TONES = ['sun', 'blue', 'leaf', 'white'] as const

/** "Watch and learn": a row of hand-picked YouTube videos for a page (data/videos.ts). */
export default function VideoShelf({
  shelf,
  className = '',
}: {
  shelf: string
  className?: string
}) {
  const s = VIDEO_SHELVES[shelf]
  if (!s) return null
  return (
    <section aria-labelledby={`videos-${shelf}`} className={`not-prose ${className}`}>
      <p className="text-small font-semibold text-signal-strong">
        Watch and learn · {s.videos.length} videos we picked
      </p>
      <h2 id={`videos-${shelf}`} className="mt-2 text-h2 font-bold leading-tight text-fg">
        {s.title}
      </h2>
      {s.intro && <p className="mt-2 max-w-[60ch] text-body text-fg-2">{s.intro}</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {s.videos.map((v, i) => (
          <VideoCard key={v.id} v={v} tone={TONES[i % TONES.length]} />
        ))}
      </div>
      <p className="mt-4 text-caption text-fg-3">
        Videos play from YouTube and belong to their creators. Picked and checked {s.checked}.
      </p>
    </section>
  )
}
