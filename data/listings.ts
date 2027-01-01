// Sites that list Auto Interview AI, and the badges they ask for. Shown on /listed-on and nowhere else
// (Rahul, 1 Jan 2027: keep the home page and tool pages free of badges).
// Add an entry only after the listing is live and opened. `badge` is a picture saved under public/static/badges.
// Links are nofollow: a badge in return for a link is a link swap, and Google counts followed swaps as link spam.
export interface Listing {
  name: string
  /** Our page on their site. */
  url: string
  kind: string
  badge?: { src: string; width: number; height: number }
  /** Day we opened the listing and saw it live. */
  checked: string
}

export const LISTINGS: Listing[] = [
  {
    name: 'AISO Tools',
    url: 'https://aisotools.com/tool/auto-interview-ai',
    kind: 'AI tools directory, Education & Research',
    checked: '2027-01-01',
  },
]
