import type { ReactNode } from 'react'

/** TL;DR box for blog posts (Signal Paper callout, no left-edge bar). */
export default function KeyFacts({
  title = 'TL;DR',
  children,
}: {
  title?: string
  children: ReactNode
}) {
  return (
    <aside
      aria-label={title}
      className="my-8 rounded-3xl bg-sun-soft px-5 py-5 md:px-7 md:py-6 [&_li]:my-1.5 [&_ul]:my-2"
    >
      <p className="not-prose inline-flex rounded-full bg-sun px-3 py-0.5 text-caption font-bold text-fg">
        {title}
      </p>
      <div className="text-fg [&>*:last-child]:mb-0">{children}</div>
    </aside>
  )
}
