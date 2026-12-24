// Lesson Cards rhythm for grids of cards: sun, blue, leaf, white, then repeat.
// Used by the role guide and kit templates so link cards and stat tiles read as lesson cards.
const TINTS = [
  'bg-sun-soft',
  'bg-signal-tint',
  'bg-leaf-soft',
  'bg-surface ring-1 ring-border',
] as const

export function tint(i: number): string {
  return TINTS[((i % 4) + 4) % 4]
}

/** Shared look for a card that is a link: lifts a little on hover, clear focus ring. */
export const linkCard =
  'rounded-3xl shadow-lift transition-[transform,box-shadow] duration-base ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:transform-none motion-reduce:transition-none'
