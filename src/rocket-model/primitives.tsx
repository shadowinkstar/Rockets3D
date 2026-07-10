import type { ThreeEvent } from '@react-three/fiber'
/* eslint-disable react-refresh/only-export-components */
import { type ReactNode, useMemo } from 'react'
import { DoubleSide, Shape, type Side, type Texture, Vector2 } from 'three'
import type { PartId, RocketDefinition } from '../types'

export const MODEL_SCALE = 0.065

export type Vec3 = [number, number, number]

export interface RocketModelProps {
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

export interface ModelContext extends RocketModelProps {
  height: number
}

interface PartMeshProps {
  alphaTest?: number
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
  texture?: Texture
}

export const white = '#f4f2e8'
export const offWhite = '#d9ded8'
export const black = '#111412'
export const carbon = '#181c1c'
export const steel = '#b9c1bd'
export const darkSteel = '#3b4342'
export const graphite = '#222827'
export const blue = '#2770d6'
export const orangeFoam = '#c7692d'
export const chinaRed = '#d3232a'
export const chinaGold = '#f3c74e'
export const landspaceBlue = '#1d63d8'

export function m(value: number) {
  return value * MODEL_SCALE
}

export function y(ctx: ModelContext, centerFromBaseM: number) {
  return m(centerFromBaseM - ctx.height / 2)
}

function addVec(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

export function radial(angle: number, radius: number, yValue: number): Vec3 {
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

export function PartMesh({
  alphaTest = 0,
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
  texture,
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
        alphaTest={alphaTest}
        color={resolvedColor}
        depthTest={depthTest}
        emissive={isActive ? '#4affaf' : emissive ?? '#000000'}
        emissiveIntensity={isActive ? 0.35 : 0.02}
        metalness={isActive ? Math.min(0.85, metalness + 0.25) : metalness}
        opacity={resolvedOpacity}
        roughness={roughness}
        side={side}
        map={texture}
        transparent={resolvedOpacity < 0.99}
      />
    </mesh>
  )
}

export function OgivePart({
  center,
  color,
  ctx,
  height,
  partId,
  radius,
  segments = 96,
}: {
  center: number
  color: string
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  segments?: number
}) {
  const points = useMemo(() => {
    const curve: Vector2[] = []
    const verticalSegments = 36

    for (let index = 0; index <= verticalSegments; index += 1) {
      const progress = index / verticalSegments
      const taper = 1 - progress
      // Keep the fairing predominantly conical. The shallow mid-body bow softens
      // the profile without turning the whole upper section into a spherical cap.
      const easedRadius = Math.max(
        0.018,
        radius * taper * (1 + 0.14 * Math.sin(Math.PI * progress)),
      )
      curve.push(new Vector2(m(easedRadius), m(-height / 2 + progress * height)))
    }

    curve.push(new Vector2(0, m(height / 2)))
    return curve
  }, [height, radius])

  return (
    <PartMesh
      color={color}
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId)}
      partId={partId}
      position={[0, y(ctx, center), 0]}
      roughness={0.34}
    >
      <latheGeometry args={[points, segments]} />
    </PartMesh>
  )
}

export function SurfaceDecal({
  angle,
  center,
  ctx,
  height,
  partId,
  radius,
  texture,
  width,
}: {
  angle: number
  center: number
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  texture: Texture
  width: number
}) {
  if (!ctx.showLivery) return null

  return (
    <PartMesh
      alphaTest={0.04}
      color="#ffffff"
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId, angle)}
      metalness={0.02}
      partId={partId}
      position={radial(angle, m(radius), y(ctx, center))}
      rotation={[0, Math.PI / 2 - angle, 0]}
      roughness={0.5}
      side={DoubleSide}
      texture={texture}
    >
      <planeGeometry args={[m(width), m(height)]} />
    </PartMesh>
  )
}

export function CylindricalDecal({
  angle,
  center,
  ctx,
  height,
  partId,
  radius,
  segments = 96,
  texture,
  thetaLength,
}: {
  angle: number
  center: number
  ctx: ModelContext
  height: number
  partId: PartId
  radius: number
  segments?: number
  texture: Texture
  thetaLength: number
}) {
  if (!ctx.showLivery) return null

  return (
    <PartMesh
      alphaTest={0.04}
      color="#ffffff"
      ctx={ctx}
      explodeOffset={axialOffset(ctx, partId, angle)}
      metalness={0.02}
      partId={partId}
      position={[0, y(ctx, center), 0]}
      roughness={0.5}
      texture={texture}
    >
      <cylinderGeometry
        args={[
          m(radius),
          m(radius),
          m(height),
          segments,
          1,
          true,
          angle - thetaLength / 2,
          thetaLength,
        ]}
      />
    </PartMesh>
  )
}

export function CylinderPart({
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

export function ConePart({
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

export function CylinderSegmentPart({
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

export function ConeSegmentPart({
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

export function BoxPart({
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

export function Nozzle({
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

export function EngineCluster({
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

export function RadialPanel({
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

export function FoldedLandingLeg({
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

export function RingBands({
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


export type RocketProfileComponent = (props: { ctx: ModelContext }) => ReactNode

