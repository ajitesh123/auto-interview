// Later batches of AI calling countries. Each batch file holds fully researched entries
// (same rules as aiCalling.ts). Add a batch file, then spread it here.
import type { Market } from './aiCalling'
import { B1 } from './callingB1'

export const MORE: Market[] = [...B1]
