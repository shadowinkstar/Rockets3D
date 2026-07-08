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

export function LongMarch10B({ ctx }: { ctx: ModelContext }) {
  const r = 2.5
  const fairingR = 2.5
  const recoveryAngles = Array.from(
    { length: 4 },
    (_, index) => index * (Math.PI / 2) + Math.PI / 4,
  )

  return (
    <>
      <CylinderPart center={21.5} color={white} ctx={ctx} height={43} partId="longmarch10b-core" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch10b-core" radius={r * 1.03} />
      <CylinderPart center={44.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch10b-interstage" radius={r * 1.02} />
      <CylinderPart center={51.4} color={white} ctx={ctx} height={12.8} partId="longmarch10b-second-stage" radius={r} />
      <CylinderPart center={58.25} color={graphite} ctx={ctx} height={0.9} partId="longmarch10b-second-stage" radius={r * 1.01} />
      <CylinderPart center={63.25} color={white} ctx={ctx} height={10} partId="longmarch10b-fairing" radius={fairingR} />
      <ConePart center={69} color={white} ctx={ctx} height={1.34} partId="longmarch10b-fairing" radius={fairingR} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={chinaRed}
        ctx={ctx}
        height={30}
        partId="longmarch10b-livery"
        radius={r + 0.05}
        width={0.32}
        yMeters={22}
      />
      <RadialPanel
        angle={Math.PI * 1.08}
        color={chinaRed}
        ctx={ctx}
        height={20}
        partId="longmarch10b-livery"
        radius={r + 0.05}
        width={0.28}
        yMeters={24}
      />
      <RadialPanel
        angle={Math.PI * 1.54}
        color={chinaGold}
        ctx={ctx}
        height={5.2}
        partId="longmarch10b-fairing"
        radius={fairingR + 0.06}
        width={0.42}
        yMeters={64.5}
      />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="longmarch10b-core" radius={r * 1.006} step={5.2} to={40} />
      {recoveryAngles.map((angle) => (
        <group key={`longmarch10b-recovery-${angle}`}>
          <RadialPanel
            angle={angle}
            color={darkSteel}
            ctx={ctx}
            height={0.58}
            partId="longmarch10b-gridfins"
            radius={r + 0.36}
            tilt={0.12}
            width={2.35}
            yMeters={39.4}
          />
          <RadialPanel
            angle={angle}
            color={graphite}
            ctx={ctx}
            height={0.48}
            partId="longmarch10b-recovery-hooks"
            radius={r + 0.18}
            tilt={-0.08}
            width={0.82}
            yMeters={36.8}
          />
        </group>
      ))}
      <EngineCluster center={-0.2} ctx={ctx} layout="seven" partId="longmarch10b-engines" radius={0.46} ringRadius={1.16} />
      <Nozzle center={45.0} color={darkSteel} ctx={ctx} height={0.85} partId="longmarch10b-second-stage" radius={0.54} ringRadius={0} />
    </>
  )
}
