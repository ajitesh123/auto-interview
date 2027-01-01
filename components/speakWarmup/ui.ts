/* Shared button styles: 44px and up, visible focus, tokens only */
const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-small font-semibold transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:cursor-not-allowed disabled:opacity-60'
export const PRIMARY = `${base} bg-signal text-white hover:bg-signal-strong`
export const DARK = `${base} bg-fg text-white hover:bg-fg-2`
export const SECONDARY = `${base} bg-surface text-fg ring-1 ring-inset ring-border-strong hover:bg-muted`
export const TEXT_BUTTON =
  'inline-flex min-h-11 items-center text-small font-semibold text-signal-strong underline decoration-signal/30 underline-offset-4 hover:decoration-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
