import { rockets as builtInRockets } from './rockets'
import { localRockets } from './localRockets'

export const rockets = [
  ...builtInRockets.map((rocket) => ({
    ...rocket,
    origin: rocket.origin ?? 'built-in',
  })),
  ...localRockets,
]
