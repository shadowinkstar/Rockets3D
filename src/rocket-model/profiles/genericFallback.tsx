import type { ModelContext } from '../primitives'
import {
  ConePart,
  CylinderPart,
  EngineCluster,
  graphite,
  offWhite,
  white,
} from '../primitives'

export function GenericFallbackProfile({ ctx }: { ctx: ModelContext }) {
  const diameter = ctx.rocket.stats.diameterM
  const height = ctx.rocket.stats.heightM
  const radius = Math.max(0.45, diameter / 2)
  const fairingHeight = Math.min(Math.max(height * 0.08, 1.6), 6)
  const bodyHeight = Math.max(1, height - fairingHeight)
  const defaultPartId = ctx.rocket.defaultPartId

  return (
    <>
      <CylinderPart
        center={bodyHeight / 2}
        color={white}
        ctx={ctx}
        height={bodyHeight}
        partId={defaultPartId}
        radius={radius}
      />
      <ConePart
        center={bodyHeight + fairingHeight / 2}
        color={offWhite}
        ctx={ctx}
        height={fairingHeight}
        partId={defaultPartId}
        radius={radius}
      />
      <EngineCluster
        center={-0.15}
        color={graphite}
        ctx={ctx}
        layout="four"
        partId={defaultPartId}
        radius={Math.max(0.16, radius * 0.18)}
        ringRadius={Math.max(0.25, radius * 0.42)}
      />
    </>
  )
}
