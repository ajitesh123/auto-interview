// Later batches of AI calling countries. Each batch file holds fully researched entries
// (same rules as aiCalling.ts). Add a batch file, then spread it here.
import type { Market } from './aiCalling'
import { B1 } from './callingB1'
import { B2 } from './callingB2'
import { B3 } from './callingB3'
import { B4 } from './callingB4'
import { B5 } from './callingB5'
import { B6 } from './callingB6'
import { B7 } from './callingB7'
import { B8 } from './callingB8'

export const MORE: Market[] = [...B1, ...B2, ...B3, ...B4, ...B5, ...B6, ...B7, ...B8]
