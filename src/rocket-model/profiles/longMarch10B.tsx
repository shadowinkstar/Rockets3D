import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'
import type { ModelContext } from '../primitives'
import {
  CylinderPart,
  EngineCluster,
  Nozzle,
  OgivePart,
  RadialPanel,
  RingBands,
  SurfaceDecal,
  chinaGold,
  chinaRed,
  darkSteel,
  graphite,
  white,
} from '../primitives'

type LiveryTextureKind = 'dragon' | 'identity'

function drawStar(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  outerRadius: number,
) {
  context.beginPath()
  for (let point = 0; point < 10; point += 1) {
    const angle = -Math.PI / 2 + point * (Math.PI / 5)
    const radius = point % 2 === 0 ? outerRadius : outerRadius * 0.4
    const x = centerX + Math.cos(angle) * radius
    const y = centerY + Math.sin(angle) * radius
    if (point === 0) context.moveTo(x, y)
    else context.lineTo(x, y)
  }
  context.closePath()
  context.fill()
}

function useLiveryTexture(kind: LiveryTextureKind) {
  const texture = useMemo(() => {
    if (typeof document === 'undefined') return null

    const canvas = document.createElement('canvas')
    canvas.width = kind === 'identity' ? 1400 : 720
    canvas.height = kind === 'identity' ? 420 : 1100
    const context = canvas.getContext('2d')
    if (!context) return null

    context.clearRect(0, 0, canvas.width, canvas.height)

    if (kind === 'identity') {
      context.fillStyle = '#d9232e'
      context.fillRect(34, 90, 264, 176)
      context.fillStyle = '#ffdf45'
      drawStar(context, 92, 144, 37)

      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.strokeStyle = '#1463a5'
      context.lineWidth = 30
      context.beginPath()
      context.moveTo(360, 252)
      context.quadraticCurveTo(450, 70, 620, 86)
      context.quadraticCurveTo(540, 126, 490, 256)
      context.stroke()
      context.strokeStyle = '#d9232e'
      context.lineWidth = 17
      context.beginPath()
      context.arc(505, 177, 108, Math.PI * 0.96, Math.PI * 1.92)
      context.stroke()

      context.fillStyle = '#173a5e'
      context.font = '700 142px "Microsoft YaHei", "Noto Sans CJK SC", sans-serif'
      context.textBaseline = 'middle'
      context.fillText('中国航天', 655, 180)
      context.font = '700 62px Arial, sans-serif'
      context.fillStyle = '#40556a'
      context.fillText('CZ-10B · Y1', 662, 306)
    } else {
      context.strokeStyle = '#c91f2c'
      context.fillStyle = '#c91f2c'
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.lineWidth = 82
      context.beginPath()
      context.moveTo(435, 155)
      context.bezierCurveTo(168, 210, 140, 468, 268, 650)
      context.bezierCurveTo(358, 778, 524, 750, 484, 558)
      context.stroke()

      context.beginPath()
      context.moveTo(423, 117)
      context.lineTo(535, 178)
      context.lineTo(456, 250)
      context.lineTo(371, 190)
      context.closePath()
      context.fill()
      context.beginPath()
      context.moveTo(442, 120)
      context.lineTo(450, 46)
      context.lineTo(486, 129)
      context.closePath()
      context.fill()
      context.fillStyle = '#f4f2e8'
      context.beginPath()
      context.arc(459, 165, 12, 0, Math.PI * 2)
      context.fill()

      context.strokeStyle = '#c91f2c'
      context.lineWidth = 34
      context.beginPath()
      context.moveTo(270, 652)
      context.quadraticCurveTo(174, 806, 246, 928)
      context.stroke()
      context.fillStyle = '#c91f2c'
      context.font = '700 62px Arial, sans-serif'
      context.textAlign = 'center'
      context.fillText('CZ-10B', 360, 1020)
    }

    const result = new CanvasTexture(canvas)
    result.colorSpace = SRGBColorSpace
    result.needsUpdate = true
    return result
  }, [kind])

  useEffect(() => () => texture?.dispose(), [texture])
  return texture
}

export function LongMarch10B({ ctx }: { ctx: ModelContext }) {
  const r = 2.5
  const fairingR = 2.5
  const identityTexture = useLiveryTexture('identity')
  const dragonTexture = useLiveryTexture('dragon')
  const recoveryAngles = Array.from(
    { length: 4 },
    (_, index) => index * (Math.PI / 2) + Math.PI / 4,
  )

  return (
    <>
      <CylinderPart center={20.75} color={white} ctx={ctx} height={41.5} partId="longmarch10b-core" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch10b-core" radius={r * 1.03} />
      <CylinderPart center={42.6} color={graphite} ctx={ctx} height={2.2} partId="longmarch10b-interstage" radius={r * 1.02} />
      <CylinderPart center={50} color={white} ctx={ctx} height={12.6} partId="longmarch10b-second-stage" radius={r} />
      <CylinderPart center={56.35} color={graphite} ctx={ctx} height={0.9} partId="longmarch10b-second-stage" radius={r * 1.01} />
      <CylinderPart center={58.1} color={white} ctx={ctx} height={3.5} partId="longmarch10b-fairing" radius={fairingR} />
      <OgivePart center={61.425} color={white} ctx={ctx} height={3.15} partId="longmarch10b-fairing" radius={fairingR} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={chinaRed}
        ctx={ctx}
        height={26}
        partId="longmarch10b-livery"
        radius={r + 0.05}
        width={0.32}
        yMeters={20.5}
      />
      <RadialPanel
        angle={Math.PI * 1.08}
        color={chinaRed}
        ctx={ctx}
        height={17}
        partId="longmarch10b-livery"
        radius={r + 0.05}
        width={0.28}
        yMeters={22}
      />
      <RadialPanel
        angle={Math.PI * 1.54}
        color={chinaGold}
        ctx={ctx}
        height={2.3}
        partId="longmarch10b-fairing"
        radius={fairingR + 0.06}
        width={0.42}
        yMeters={58.25}
      />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="longmarch10b-core" radius={r * 1.006} step={5.2} to={39} />
      {identityTexture && (
        <SurfaceDecal
          angle={Math.PI * 0.18}
          center={27.2}
          ctx={ctx}
          height={1.2}
          partId="longmarch10b-livery"
          radius={r + 0.045}
          texture={identityTexture}
          width={4}
        />
      )}
      {dragonTexture && (
        <SurfaceDecal
          angle={Math.PI * 0.18}
          center={50.4}
          ctx={ctx}
          height={4.8}
          partId="longmarch10b-livery"
          radius={r + 0.045}
          texture={dragonTexture}
          width={3.15}
        />
      )}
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
            yMeters={38.25}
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
            yMeters={35.65}
          />
        </group>
      ))}
      <EngineCluster center={-0.2} ctx={ctx} layout="seven" partId="longmarch10b-engines" radius={0.46} ringRadius={1.16} />
      <Nozzle center={44.2} color={darkSteel} ctx={ctx} height={0.85} partId="longmarch10b-second-stage" radius={0.54} ringRadius={0} />
    </>
  )
}
