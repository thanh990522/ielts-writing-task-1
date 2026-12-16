import { introduction } from './introduction.ts'
import { overview } from './overview.ts'
import { dynamic } from './dynamic.ts'
import { stationary } from './static.ts'
import type { Flow } from './blocks.ts'

export const sections: Flow = { ...introduction, ...overview, ...dynamic, ...stationary }
