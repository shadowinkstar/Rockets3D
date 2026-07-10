import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, Group, MathUtils, SRGBColorSpace } from 'three'
import type { ModelContext } from '../primitives'
import {
  BoxPart,
  CylindricalDecal,
  CylinderPart,
  EngineCluster,
  Nozzle,
  OgivePart,
  PartMesh,
  RingBands,
  darkSteel,
  graphite,
  m,
  radial,
  white,
  y,
} from '../primitives'

type LiveryTextureKind = 'dragon' | 'identity' | 'wordmark'

function useLiveryTexture(kind: LiveryTextureKind) {
  const texture = useMemo(() => {
    if (typeof document === 'undefined') return null

    const canvas = document.createElement('canvas')
    canvas.width = kind === 'identity' ? 800 : kind === 'wordmark' ? 220 : 1500
    canvas.height = kind === 'identity' ? 400 : kind === 'wordmark' ? 1600 : 1000
    const context = canvas.getContext('2d')
    if (!context) return null

    context.clearRect(0, 0, canvas.width, canvas.height)

    if (kind === 'identity') {
      context.strokeStyle = '#26333c'
      context.lineWidth = 24
      context.beginPath()
      context.arc(220, 210, 122, 0, Math.PI * 2)
      context.stroke()
      context.fillStyle = '#26333c'
      context.beginPath()
      context.moveTo(138, 258)
      context.lineTo(258, 94)
      context.lineTo(305, 284)
      context.closePath()
      context.fill()
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.strokeStyle = '#d9232e'
      context.lineWidth = 44
      context.beginPath()
      context.moveTo(440, 308)
      context.bezierCurveTo(492, 64, 748, 68, 732, 206)
      context.bezierCurveTo(723, 296, 600, 316, 554, 230)
      context.stroke()
      context.strokeStyle = '#26333c'
      context.lineWidth = 18
      context.beginPath()
      context.arc(585, 208, 112, Math.PI * 1.02, Math.PI * 1.92)
      context.stroke()
    } else if (kind === 'wordmark') {
      context.fillStyle = '#26333c'
      context.font = '700 180px "Microsoft YaHei", "Noto Sans CJK SC", sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      ;['中', '国', '航', '天'].forEach((character, index) => {
        context.fillText(character, canvas.width / 2, 230 + index * 380)
      })
    } else {
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.strokeStyle = '#d3232a'
      context.lineWidth = 104
      context.beginPath()
      context.arc(750, 500, 240, Math.PI * 1.18, Math.PI * 2.86)
      context.stroke()
      context.fillStyle = '#d3232a'
      context.beginPath()
      context.moveTo(550, 280)
      context.lineTo(696, 146)
      context.lineTo(804, 275)
      context.lineTo(690, 342)
      context.closePath()
      context.fill()
      context.beginPath()
      context.moveTo(655, 214)
      context.lineTo(666, 88)
      context.lineTo(730, 190)
      context.closePath()
      context.fill()
      context.beginPath()
      context.arc(728, 250, 15, 0, Math.PI * 2)
      context.fill()
    }

    const result = new CanvasTexture(canvas)
    result.colorSpace = SRGBColorSpace
    result.needsUpdate = true
    return result
  }, [kind])

  useEffect(() => () => texture?.dispose(), [texture])
  return texture
}

function useFoldingGroup(
  ctx: ModelContext,
  partId: 'longmarch10b-gridfins' | 'longmarch10b-recovery-hooks',
) {
  const groupRef = useRef<Group>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const folded = ctx.selectedPartId === partId
    const targetRotation = folded ? Math.PI / 2 : 0
    groupRef.current.rotation.z = MathUtils.damp(
      groupRef.current.rotation.z,
      targetRotation,
      9,
      delta,
    )
  })

  return groupRef
}

function GridFin({ angle, ctx, radius }: { angle: number; ctx: ModelContext; radius: number }) {
  const center = 39.15
  const groupRef = useFoldingGroup(ctx, 'longmarch10b-gridfins')
  const explodedRadius = radius + 0.05 + (ctx.exploded ? 0.5 : 0)
  const diagonalSegments: Array<[[number, number], [number, number]]> = [
    [[0, -0.56], [1.6, 0.56]],
    [[0, -0.18], [1.05, 0.56]],
    [[0.55, -0.56], [1.6, 0.18]],
    [[0, 0.56], [1.6, -0.56]],
    [[0, 0.18], [1.05, -0.56]],
    [[0.55, 0.56], [1.6, -0.18]],
  ]

  return (
    <group
      position={radial(angle, m(explodedRadius), y(ctx, center))}
      rotation={[0, -angle, 0]}
    >
      <group ref={groupRef}>
      {[-0.56, 0.56].map((tangentOffset) => (
        <BoxPart
          color={darkSteel}
          ctx={ctx}
          depth={0.12}
          height={0.09}
          key={`grid-fin-rail-${angle}-${tangentOffset}`}
          partId="longmarch10b-gridfins"
          position={[m(0.8), 0, m(tangentOffset)]}
          width={1.6}
        />
      ))}
      {[0, 1.6].map((radialOffset) => (
        <BoxPart
          color={graphite}
          ctx={ctx}
          depth={1.2}
          height={0.09}
          key={`grid-fin-rib-${angle}-${radialOffset}`}
          partId="longmarch10b-gridfins"
          position={[m(radialOffset), 0, 0]}
          width={0.09}
        />
      ))}
      {diagonalSegments.map(([start, end], index) => {
        const deltaX = end[0] - start[0]
        const deltaZ = end[1] - start[1]
        const length = Math.hypot(deltaX, deltaZ)

        return (
          <BoxPart
            color={graphite}
            ctx={ctx}
            depth={0.09}
            height={0.09}
            key={`grid-fin-diamond-${angle}-${index}`}
            partId="longmarch10b-gridfins"
            position={[m((start[0] + end[0]) / 2), 0, m((start[1] + end[1]) / 2)]}
            rotation={[0, -Math.atan2(deltaZ, deltaX), 0]}
            width={length}
          />
        )
      })}
      </group>
    </group>
  )
}

function RecoveryHook({ angle, ctx, radius }: { angle: number; ctx: ModelContext; radius: number }) {
  const center = 37.45
  const groupRef = useFoldingGroup(ctx, 'longmarch10b-recovery-hooks')
  const explodedRadius = radius + 0.05 + (ctx.exploded ? 0.5 : 0)

  return (
    <group
      position={radial(angle, m(explodedRadius), y(ctx, center))}
      rotation={[0, -angle, 0]}
    >
      <group ref={groupRef}>
      <BoxPart
        color={darkSteel}
        ctx={ctx}
        depth={0.3}
        height={0.4}
        partId="longmarch10b-recovery-hooks"
        position={[m(0.16), 0, 0]}
        width={0.32}
      />
      <BoxPart
        color={graphite}
        ctx={ctx}
        depth={0.23}
        height={0.15}
        partId="longmarch10b-recovery-hooks"
        position={[m(1.0), 0, 0]}
        width={1.52}
      />
      <PartMesh
        color={graphite}
        ctx={ctx}
        metalness={0.52}
        partId="longmarch10b-recovery-hooks"
        position={[m(1.84), m(0.05), 0]}
        roughness={0.24}
      >
        <torusGeometry args={[m(0.33), m(0.07), 8, 20, Math.PI * 1.35]} />
      </PartMesh>
      </group>
    </group>
  )
}

export function LongMarch10B({ ctx }: { ctx: ModelContext }) {
  const r = 2.5
  const fairingR = 2.5
  const identityTexture = useLiveryTexture('identity')
  const dragonTexture = useLiveryTexture('dragon')
  const wordmarkTexture = useLiveryTexture('wordmark')
  const gridFinAngles = Array.from({ length: 4 }, (_, index) => index * (Math.PI / 2))
  const recoveryHookAngles = gridFinAngles.map((angle) => angle + Math.PI / 4)

  return (
    <>
      <CylinderPart center={20.75} color={white} ctx={ctx} height={41.5} partId="longmarch10b-core" radius={r} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch10b-core" radius={r * 1.03} />
      <CylinderPart center={42.6} color={graphite} ctx={ctx} height={2.2} partId="longmarch10b-interstage" radius={r * 1.02} />
      <CylinderPart center={50} color={white} ctx={ctx} height={12.6} partId="longmarch10b-second-stage" radius={r} />
      <CylinderPart center={56.35} color={graphite} ctx={ctx} height={0.9} partId="longmarch10b-second-stage" radius={r * 1.01} />
      <CylinderPart center={57.125} color={white} ctx={ctx} height={1.55} partId="longmarch10b-fairing" radius={fairingR} />
      <OgivePart center={60.45} color={white} ctx={ctx} height={5.1} partId="longmarch10b-fairing" radius={fairingR} />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="longmarch10b-core" radius={r * 1.006} step={5.2} to={39} />
      {identityTexture && (
        <CylindricalDecal
          angle={Math.PI * 0.26}
          center={36.5}
          ctx={ctx}
          height={1.35}
          partId="longmarch10b-livery"
          radius={r + 0.03}
          texture={identityTexture}
          thetaLength={1.08}
        />
      )}
      {wordmarkTexture && (
        <CylindricalDecal
          angle={Math.PI * 0.26}
          center={19.4}
          ctx={ctx}
          height={19.2}
          partId="longmarch10b-livery"
          radius={r + 0.03}
          texture={wordmarkTexture}
          thetaLength={0.92}
        />
      )}
      {dragonTexture && (
        <CylindricalDecal
          angle={Math.PI * 0.26}
          center={50.1}
          ctx={ctx}
          height={4.6}
          partId="longmarch10b-livery"
          radius={r + 0.03}
          texture={dragonTexture}
          thetaLength={Math.PI * 0.86}
        />
      )}
      {gridFinAngles.map((angle) => (
        <GridFin angle={angle} ctx={ctx} key={`longmarch10b-grid-fin-${angle}`} radius={r} />
      ))}
      {recoveryHookAngles.map((angle) => (
        <RecoveryHook angle={angle} ctx={ctx} key={`longmarch10b-recovery-hook-${angle}`} radius={r} />
      ))}
      <EngineCluster center={-0.2} ctx={ctx} layout="seven" partId="longmarch10b-engines" radius={0.46} ringRadius={1.16} />
      <Nozzle center={44.2} color={darkSteel} ctx={ctx} height={0.85} partId="longmarch10b-second-stage" radius={0.54} ringRadius={0} />
    </>
  )
}
