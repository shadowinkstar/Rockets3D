import type { ModelContext } from '../primitives'
import {
  ConePart,
  CylinderPart,
  EngineCluster,
  Nozzle,
  RadialPanel,
  darkSteel,
  graphite,
  landspaceBlue,
  white,
} from '../primitives'

export function Zhuque2({ ctx }: { ctx: ModelContext }) {
  const r = 1.675

  return (
    <>
      <CylinderPart center={16.8} color={white} ctx={ctx} height={33.6} partId="zhuque2-first-stage" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="zhuque2-first-stage" radius={r * 1.02} />
      <CylinderPart center={30.3} color={landspaceBlue} ctx={ctx} height={2.2} partId="zhuque2-livery" radius={r * 1.01} />
      <CylinderPart center={34.5} color={graphite} ctx={ctx} height={1.0} partId="zhuque2-second-stage" radius={r * 1.01} />
      <CylinderPart center={38.9} color={white} ctx={ctx} height={7.8} partId="zhuque2-second-stage" radius={r * 0.96} />
      <CylinderPart center={43.8} color={white} ctx={ctx} height={5.4} partId="zhuque2-fairing" radius={r} />
      <ConePart center={48.0} color={white} ctx={ctx} height={3.0} partId="zhuque2-fairing" radius={r} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={landspaceBlue}
        ctx={ctx}
        height={24}
        partId="zhuque2-livery"
        radius={r + 0.04}
        width={0.26}
        yMeters={17}
      />
      <RadialPanel
        angle={Math.PI * 1.08}
        color={landspaceBlue}
        ctx={ctx}
        height={16}
        partId="zhuque2-livery"
        radius={r + 0.04}
        width={0.22}
        yMeters={18}
      />
      <EngineCluster center={-0.16} ctx={ctx} layout="four" partId="zhuque2-engines" radius={0.36} ringRadius={0.84} />
      <Nozzle center={34.2} color={darkSteel} ctx={ctx} height={0.72} partId="zhuque2-second-stage" radius={0.42} ringRadius={0} />
    </>
  )
}
