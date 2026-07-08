import type { RocketDefinition, RocketModelOrigin, RocketVisualProfile } from '../types'
import type { RocketProfileComponent } from './primitives'

export type LocalRocketProfileComponent = RocketProfileComponent

export type LocalRocketDefinition = Omit<
  RocketDefinition,
  'origin' | 'visualProfile'
> & {
  origin?: RocketModelOrigin
  visualProfile?: RocketVisualProfile
}

export interface LocalRocketModule {
  default?: LocalRocketDefinition | LocalRocketDefinition[]
  rocket?: LocalRocketDefinition
  rockets?: LocalRocketDefinition[]
}

export interface LocalRocketProfileModule {
  default?: RocketProfileComponent
  Profile?: RocketProfileComponent
  visualProfile?: RocketVisualProfile
}
