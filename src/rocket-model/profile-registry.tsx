import type { RocketVisualProfile } from '../types'
import type { LocalRocketProfileModule } from './local-model-types'
import type { RocketProfileComponent } from './primitives'
import { LongMarch10B } from './profiles/longMarch10B'
import { LongMarch12 } from './profiles/longMarch12'
import { LongMarch12B } from './profiles/longMarch12B'
import { legacyRocketProfiles } from './profiles/legacy'
import { Zhuque2 } from './profiles/zhuque2'
import { Zhuque3 } from './profiles/zhuque3'

const localProfileModules = import.meta.glob<LocalRocketProfileModule>(
  '../local-models/*/profile.tsx',
  { eager: true },
)

function localIdFromPath(path: string) {
  return path.match(/local-models\/([^/]+)\/profile\.tsx$/)?.[1]
}

function collectLocalProfiles() {
  const profiles: Record<string, RocketProfileComponent> = {}

  for (const [path, module] of Object.entries(localProfileModules)) {
    const profile = module.Profile ?? module.default
    if (!profile) continue

    const visualProfile = module.visualProfile ?? localIdFromPath(path)
    if (!visualProfile) continue

    profiles[visualProfile] = profile
  }

  return profiles
}

export const rocketProfiles: Record<string, RocketProfileComponent> = {
  ...legacyRocketProfiles,
  zhuque2: Zhuque2,
  zhuque3: Zhuque3,
  longMarch10B: LongMarch10B,
  longMarch12: LongMarch12,
  longMarch12B: LongMarch12B,
  ...collectLocalProfiles(),
}

export function getRocketProfile(
  visualProfile: RocketVisualProfile,
): RocketProfileComponent | undefined {
  return rocketProfiles[visualProfile]
}
