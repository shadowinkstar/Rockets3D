import { createElement, memo } from 'react'
import type { ModelContext, RocketModelProps } from '../rocket-model/primitives'
import { MODEL_SCALE } from '../rocket-model/primitives'
import { getRocketProfile } from '../rocket-model/profile-registry'
import { GenericFallbackProfile } from '../rocket-model/profiles/genericFallback'

export { MODEL_SCALE }

function RocketModelComponent(props: RocketModelProps) {
  const ctx: ModelContext = { ...props, height: props.rocket.stats.heightM }
  const scale = props.scaleMultiplier ?? 1
  const Profile = getRocketProfile(props.rocket.visualProfile)

  return (
    <group scale={scale}>
      {createElement(Profile ?? GenericFallbackProfile, { ctx })}
    </group>
  )
}

export const RocketModel = memo(RocketModelComponent)
