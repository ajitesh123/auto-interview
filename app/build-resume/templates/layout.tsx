import type { Metadata } from 'next'

// The step page is a client component, so its title and description live here. Without them it
// showed the site's default title and description and inherited the root layout's canonical (the
// homepage). This builder step points search engines to the builder's landing page, which
// /build-resume already redirects to.
export const metadata: Metadata = {
  title: 'Resume Builder, Step 1: Choose a Template | Auto Interview AI',
  description:
    'Step 1 of the free resume builder: pick one of three one-column layouts that hiring software can read. You can switch again before you download.',
  alternates: { canonical: 'https://www.autointerviewai.com/free-resume-builder' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
