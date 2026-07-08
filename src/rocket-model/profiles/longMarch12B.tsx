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

export function LongMarch12B({ ctx }: { ctx: ModelContext }) {
  const r = 2.185
  const fairingR = 2.6

  return (
    <>
      <CylinderPart center={22.5} color={white} ctx={ctx} height={45} partId="longmarch12b-core" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch12b-core" radius={r * 1.03} />
      <CylinderPart center={46} color={graphite} ctx={ctx} height={2.0} partId="longmarch12b-core" radius={r * 1.02} />
      <CylinderPart center={53.5} color={white} ctx={ctx} height={13} partId="longmarch12b-second-stage" radius={r} />
      <CylinderPart center={64} color={white} ctx={ctx} height={8} partId="longmarch12b-fairing" radius={fairingR} />
      <ConePart center={70} color={white} ctx={ctx} height={4} partId="longmarch12b-fairing" radius={fairingR} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={chinaRed}
        ctx={ctx}
        height={30}
        partId="longmarch12b-livery"
        radius={r + 0.05}
        width={0.3}
        yMeters={22}
      />
      <RadialPanel
        angle={Math.PI * 1.08}
        color={chinaRed}
        ctx={ctx}
        height={20}
        partId="longmarch12b-livery"
        radius={r + 0.05}
        width={0.26}
        yMeters={24}
      />
      <RadialPanel
        angle={Math.PI * 1.54}
        color={chinaGold}
        ctx={ctx}
        height={5.4}
        partId="longmarch12b-fairing"
        radius={fairingR + 0.06}
        width={0.42}
        yMeters={65.5}
      />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="longmarch12b-core" radius={r * 1.006} step={5} to={43} />
      <EngineCluster center={-0.2} ctx={ctx} layout="seven" partId="longmarch12b-engines" radius={0.44} ringRadius={1.05} />
      <Nozzle center={47.0} color={darkSteel} ctx={ctx} height={0.8} partId="longmarch12b-second-stage" radius={0.5} ringRadius={0} />
    </>
  )
}
