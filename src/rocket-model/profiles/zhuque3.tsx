import type { ModelContext } from '../primitives'
import {
  ConePart,
  CylinderPart,
  EngineCluster,
  FoldedLandingLeg,
  Nozzle,
  RadialPanel,
  RingBands,
  black,
  darkSteel,
  graphite,
  landspaceBlue,
  offWhite,
  white,
} from '../primitives'

export function Zhuque3({ ctx }: { ctx: ModelContext }) {
  const r = 2.25
  const fairingR = 2.6
  const legCount = 4
  const legAngles = Array.from(
    { length: legCount },
    (_, index) => index * ((Math.PI * 2) / legCount) + Math.PI / legCount,
  )
  const legHeight = 13
  const legBottomY = 0.35
  const legBaseWidth = ((Math.PI * 2 * r) / legCount) * 0.82

  return (
    <>
      <CylinderPart center={20} color={white} ctx={ctx} height={40} partId="zhuque3-first-stage" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="zhuque3-first-stage" radius={r * 1.03} />
      <CylinderPart center={41.2} color={black} ctx={ctx} height={2.4} partId="zhuque3-second-stage" radius={r * 1.02} />
      <CylinderPart center={48.2} color={white} ctx={ctx} height={11.6} partId="zhuque3-second-stage" radius={r} />
      <CylinderPart center={54.6} color={offWhite} ctx={ctx} height={1.2} partId="zhuque3-fairing" radius={r} radiusTop={fairingR} />
      <CylinderPart center={59.6} color={offWhite} ctx={ctx} height={8.8} partId="zhuque3-fairing" radius={fairingR} />
      <ConePart center={65} color={offWhite} ctx={ctx} height={2} partId="zhuque3-fairing" radius={fairingR} />
      <CylinderPart center={55.8} color={black} ctx={ctx} height={0.2} partId="zhuque3-fairing" radius={fairingR * 1.01} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={landspaceBlue}
        ctx={ctx}
        height={30}
        partId="zhuque3-first-stage"
        radius={r + 0.05}
        width={0.28}
        yMeters={20}
      />
      <RadialPanel
        angle={Math.PI * 1.08}
        color={landspaceBlue}
        ctx={ctx}
        height={22}
        partId="zhuque3-first-stage"
        radius={r + 0.05}
        width={0.24}
        yMeters={20}
      />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="zhuque3-first-stage" radius={r * 1.006} step={5} to={38} />
      {legAngles.map((angle) => (
        <group key={`zhuque3-folded-leg-${angle}`}>
          <FoldedLandingLeg
            angle={angle}
            bottomWidth={legBaseWidth}
            center={legBottomY + legHeight / 2}
            color={graphite}
            ctx={ctx}
            height={legHeight}
            partId="zhuque3-landinglegs"
            radius={r + 0.08}
            thickness={0.055}
            tilt={0.005}
          />
          <RadialPanel
            angle={angle}
            color={darkSteel}
            ctx={ctx}
            height={0.4}
            partId="zhuque3-landinglegs"
            radius={r + 0.12}
            width={legBaseWidth * 0.68}
            yMeters={legBottomY + legHeight - 0.25}
          />
          <RadialPanel
            angle={angle}
            color={darkSteel}
            ctx={ctx}
            height={0.34}
            partId="zhuque3-landinglegs"
            radius={r + 0.14}
            width={legBaseWidth}
            yMeters={legBottomY}
          />
        </group>
      ))}
      {legAngles.map((angle) => (
        <RadialPanel
          angle={angle}
          color={darkSteel}
          ctx={ctx}
          height={0.46}
          key={`zhuque3-grid-${angle}`}
          partId="zhuque3-gridfins"
          radius={r + 0.32}
          tilt={0.12}
          width={2.1}
          yMeters={37}
        />
      ))}
      <EngineCluster center={-0.18} ctx={ctx} layout="nine" partId="zhuque3-engines" radius={0.4} ringRadius={1.2} />
      <Nozzle center={41.0} color={darkSteel} ctx={ctx} height={0.8} partId="zhuque3-second-stage" radius={0.5} ringRadius={0} />
    </>
  )
}
