import type { ModelContext } from '../primitives'
import {
  ConePart,
  CylinderPart,
  EngineCluster,
  Nozzle,
  RadialPanel,
  RingBands,
  chinaGold,
  chinaRed,
  darkSteel,
  graphite,
  white,
} from '../primitives'

export function LongMarch12({ ctx }: { ctx: ModelContext }) {
  const r = 1.9
  const fairingR = 2.3

  return (
    <>
      <CylinderPart center={20} color={white} ctx={ctx} height={40} partId="longmarch12-core" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch12-core" radius={r * 1.03} />
      <CylinderPart center={41} color={graphite} ctx={ctx} height={2.0} partId="longmarch12-core" radius={r * 1.02} />
      <CylinderPart center={48} color={white} ctx={ctx} height={12} partId="longmarch12-second-stage" radius={r} />
      <CylinderPart center={57} color={white} ctx={ctx} height={6} partId="longmarch12-fairing" radius={fairingR} />
      <ConePart center={61} color={white} ctx={ctx} height={2} partId="longmarch12-fairing" radius={fairingR} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={chinaRed}
        ctx={ctx}
        height={26}
        partId="longmarch12-livery"
        radius={r + 0.05}
        width={0.28}
        yMeters={20}
      />
      <RadialPanel
        angle={Math.PI * 1.08}
        color={chinaRed}
        ctx={ctx}
        height={18}
        partId="longmarch12-livery"
        radius={r + 0.05}
        width={0.24}
        yMeters={22}
      />
      <RadialPanel
        angle={Math.PI * 1.54}
        color={chinaGold}
        ctx={ctx}
        height={4.8}
        partId="longmarch12-fairing"
        radius={fairingR + 0.06}
        width={0.4}
        yMeters={58.5}
      />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="longmarch12-core" radius={r * 1.006} step={5} to={38} />
      <EngineCluster center={-0.2} ctx={ctx} layout="four" partId="longmarch12-engines" radius={0.42} ringRadius={0.95} />
      <Nozzle center={42.0} color={darkSteel} ctx={ctx} height={0.8} partId="longmarch12-second-stage" radius={0.48} ringRadius={0} />
    </>
  )
}
