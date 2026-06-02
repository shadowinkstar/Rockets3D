import type { ThreeEvent } from '@react-three/fiber'
import { memo, type ReactNode, useMemo } from 'react'
import { DoubleSide, Shape, type Side } from 'three'
import type { PartId, RocketDefinition } from '../types'

export const MODEL_SCALE = 0.065

type Vec3 = [number, number, number]

interface RocketModelProps {
  exploded: boolean
  globalMuted?: boolean
  hoveredPartId: PartId | null
  interactive?: boolean
  scaleMultiplier?: number
  selectedPartId: PartId | null
  showLivery: boolean
  rocket: RocketDefinition
  onHoverPart: (partId: PartId | null) => void
  onSelectPart: (partId: PartId | null) => void
}

interface ModelContext extends RocketModelProps {
  height: number
}

interface PartMeshProps {
  children: ReactNode
  color: string
  ctx: ModelContext
  depthTest?: boolean
  emissive?: string
  explodeOffset?: Vec3
  metalness?: number
  opacity?: number
  partId: PartId
  position?: Vec3
  roughness?: number
  rotation?: Vec3
  scale?: Vec3
  side?: Side
}

const white = '#f4f2e8'
const offWhite = '#d9ded8'
const black = '#111412'
const carbon = '#181c1c'
const steel = '#b9c1bd'
const darkSteel = '#3b4342'
const graphite = '#222827'
const blue = '#2770d6'
const orangeFoam = '#c7692d'
const chinaRed = '#d3232a'
const chinaGold = '#f3c74e'
const landspaceBlue = '#1d63d8'

function m(value: number) {
  return value * MODEL_SCALE
}

function y(ctx: ModelContext, centerFromBaseM: number) {
  return m(centerFromBaseM - ctx.height / 2)
}

function addVec(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

function radial(angle: number, radius: number, yValue: number): Vec3 {
  return [Math.cos(angle) * radius, yValue, Math.sin(angle) * radius]
}

function axialOffset(ctx: ModelContext, partId: PartId, radialAngle?: number): Vec3 {
  if (!ctx.exploded) return [0, 0, 0]

  let offset: Vec3 = [0, 0, 0]
  if (
    partId.includes('fairing') ||
    partId.includes('orion') ||
    partId.includes('ship')
  ) {
    offset = [0, 0.78, 0]
  }

  if (
    partId.includes('second') ||
    partId.includes('upper') ||
    partId.includes('centaur')
  ) {
    offset = [0, 0.46, 0]
  }

  if (
    partId.includes('first') ||
    partId.includes('booster') ||
    partId.includes('core')
  ) {
    offset = [0, -0.36, 0]
  }

  if (partId.includes('engine')) offset = [0, -0.86, 0]
  if (partId.includes('interstage')) offset = [0, 0.2, 0]

  if (typeof radialAngle === 'number') {
    offset[0] += Math.cos(radialAngle) * 0.5
    offset[2] += Math.sin(radialAngle) * 0.5
  }

  return offset
}

function PartMesh({
  children,
  color,
  ctx,
  depthTest = true,
  emissive,
  explodeOffset = [0, 0, 0],
  metalness = 0.15,
  opacity = 1,
  partId,
  position = [0, 0, 0],
  roughness = 0.45,
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  side,
}: PartMeshProps) {
  const isSelected = ctx.selectedPartId === partId
  const isHovered = ctx.hoveredPartId === partId
  const isActive = isSelected || isHovered
  const isDimmed = Boolean(
    (ctx.selectedPartId && !isSelected && !isHovered) || ctx.globalMuted,
  )
  const dimFactor = ctx.globalMuted ? 0.34 : 0.62
  const resolvedOpacity = Math.max(0.18, opacity * (isDimmed ? dimFactor : 1))
  const structuralColor = metalness > 0.35 ? '#4a5350' : '#8b948f'
  const baseColor = ctx.showLivery ? color : structuralColor
  const resolvedColor = isActive ? '#9cffc7' : baseColor

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    if (!ctx.interactive) return
    event.stopPropagation()
    ctx.onSelectPart(isSelected ? null : partId)
  }

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    if (!ctx.interactive) return
    event.stopPropagation()
    ctx.onHoverPart(partId)
  }

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    if (!ctx.interactive) return
    event.stopPropagation()
    ctx.onHoverPart(null)
  }

  return (
    <mesh
      castShadow
      receiveShadow
      position={addVec(position, explodeOffset)}
      rotation={rotation}
      scale={scale}
      onClick={handleClick}
      onPointerOut={handlePointerOut}
      onPointerOver={handlePointerOver}
    >
      {children}
      <meshStandardMaterial
        color={resolvedColor}
        depthTest={depthTest}
        emissive={isActive ? '#4affaf' : emissive ?? '#000000'}
        emissiveIntensity={isActive ? 0.35 : 0.02}
        metalness={isActive ? Math.min(0.85, metalness + 0.25) : metalness}
        opacity={resolvedOpacity}
        roughness={roughness}
        side={side}
        transparent={resolvedOpacity < 0.99}
      />
    </mesh>
  )
}

function CylinderPart({
  angle,
  center,
  color,
  ctx,
  height,
  opacity,
  partId,
  radius,
  radiusTop = radius,
  radialOffset = 0,
  roughness,
  segments = 96,
}: {
  angle?: number
  center: number
  color: string
  ctx: ModelContext
  height: number
  opacity?: number
  partId: PartId
  radius: number
  radiusTop?: number
  radialOffset?: number
  roughness?: number
  segments?: number
}) {
  const position =
    typeof angle === 'number'
      ? radial(angle, m(radialOffset), y(ctx, center))
      : ([0, y(ctx, center), 0] as Vec3)

  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId, angle)}
      opacity={opacity}
      partId={partId}
      position={position}
      roughness={roughness}
    >
      <cylinderGeometry
        args={[m(radiusTop), m(radius), m(height), segments, 1, false]}
      />
    </PartMesh>
  )
}

function ConePart({
  angle,
  center,
  color,
  ctx,
  height,
  partId,
  radius,
  radialOffset = 0,
  segments = 96,
}: {
  angle?: number
  center: number
  color: string
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  radialOffset?: number
  segments?: number
}) {
  const position =
    typeof angle === 'number'
      ? radial(angle, m(radialOffset), y(ctx, center))
      : ([0, y(ctx, center), 0] as Vec3)

  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId, angle)}
      partId={partId}
      position={position}
      roughness={0.38}
    >
      <coneGeometry args={[m(radius), m(height), segments, 1, false]} />
    </PartMesh>
  )
}

function CylinderSegmentPart({
  center,
  color,
  ctx,
  height,
  opacity,
  partId,
  radius,
  radiusTop = radius,
  roughness = 0.42,
  segments = 72,
  thetaLength,
  thetaStart,
}: {
  center: number
  color: string
  ctx: ModelContext
  height: number
  opacity?: number
  partId: PartId
  radius: number
  radiusTop?: number
  roughness?: number
  segments?: number
  thetaLength: number
  thetaStart: number
}) {
  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId)}
      opacity={opacity}
      partId={partId}
      position={[0, y(ctx, center), 0]}
      roughness={roughness}
    >
      <cylinderGeometry
        args={[
          m(radiusTop),
          m(radius),
          m(height),
          segments,
          1,
          true,
          thetaStart,
          thetaLength,
        ]}
      />
    </PartMesh>
  )
}

function ConeSegmentPart({
  center,
  color,
  ctx,
  height,
  partId,
  radius,
  roughness = 0.42,
  segments = 72,
  thetaLength,
  thetaStart,
}: {
  center: number
  color: string
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  roughness?: number
  segments?: number
  thetaLength: number
  thetaStart: number
}) {
  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId)}
      partId={partId}
      position={[0, y(ctx, center), 0]}
      roughness={roughness}
    >
      <coneGeometry
        args={[m(radius), m(height), segments, 1, true, thetaStart, thetaLength]}
      />
    </PartMesh>
  )
}

function BoxPart({
  angle,
  color,
  ctx,
  depth,
  height,
  partId,
  position,
  radialExplode = false,
  rotation = [0, 0, 0],
  width,
}: {
  angle?: number
  color: string
  ctx: ModelContext
  depth: number
  height: number
  partId: PartId
  position: Vec3
  radialExplode?: boolean
  rotation?: Vec3
  width: number
}) {
  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId, radialExplode ? angle : undefined)}
      partId={partId}
      position={position}
      rotation={rotation}
      roughness={0.5}
    >
      <boxGeometry args={[m(width), m(height), m(depth)]} />
    </PartMesh>
  )
}

function Nozzle({
  angle = 0,
  center,
  color = graphite,
  ctx,
  height,
  partId,
  radius,
  ringRadius,
}: {
  angle?: number
  center: number
  color?: string
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  ringRadius: number
}) {
  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId)}
      metalness={0.45}
      partId={partId}
      position={radial(angle, m(ringRadius), y(ctx, center))}
      roughness={0.28}
    >
      <cylinderGeometry
        args={[m(radius * 0.48), m(radius), m(height), 36, 1, false]}
      />
    </PartMesh>
  )
}

function EngineCluster({
  center,
  color,
  ctx,
  layout,
  partId,
  radius,
  ringRadius,
}: {
  center: number
  color?: string
  ctx: ModelContext
  layout: 'two' | 'four' | 'six' | 'seven' | 'nine' | 'thirtyThree'
  partId: PartId
  radius: number
  ringRadius: number
}) {
  const engines: { angle: number; ring: number }[] = []

  if (layout === 'two') {
    engines.push({ angle: 0, ring: ringRadius * 0.45 })
    engines.push({ angle: Math.PI, ring: ringRadius * 0.45 })
  }

  if (layout === 'four') {
    for (let i = 0; i < 4; i += 1) engines.push({ angle: i * (Math.PI / 2), ring: ringRadius })
  }

  if (layout === 'six') {
    for (let i = 0; i < 6; i += 1) engines.push({ angle: i * (Math.PI / 3), ring: ringRadius })
  }

  if (layout === 'seven') {
    engines.push({ angle: 0, ring: 0 })
    for (let i = 0; i < 6; i += 1) engines.push({ angle: i * (Math.PI / 3), ring: ringRadius })
  }

  if (layout === 'nine') {
    engines.push({ angle: 0, ring: 0 })
    for (let i = 0; i < 8; i += 1) engines.push({ angle: i * (Math.PI / 4), ring: ringRadius })
  }

  if (layout === 'thirtyThree') {
    engines.push({ angle: 0, ring: 0 })
    for (let i = 0; i < 8; i += 1) engines.push({ angle: i * (Math.PI / 4), ring: ringRadius * 0.46 })
    for (let i = 0; i < 24; i += 1) engines.push({ angle: i * (Math.PI / 12), ring: ringRadius })
  }

  return (
    <>
      {engines.map((engine, index) => (
        <Nozzle
          angle={engine.angle}
          center={center}
          color={color}
          ctx={ctx}
          height={1.25}
          key={`${partId}-${index}`}
          partId={partId}
          radius={radius}
          ringRadius={engine.ring}
        />
      ))}
    </>
  )
}

function RadialPanel({
  angle,
  color,
  ctx,
  height,
  partId,
  radius,
  tilt = 0,
  width,
  yMeters,
}: {
  angle: number
  color: string
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  tilt?: number
  width: number
  yMeters: number
}) {
  return (
    <BoxPart
      angle={angle}
      color={color}
      ctx={ctx}
      depth={0.18}
      height={height}
      partId={partId}
      position={radial(angle, m(radius), y(ctx, yMeters))}
      radialExplode
      rotation={[0, -angle, tilt]}
      width={width}
    />
  )
}

function FoldedLandingLeg({
  angle,
  bottomWidth,
  center,
  color,
  ctx,
  height,
  partId,
  radius,
  thickness = 0.08,
  tilt = 0,
}: {
  angle: number
  bottomWidth: number
  center: number
  color: string
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  thickness?: number
  tilt?: number
}) {
  const outline = useMemo(() => {
    const shape = new Shape()
    shape.moveTo(0, m(height / 2))
    shape.lineTo(m(bottomWidth / 2), m(-height / 2))
    shape.lineTo(m(-bottomWidth / 2), m(-height / 2))
    shape.closePath()
    return shape
  }, [bottomWidth, height])

  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId, angle)}
      partId={partId}
      position={radial(angle, m(radius), y(ctx, center))}
      rotation={[0, Math.PI / 2 - angle, tilt]}
      roughness={0.5}
      side={DoubleSide}
    >
      <extrudeGeometry
        args={[outline, { bevelEnabled: false, depth: m(thickness) }]}
      />
    </PartMesh>
  )
}

function RingBands({
  color,
  ctx,
  from,
  partId,
  radius,
  step,
  to,
}: {
  color: string
  ctx: ModelContext
  from: number
  partId: PartId
  radius: number
  step: number
  to: number
}) {
  const bands: number[] = []
  for (let value = from; value < to; value += step) bands.push(value)

  return (
    <>
      {bands.map((center) => (
        <CylinderPart
          center={center}
          color={color}
          ctx={ctx}
          height={0.08}
          key={`${partId}-band-${center}`}
          opacity={0.7}
          partId={partId}
          radius={radius}
          segments={96}
        />
      ))}
    </>
  )
}

function Falcon9({ ctx }: { ctx: ModelContext }) {
  const r = 1.85
  const fairingR = 2.6
  const legCount = 4
  const legAngles = Array.from(
    { length: legCount },
    (_, index) => index * ((Math.PI * 2) / legCount) + Math.PI / legCount,
  )
  const legHeight = 15.8
  const legBottomY = 0.35
  const legBaseWidth = ((Math.PI * 2 * r) / legCount) * 0.82

  return (
    <>
      <CylinderPart center={21} color={white} ctx={ctx} height={42} partId="falcon9-first-stage" radius={r} />
      <CylinderPart center={0.9} color={black} ctx={ctx} height={1.8} partId="falcon9-first-stage" radius={r * 1.03} />
      <CylinderPart center={42.7} color={black} ctx={ctx} height={3.4} partId="falcon9-interstage" radius={r * 1.02} />
      <CylinderPart center={50.3} color={white} ctx={ctx} height={11.8} partId="falcon9-second-stage" radius={r} />
      <CylinderPart center={56.4} color={offWhite} ctx={ctx} height={1.2} partId="falcon9-fairing" radius={r} radiusTop={fairingR} />
      <CylinderPart center={62.4} color={offWhite} ctx={ctx} height={10.8} partId="falcon9-fairing" radius={fairingR} />
      <ConePart center={68.9} color={offWhite} ctx={ctx} height={2.2} partId="falcon9-fairing" radius={fairingR} />
      <CylinderPart center={57.7} color={black} ctx={ctx} height={0.2} partId="falcon9-fairing" radius={fairingR * 1.01} />
      <BoxPart
        color={darkSteel}
        ctx={ctx}
        depth={0.18}
        height={36}
        partId="falcon9-first-stage"
        position={[m(r + 0.09), y(ctx, 22), 0]}
        width={0.22}
      />
      <RingBands color="#c9cdc6" ctx={ctx} from={4} partId="falcon9-first-stage" radius={r * 1.006} step={5} to={40} />
      {legAngles.map((angle) => (
        <group key={`falcon9-folded-leg-${angle}`}>
          <FoldedLandingLeg
            angle={angle}
            bottomWidth={legBaseWidth}
            center={legBottomY + legHeight / 2}
            color={graphite}
            ctx={ctx}
            height={legHeight}
            partId="falcon9-landinglegs"
            radius={r + 0.08}
            thickness={0.055}
            tilt={0.005}
          />
          <RadialPanel
            angle={angle}
            color={darkSteel}
            ctx={ctx}
            height={0.4}
            partId="falcon9-landinglegs"
            radius={r + 0.12}
            width={legBaseWidth * 0.68}
            yMeters={legBottomY + legHeight - 0.25}
          />
          <RadialPanel
            angle={angle}
            color={darkSteel}
            ctx={ctx}
            height={0.34}
            partId="falcon9-landinglegs"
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
          key={`grid-${angle}`}
          partId="falcon9-gridfins"
          radius={2.52}
          tilt={0.12}
          width={2.1}
          yMeters={38.6}
        />
      ))}
      <EngineCluster center={-0.18} ctx={ctx} layout="nine" partId="falcon9-engines" radius={0.38} ringRadius={1.0} />
    </>
  )
}

function Starship({ ctx }: { ctx: ModelContext }) {
  const r = 4.5
  const heatshieldStart = -0.68
  const heatshieldLength = 1.36
  const heatshieldRadius = r * 1.014
  const tileRows = Array.from({ length: 11 }, (_, index) => 75.5 + index * 3.35)
  const tileSeams = [-0.48, -0.24, 0, 0.24, 0.48]
  const flapAngles = [Math.PI * 0.32, Math.PI * 0.68]
  const gridAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5]

  return (
    <>
      <CylinderPart center={35.5} color={steel} ctx={ctx} height={71} partId="starship-booster" radius={r} roughness={0.2} />
      <CylinderPart center={1.6} color={graphite} ctx={ctx} height={3.2} partId="starship-booster" radius={r * 1.01} />
      <CylinderPart center={70.2} color={graphite} ctx={ctx} height={1.3} partId="starship-booster" radius={r * 1.01} />
      <RingBands color="#7e8783" ctx={ctx} from={5} partId="starship-booster" radius={r * 1.004} step={4} to={68} />
      {gridAngles.map((angle) => (
        <RadialPanel
          angle={angle}
          color={darkSteel}
          ctx={ctx}
          height={1.1}
          key={`grid-${angle}`}
          partId="starship-gridfins"
          radius={5.2}
          width={3.3}
          yMeters={63}
        />
      ))}
      <CylinderPart center={91} color={steel} ctx={ctx} height={38} partId="starship-ship" radius={r} roughness={0.18} />
      <ConePart center={114.5} color={steel} ctx={ctx} height={13} partId="starship-ship" radius={r} />
      <RingBands color="#8f9793" ctx={ctx} from={74} partId="starship-ship" radius={r * 1.004} step={3.5} to={108} />
      <CylinderSegmentPart
        center={91.4}
        color="#101312"
        ctx={ctx}
        height={36.8}
        partId="starship-heatshield"
        radius={heatshieldRadius}
        roughness={0.68}
        thetaLength={heatshieldLength}
        thetaStart={heatshieldStart}
      />
      <ConeSegmentPart
        center={113.8}
        color="#111413"
        ctx={ctx}
        height={10.4}
        partId="starship-heatshield"
        radius={heatshieldRadius}
        roughness={0.7}
        thetaLength={heatshieldLength * 0.82}
        thetaStart={heatshieldStart + heatshieldLength * 0.09}
      />
      {tileRows.map((center) => (
        <CylinderSegmentPart
          center={center}
          color="#2a302d"
          ctx={ctx}
          height={0.08}
          key={`starship-tile-row-${center}`}
          opacity={0.9}
          partId="starship-heatshield"
          radius={r * 1.018}
          roughness={0.82}
          segments={48}
          thetaLength={heatshieldLength}
          thetaStart={heatshieldStart}
        />
      ))}
      {tileSeams.map((theta) => (
        <CylinderSegmentPart
          center={91.3}
          color="#252b28"
          ctx={ctx}
          height={34.8}
          key={`starship-tile-seam-${theta}`}
          opacity={0.86}
          partId="starship-heatshield"
          radius={r * 1.02}
          roughness={0.86}
          segments={12}
          thetaLength={0.012}
          thetaStart={theta}
        />
      ))}
      {flapAngles.map((angle) => (
        <RadialPanel
          angle={angle}
          color={darkSteel}
          ctx={ctx}
          height={10.8}
          key={`aft-flap-${angle}`}
          partId="starship-flaps"
          radius={5.42}
          tilt={0.16}
          width={2.1}
          yMeters={79.2}
        />
      ))}
      {flapAngles.map((angle) => (
        <RadialPanel
          angle={angle}
          color={darkSteel}
          ctx={ctx}
          height={7.8}
          key={`fwd-flap-${angle}`}
          partId="starship-flaps"
          radius={5.28}
          tilt={-0.2}
          width={1.55}
          yMeters={109.8}
        />
      ))}
      <EngineCluster center={-0.2} ctx={ctx} layout="thirtyThree" partId="starship-engines" radius={0.34} ringRadius={3.55} />
      <EngineCluster center={70.1} color={darkSteel} ctx={ctx} layout="six" partId="starship-ship" radius={0.28} ringRadius={1.3} />
    </>
  )
}

function Electron({ ctx }: { ctx: ModelContext }) {
  const r = 0.6

  return (
    <>
      <CylinderPart center={5.9} color={carbon} ctx={ctx} height={11.8} partId="electron-carbon-body" radius={r} roughness={0.32} />
      <CylinderPart center={0.6} color={graphite} ctx={ctx} height={1.1} partId="electron-carbon-body" radius={r * 1.03} />
      <CylinderPart center={12.9} color={offWhite} ctx={ctx} height={2.2} partId="electron-second-stage" radius={r * 0.94} />
      <CylinderPart center={15.4} color={white} ctx={ctx} height={2.5} partId="electron-fairing" radius={r} />
      <ConePart center={17.45} color={white} ctx={ctx} height={1.1} partId="electron-fairing" radius={r} />
      <BoxPart
        color={white}
        ctx={ctx}
        depth={0.06}
        height={7.5}
        partId="electron-carbon-body"
        position={[m(r + 0.04), y(ctx, 7.2), 0]}
        width={0.08}
      />
      <EngineCluster center={-0.08} ctx={ctx} layout="nine" partId="electron-engines" radius={0.09} ringRadius={0.34} />
    </>
  )
}

function NewGlenn({ ctx }: { ctx: ModelContext }) {
  const r = 3.5
  const legCount = 6
  const angles = Array.from(
    { length: legCount },
    (_, index) => index * ((Math.PI * 2) / legCount) + Math.PI / legCount,
  )
  const legHeight = 16.4
  const legBottomY = 0.45
  const legBaseWidth = ((Math.PI * 2 * r) / legCount) * 0.62

  return (
    <>
      <CylinderPart center={30} color={white} ctx={ctx} height={60} partId="newglenn-first-stage" radius={r} />
      <CylinderPart center={2.2} color={blue} ctx={ctx} height={3.8} partId="newglenn-first-stage" radius={r * 1.01} />
      <CylinderPart center={58.8} color={graphite} ctx={ctx} height={1.2} partId="newglenn-first-stage" radius={r * 1.01} />
      <CylinderPart center={70} color={offWhite} ctx={ctx} height={20} partId="newglenn-second-stage" radius={r * 0.98} />
      <CylinderPart center={84.6} color={white} ctx={ctx} height={9.2} partId="newglenn-fairing" radius={r} />
      <ConePart center={93.8} color={white} ctx={ctx} height={8.4} partId="newglenn-fairing" radius={r} />
      <CylinderPart center={80.1} color={blue} ctx={ctx} height={0.55} partId="newglenn-fairing" radius={r * 1.01} />
      {angles.map((angle) => (
        <group key={`newglenn-folded-leg-${angle}`}>
          <FoldedLandingLeg
            angle={angle}
            bottomWidth={legBaseWidth}
            center={legBottomY + legHeight / 2}
            color={darkSteel}
            ctx={ctx}
            height={legHeight}
            partId="newglenn-landinglegs"
            radius={r + 0.1}
            thickness={0.08}
            tilt={0.012}
          />
          <RadialPanel
            angle={angle}
            color={blue}
            ctx={ctx}
            height={0.52}
            partId="newglenn-landinglegs"
            radius={r + 0.16}
            width={legBaseWidth * 0.64}
            yMeters={legBottomY + legHeight - 0.25}
          />
          <RadialPanel
            angle={angle}
            color={darkSteel}
            ctx={ctx}
            height={0.42}
            partId="newglenn-landinglegs"
            radius={r + 0.2}
            width={legBaseWidth}
            yMeters={legBottomY}
          />
        </group>
      ))}
      <EngineCluster center={-0.25} ctx={ctx} layout="seven" partId="newglenn-engines" radius={0.52} ringRadius={1.85} />
    </>
  )
}

function Ariane64({ ctx }: { ctx: ModelContext }) {
  const coreR = 2.7
  const boosterR = 1.35
  const boosterAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5]

  return (
    <>
      <CylinderPart center={18.7} color={white} ctx={ctx} height={37.4} partId="ariane-core" radius={coreR} />
      <CylinderPart center={1.2} color={graphite} ctx={ctx} height={2.2} partId="ariane-core" radius={coreR * 1.01} />
      <CylinderPart center={38.2} color={black} ctx={ctx} height={1.2} partId="ariane-upper" radius={coreR * 0.98} />
      <CylinderPart center={44.4} color={offWhite} ctx={ctx} height={11.2} partId="ariane-upper" radius={coreR * 0.92} />
      <CylinderPart center={52.5} color={white} ctx={ctx} height={10.5} partId="ariane-fairing" radius={coreR} />
      <ConePart center={59.0} color={white} ctx={ctx} height={2.5} partId="ariane-fairing" radius={coreR} />
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={17.8}
          color={offWhite}
          ctx={ctx}
          height={35.6}
          key={`booster-${angle}`}
          partId="ariane-boosters"
          radialOffset={coreR + boosterR + 0.08}
          radius={boosterR}
          radiusTop={boosterR * 0.82}
        />
      ))}
      {boosterAngles.map((angle) => (
        <ConePart
          angle={angle}
          center={36.7}
          color={offWhite}
          ctx={ctx}
          height={2.4}
          key={`booster-nose-${angle}`}
          partId="ariane-boosters"
          radialOffset={coreR + boosterR + 0.08}
          radius={boosterR * 0.82}
        />
      ))}
      {boosterAngles.map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.16}
          ctx={ctx}
          height={1.0}
          key={`booster-nozzle-${angle}`}
          partId="ariane-engines"
          radius={0.42}
          ringRadius={coreR + boosterR + 0.08}
        />
      ))}
      <Nozzle center={-0.28} ctx={ctx} height={1.3} partId="ariane-engines" radius={0.58} ringRadius={0} />
    </>
  )
}

function Sls({ ctx }: { ctx: ModelContext }) {
  const coreR = 4.2
  const boosterR = 1.75
  const boosterOffset = coreR + boosterR + 0.25

  return (
    <>
      <CylinderPart center={32.4} color={orangeFoam} ctx={ctx} height={64.8} partId="sls-core" radius={coreR} roughness={0.62} />
      <CylinderPart center={3.3} color={graphite} ctx={ctx} height={2.6} partId="sls-core" radius={coreR * 1.01} />
      <CylinderPart center={66.7} color={offWhite} ctx={ctx} height={5.2} partId="sls-upper" radius={coreR * 0.82} radiusTop={2.4} />
      <CylinderPart center={73.2} color={white} ctx={ctx} height={8.0} partId="sls-upper" radius={2.05} />
      <ConePart center={80.6} color={white} ctx={ctx} height={6.6} partId="sls-upper" radius={2.05} />
      <CylinderPart center={86.3} color={offWhite} ctx={ctx} height={3.8} partId="sls-orion" radius={1.42} radiusTop={1.02} />
      <CylinderPart center={89.6} color={white} ctx={ctx} height={2.8} partId="sls-orion" radius={1.02} radiusTop={0.48} />
      <ConePart center={92.0} color={offWhite} ctx={ctx} height={1.5} partId="sls-orion" radius={0.5} />
      <CylinderPart center={93.0} color={offWhite} ctx={ctx} height={0.6} partId="sls-orion" radius={0.28} radiusTop={0.16} segments={32} />
      <CylinderPart center={95.35} color={offWhite} ctx={ctx} height={4.9} partId="sls-orion" radius={0.055} segments={16} />
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle) => (
        <BoxPart
          angle={angle}
          color={offWhite}
          ctx={ctx}
          depth={0.055}
          height={4.55}
          key={`sls-las-strut-${angle}`}
          partId="sls-orion"
          position={radial(angle, m(0.22), y(ctx, 95.2))}
          radialExplode
          rotation={[0, -angle, 0]}
          width={0.055}
        />
      ))}
      <CylinderPart center={97.05} color={offWhite} ctx={ctx} height={1.05} partId="sls-orion" radius={0.26} radiusTop={0.16} segments={24} />
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle) => (
        <RadialPanel
          angle={angle}
          color={graphite}
          ctx={ctx}
          height={0.16}
          key={`sls-abort-nozzle-${angle}`}
          partId="sls-orion"
          radius={0.46}
          width={0.72}
          yMeters={96.9}
        />
      ))}
      {[0, Math.PI].map((angle) => (
        <CylinderPart
          angle={angle}
          center={26.9}
          color={white}
          ctx={ctx}
          height={53.8}
          key={`srb-${angle}`}
          partId="sls-boosters"
          radialOffset={boosterOffset}
          radius={boosterR}
          radiusTop={boosterR}
        />
      ))}
      {[0, Math.PI].map((angle) => (
        <ConePart
          angle={angle}
          center={55.5}
          color={white}
          ctx={ctx}
          height={3.0}
          key={`srb-nose-${angle}`}
          partId="sls-boosters"
          radialOffset={boosterOffset}
          radius={boosterR}
        />
      ))}
      {[0, Math.PI].map((angle) =>
        [9, 18, 31, 43].map((center) => (
          <CylinderPart
            angle={angle}
            center={center}
            color={black}
            ctx={ctx}
            height={0.5}
            key={`srb-band-${angle}-${center}`}
            opacity={0.88}
            partId="sls-boosters"
            radialOffset={boosterOffset}
            radius={boosterR * 1.01}
          />
        )),
      )}
      <EngineCluster center={-0.22} ctx={ctx} layout="four" partId="sls-engines" radius={0.58} ringRadius={1.55} />
      {[0, Math.PI].map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.15}
          ctx={ctx}
          height={1.2}
          key={`srb-nozzle-${angle}`}
          partId="sls-engines"
          radius={0.62}
          ringRadius={boosterOffset}
        />
      ))}
    </>
  )
}

function Vulcan({ ctx }: { ctx: ModelContext }) {
  const coreR = 2.7
  const boosterR = 0.82
  const boosterAngles = Array.from({ length: 6 }, (_, index) => index * (Math.PI / 3))

  return (
    <>
      <CylinderPart center={15.6} color={white} ctx={ctx} height={31.2} partId="vulcan-core" radius={coreR} />
      <CylinderPart center={3.2} color={blue} ctx={ctx} height={5.2} partId="vulcan-core" radius={coreR * 1.01} />
      <CylinderPart center={33.8} color={offWhite} ctx={ctx} height={6.8} partId="vulcan-centaur" radius={coreR * 0.86} />
      <CylinderPart center={43.0} color={white} ctx={ctx} height={11.5} partId="vulcan-fairing" radius={coreR} />
      <ConePart center={55.4} color={white} ctx={ctx} height={13.0} partId="vulcan-fairing" radius={coreR} />
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={13.2}
          color={offWhite}
          ctx={ctx}
          height={26.4}
          key={`vulcan-booster-${angle}`}
          partId="vulcan-boosters"
          radialOffset={coreR + boosterR + 0.08}
          radius={boosterR}
          radiusTop={boosterR * 0.82}
        />
      ))}
      {boosterAngles.map((angle) => (
        <ConePart
          angle={angle}
          center={27.0}
          color={offWhite}
          ctx={ctx}
          height={1.6}
          key={`vulcan-booster-nose-${angle}`}
          partId="vulcan-boosters"
          radialOffset={coreR + boosterR + 0.08}
          radius={boosterR * 0.82}
        />
      ))}
      <EngineCluster center={-0.2} ctx={ctx} layout="two" partId="vulcan-engines" radius={0.46} ringRadius={1.35} />
      {boosterAngles.map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.08}
          ctx={ctx}
          height={0.85}
          key={`vulcan-gem-nozzle-${angle}`}
          partId="vulcan-engines"
          radius={0.25}
          ringRadius={coreR + boosterR + 0.08}
        />
      ))}
    </>
  )
}

function LongMarch5({ ctx }: { ctx: ModelContext }) {
  const coreR = 2.5
  const boosterR = 1.675
  const boosterOffset = coreR + boosterR + 0.14
  const boosterAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5]

  return (
    <>
      <CylinderPart center={17.8} color={white} ctx={ctx} height={35.6} partId="longmarch5-core" radius={coreR} />
      <CylinderPart center={1.2} color={graphite} ctx={ctx} height={2.4} partId="longmarch5-core" radius={coreR * 1.02} />
      <CylinderPart center={35.8} color={chinaRed} ctx={ctx} height={0.9} partId="longmarch5-core" radius={coreR * 1.01} />
      <CylinderPart center={40.1} color={offWhite} ctx={ctx} height={8.2} partId="longmarch5-upper" radius={coreR * 0.92} />
      <CylinderPart center={44.7} color={graphite} ctx={ctx} height={0.7} partId="longmarch5-upper" radius={coreR * 0.95} />
      <CylinderPart center={49.2} color={white} ctx={ctx} height={9.0} partId="longmarch5-fairing" radius={2.6} />
      <ConePart center={55.1} color={white} ctx={ctx} height={4.8} partId="longmarch5-fairing" radius={2.6} />
      {[Math.PI * 0.08, Math.PI * 1.08].map((angle) => (
        <RadialPanel
          angle={angle}
          color={chinaRed}
          ctx={ctx}
          height={24}
          key={`lm5-red-stripe-${angle}`}
          partId="longmarch5-core"
          radius={coreR + 0.05}
          width={0.32}
          yMeters={18}
        />
      ))}
      <RadialPanel
        angle={Math.PI * 1.54}
        color={chinaGold}
        ctx={ctx}
        height={5.2}
        partId="longmarch5-fairing"
        radius={2.66}
        width={0.42}
        yMeters={51.0}
      />
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={14.6}
          color={white}
          ctx={ctx}
          height={29.2}
          key={`lm5-booster-${angle}`}
          partId="longmarch5-boosters"
          radialOffset={boosterOffset}
          radius={boosterR}
          radiusTop={boosterR * 0.9}
        />
      ))}
      {boosterAngles.map((angle) => (
        <ConePart
          angle={angle}
          center={30.5}
          color={white}
          ctx={ctx}
          height={2.6}
          key={`lm5-booster-nose-${angle}`}
          partId="longmarch5-boosters"
          radialOffset={boosterOffset}
          radius={boosterR * 0.9}
        />
      ))}
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={1.0}
          color={graphite}
          ctx={ctx}
          height={2.0}
          key={`lm5-booster-skirt-${angle}`}
          partId="longmarch5-boosters"
          radialOffset={boosterOffset}
          radius={boosterR * 1.02}
        />
      ))}
      <EngineCluster center={-0.22} ctx={ctx} layout="two" partId="longmarch5-engines" radius={0.46} ringRadius={1.05} />
      {boosterAngles.map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.08}
          ctx={ctx}
          height={1.05}
          key={`lm5-booster-nozzle-${angle}`}
          partId="longmarch5-engines"
          radius={0.5}
          ringRadius={boosterOffset}
        />
      ))}
    </>
  )
}

function LongMarch5B({ ctx }: { ctx: ModelContext }) {
  const coreR = 2.5
  const boosterR = 1.675
  const boosterOffset = coreR + boosterR + 0.14
  const boosterAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5]

  return (
    <>
      <CylinderPart center={17.0} color={white} ctx={ctx} height={34.0} partId="longmarch5b-core" radius={coreR} />
      <CylinderPart center={1.15} color={graphite} ctx={ctx} height={2.3} partId="longmarch5b-core" radius={coreR * 1.02} />
      <CylinderPart center={33.9} color={chinaRed} ctx={ctx} height={0.8} partId="longmarch5b-core" radius={coreR * 1.01} />
      <CylinderPart center={36.1} color={offWhite} ctx={ctx} height={3.4} partId="longmarch5b-adapter" radius={coreR * 0.96} radiusTop={2.6} />
      <CylinderPart center={42.6} color={white} ctx={ctx} height={13.0} partId="longmarch5b-fairing" radius={2.6} />
      <ConePart center={50.4} color={white} ctx={ctx} height={5.6} partId="longmarch5b-fairing" radius={2.6} />
      {[Math.PI * 0.08, Math.PI * 1.08].map((angle) => (
        <RadialPanel
          angle={angle}
          color={chinaRed}
          ctx={ctx}
          height={22}
          key={`lm5b-red-stripe-${angle}`}
          partId="longmarch5b-core"
          radius={coreR + 0.05}
          width={0.32}
          yMeters={17}
        />
      ))}
      <RadialPanel
        angle={Math.PI * 1.54}
        color={chinaGold}
        ctx={ctx}
        height={9.0}
        partId="longmarch5b-fairing"
        radius={2.66}
        width={0.44}
        yMeters={44.6}
      />
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={14.5}
          color={white}
          ctx={ctx}
          height={29.0}
          key={`lm5b-booster-${angle}`}
          partId="longmarch5b-boosters"
          radialOffset={boosterOffset}
          radius={boosterR}
          radiusTop={boosterR * 0.9}
        />
      ))}
      {boosterAngles.map((angle) => (
        <ConePart
          angle={angle}
          center={30.3}
          color={white}
          ctx={ctx}
          height={2.6}
          key={`lm5b-booster-nose-${angle}`}
          partId="longmarch5b-boosters"
          radialOffset={boosterOffset}
          radius={boosterR * 0.9}
        />
      ))}
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={1.0}
          color={graphite}
          ctx={ctx}
          height={2.0}
          key={`lm5b-booster-skirt-${angle}`}
          partId="longmarch5b-boosters"
          radialOffset={boosterOffset}
          radius={boosterR * 1.02}
        />
      ))}
      <EngineCluster center={-0.22} ctx={ctx} layout="two" partId="longmarch5b-engines" radius={0.46} ringRadius={1.05} />
      {boosterAngles.map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.08}
          ctx={ctx}
          height={1.05}
          key={`lm5b-booster-nozzle-${angle}`}
          partId="longmarch5b-engines"
          radius={0.5}
          ringRadius={boosterOffset}
        />
      ))}
    </>
  )
}

function LongMarch7({ ctx }: { ctx: ModelContext }) {
  const coreR = 1.675
  const boosterR = 1.125
  const boosterOffset = coreR + boosterR + 0.1
  const boosterAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5]

  return (
    <>
      <CylinderPart center={16.0} color={white} ctx={ctx} height={32.0} partId="longmarch7-core" radius={coreR} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch7-core" radius={coreR * 1.02} />
      <CylinderPart center={32.6} color={chinaRed} ctx={ctx} height={0.72} partId="longmarch7-core" radius={coreR * 1.02} />
      <CylinderPart center={37.1} color={offWhite} ctx={ctx} height={8.0} partId="longmarch7-second-stage" radius={coreR * 0.94} />
      <CylinderPart center={41.5} color={graphite} ctx={ctx} height={0.65} partId="longmarch7-second-stage" radius={coreR * 0.96} />
      <CylinderPart center={46.0} color={white} ctx={ctx} height={8.4} partId="longmarch7-fairing" radius={2.0} />
      <ConePart center={51.1} color={white} ctx={ctx} height={3.8} partId="longmarch7-fairing" radius={2.0} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={chinaRed}
        ctx={ctx}
        height={20}
        partId="longmarch7-core"
        radius={coreR + 0.04}
        width={0.24}
        yMeters={17}
      />
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={13.4}
          color={white}
          ctx={ctx}
          height={26.8}
          key={`lm7-booster-${angle}`}
          partId="longmarch7-boosters"
          radialOffset={boosterOffset}
          radius={boosterR}
          radiusTop={boosterR * 0.86}
        />
      ))}
      {boosterAngles.map((angle) => (
        <ConePart
          angle={angle}
          center={27.8}
          color={white}
          ctx={ctx}
          height={2.0}
          key={`lm7-booster-nose-${angle}`}
          partId="longmarch7-boosters"
          radialOffset={boosterOffset}
          radius={boosterR * 0.86}
        />
      ))}
      <EngineCluster center={-0.18} ctx={ctx} layout="two" partId="longmarch7-engines" radius={0.34} ringRadius={0.68} />
      {boosterAngles.map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.08}
          ctx={ctx}
          height={0.86}
          key={`lm7-booster-nozzle-${angle}`}
          partId="longmarch7-engines"
          radius={0.32}
          ringRadius={boosterOffset}
        />
      ))}
    </>
  )
}

function LongMarch2F({ ctx }: { ctx: ModelContext }) {
  const coreR = 1.675
  const boosterR = 1.25
  const boosterOffset = coreR + boosterR + 0.1
  const boosterAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5]

  return (
    <>
      <CylinderPart center={14.2} color={white} ctx={ctx} height={28.4} partId="longmarch2f-core" radius={coreR} />
      <CylinderPart center={1.0} color={graphite} ctx={ctx} height={2.0} partId="longmarch2f-core" radius={coreR * 1.02} />
      <CylinderPart center={28.7} color={chinaRed} ctx={ctx} height={0.72} partId="longmarch2f-core" radius={coreR * 1.02} />
      <CylinderPart center={36.0} color={offWhite} ctx={ctx} height={13.0} partId="longmarch2f-second-stage" radius={coreR * 0.96} />
      <CylinderPart center={42.8} color={graphite} ctx={ctx} height={0.65} partId="longmarch2f-second-stage" radius={coreR * 0.98} />
      <CylinderPart center={48.0} color={white} ctx={ctx} height={8.6} partId="longmarch2f-fairing" radius={1.9} />
      <ConePart center={53.2} color={white} ctx={ctx} height={3.8} partId="longmarch2f-fairing" radius={1.9} />
      <CylinderPart center={55.7} color={chinaRed} ctx={ctx} height={4.1} partId="longmarch2f-escape" radius={0.22} segments={24} />
      <ConePart center={58.1} color={chinaRed} ctx={ctx} height={1.3} partId="longmarch2f-escape" radius={0.42} segments={24} />
      <RadialPanel
        angle={Math.PI * 0.08}
        color={chinaRed}
        ctx={ctx}
        height={18}
        partId="longmarch2f-core"
        radius={coreR + 0.04}
        width={0.22}
        yMeters={14}
      />
      {boosterAngles.map((angle) => (
        <CylinderPart
          angle={angle}
          center={8.4}
          color={white}
          ctx={ctx}
          height={16.8}
          key={`lm2f-booster-${angle}`}
          partId="longmarch2f-boosters"
          radialOffset={boosterOffset}
          radius={boosterR}
          radiusTop={boosterR * 0.86}
        />
      ))}
      {boosterAngles.map((angle) => (
        <ConePart
          angle={angle}
          center={17.7}
          color={white}
          ctx={ctx}
          height={2.0}
          key={`lm2f-booster-nose-${angle}`}
          partId="longmarch2f-boosters"
          radialOffset={boosterOffset}
          radius={boosterR * 0.86}
        />
      ))}
      <EngineCluster center={-0.15} ctx={ctx} layout="four" partId="longmarch2f-engines" radius={0.28} ringRadius={0.72} />
      {boosterAngles.map((angle) => (
        <Nozzle
          angle={angle}
          center={-0.06}
          ctx={ctx}
          height={0.82}
          key={`lm2f-booster-nozzle-${angle}`}
          partId="longmarch2f-engines"
          radius={0.34}
          ringRadius={boosterOffset}
        />
      ))}
    </>
  )
}

function Zhuque2({ ctx }: { ctx: ModelContext }) {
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

function RocketModelComponent(props: RocketModelProps) {
  const ctx: ModelContext = { ...props, height: props.rocket.stats.heightM }
  const scale = props.scaleMultiplier ?? 1

  return (
    <group scale={scale}>
      {props.rocket.visualProfile === 'falcon9' && <Falcon9 ctx={ctx} />}
      {props.rocket.visualProfile === 'starship' && <Starship ctx={ctx} />}
      {props.rocket.visualProfile === 'electron' && <Electron ctx={ctx} />}
      {props.rocket.visualProfile === 'newGlenn' && <NewGlenn ctx={ctx} />}
      {props.rocket.visualProfile === 'ariane64' && <Ariane64 ctx={ctx} />}
      {props.rocket.visualProfile === 'sls' && <Sls ctx={ctx} />}
      {props.rocket.visualProfile === 'vulcan' && <Vulcan ctx={ctx} />}
      {props.rocket.visualProfile === 'longMarch5' && <LongMarch5 ctx={ctx} />}
      {props.rocket.visualProfile === 'longMarch5B' && <LongMarch5B ctx={ctx} />}
      {props.rocket.visualProfile === 'longMarch7' && <LongMarch7 ctx={ctx} />}
      {props.rocket.visualProfile === 'longMarch2F' && <LongMarch2F ctx={ctx} />}
      {props.rocket.visualProfile === 'zhuque2' && <Zhuque2 ctx={ctx} />}
    </group>
  )
}

export const RocketModel = memo(RocketModelComponent)
