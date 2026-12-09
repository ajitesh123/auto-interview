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
    <section
      id="watch"
      aria-labelledby={`videos-${shelf}`}
      className={`not-prose scroll-mt-28 ${className}`}
    >
      <p className="text-small font-semibold text-signal-strong">Watch and learn</p>
      <h2 id={`videos-${shelf}`} className="mt-2 text-h2 font-bold leading-tight text-fg">
        {s.title}
      </h2>
      {s.intro && <p className="mt-2 max-w-[60ch] text-body text-fg-2">{s.intro}</p>}
      {/* One or two videos, big: a proper player, not a thumbnail wall */}
      <div className={`mt-6 grid gap-6 ${s.videos.length > 1 ? 'lg:grid-cols-2' : 'max-w-4xl'}`}>
        {s.videos.slice(0, 2).map((v, i) => (
          <VideoCard key={v.id} v={v} tone={TONES[i % TONES.length]} size="lg" />
        ))}
      </div>
      <p className="mt-4 text-caption text-fg-3">
        Videos play from YouTube and belong to their creators. Picked and checked {s.checked}.
      </p>
    </section>
  )
}
