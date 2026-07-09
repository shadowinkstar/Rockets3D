import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Html,
  Line,
  OrbitControls,
  PerspectiveCamera,
  Stars,
  useCursor,
} from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { MOUSE, PCFShadowMap, TOUCH } from 'three'
import type { PartId, RocketDefinition, SceneMode } from '../types'
import { MODEL_SCALE, RocketModel } from './RocketModel'

const sceneNumberFormatter = new Intl.NumberFormat('zh-CN')

const lineupDisplayNames: Record<string, string> = {
  'ariane-64': 'Ariane 64',
  electron: 'Electron',
  'falcon-9': 'Falcon 9',
  'long-march-2f': '长征二F',
  'long-march-5': '长征五号',
  'long-march-5b': '长五B',
  'long-march-7': '长征七号',
  'long-march-12': '长征十二号',
  'long-march-12b': '长十二B',
  'new-glenn': 'New Glenn',
  'sls-block-1': 'SLS',
  starship: 'Starship',
  'vulcan-vc6': 'Vulcan VC6',
  'zhuque-2': '朱雀二号',
  'zhuque-3': '朱雀三号',
}

interface RocketSceneProps {
  exploded: boolean
  hoveredPartId: PartId | null
  rockets: RocketDefinition[]
  sceneMode: SceneMode
  selectedPartId: PartId | null
  selectedRocket: RocketDefinition
  selectedRocketId: string
  showLivery: boolean
  onHoverPart: (partId: PartId | null) => void
  onSelectPart: (partId: PartId | null) => void
  onSelectRocket: (rocketId: string) => void
}

function fitScale(rocket: RocketDefinition, mode: SceneMode, exploded = false) {
  if (mode === 'lineup') return 1

  const height = rocket.stats.heightM * MODEL_SCALE
  const explodedPadding = exploded ? 1.9 : 0
  return 7.25 / (height + explodedPadding)
}

function formatPayload(payloadLeoKg?: number) {
  return payloadLeoKg ? `${sceneNumberFormatter.format(payloadLeoKg)} kg` : '未公开'
}

function ModelLabel({
  className,
  label,
  position,
  value,
  zIndexRange = [20, 0],
}: {
  className?: string
  label: string
  position: [number, number, number]
  value: string
  zIndexRange?: [number, number]
}) {
  return (
    <Html
      center
      className="model-label-anchor"
      position={position}
      zIndexRange={zIndexRange}
    >
      <div className={`model-label ${className ?? ''}`.trim()}>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </Html>
  )
}

function DimensionGuide({
  rocket,
  scaleMultiplier,
}: {
  rocket: RocketDefinition
  scaleMultiplier: number
}) {
  const { diameterM, heightM, payloadLeoKg, serialStages } = rocket.stats
  const top = (heightM * MODEL_SCALE * scaleMultiplier) / 2
  const bottom = -top
  const x = 2.35
  const diameterHalf = (diameterM * MODEL_SCALE * scaleMultiplier) / 2
  const diameterY = bottom + 0.35

  return (
    <group>
      <Line
        color="#9cffc7"
        dashed
        dashScale={18}
        gapSize={0.08}
        lineWidth={1}
        points={[
          [x, bottom, 0],
          [x, top, 0],
        ]}
        transparent
      />
      <Line
        color="#9cffc7"
        lineWidth={1}
        points={[
          [x - 0.18, bottom, 0],
          [x + 0.18, bottom, 0],
        ]}
      />
      <Line
        color="#9cffc7"
        lineWidth={1}
        points={[
          [x - 0.18, top, 0],
          [x + 0.18, top, 0],
        ]}
      />
      <Line
        color="#76f7ff"
        lineWidth={1}
        points={[
          [-diameterHalf, diameterY, 0],
          [diameterHalf, diameterY, 0],
        ]}
      />
      <Line
        color="#76f7ff"
        lineWidth={1}
        points={[
          [-diameterHalf, diameterY - 0.1, 0],
          [-diameterHalf, diameterY + 0.1, 0],
        ]}
      />
      <Line
        color="#76f7ff"
        lineWidth={1}
        points={[
          [diameterHalf, diameterY - 0.1, 0],
          [diameterHalf, diameterY + 0.1, 0],
        ]}
      />
      <ModelLabel label="高度" position={[x + 0.5, 0, 0]} value={`${heightM} m`} />
      <ModelLabel
        className="model-label-diameter"
        label="直径"
        position={[diameterHalf + 0.72, diameterY, 0]}
        value={`${diameterM} m`}
        zIndexRange={[12, 0]}
      />
      <ModelLabel
        label="LEO 载荷"
        position={[-2.55, top - 0.75, 0]}
        value={formatPayload(payloadLeoKg)}
      />
      <ModelLabel
        label="串联级数"
        position={[-2.55, bottom + 1.1, 0]}
        value={`${serialStages}`}
      />
    </group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight castShadow intensity={1.7} position={[5, 7, 5]} shadow-mapSize={[2048, 2048]} />
      <directionalLight color="#76f7ff" intensity={0.42} position={[-8, 5, -2]} />
      <pointLight color="#9cffc7" intensity={0.9} position={[-4, 1.8, 4]} />
    </>
  )
}

function CanvasSizer() {
  const gl = useThree((state) => state.gl)

  useFrame(() => {
    const parent = gl.domElement.parentElement
    if (!parent) return

    const width = parent.clientWidth
    const height = parent.clientHeight
    if (width <= 0 || height <= 0) return

    const expectedWidth = Math.round(width * gl.getPixelRatio())
    const expectedHeight = Math.round(height * gl.getPixelRatio())
    if (
      gl.domElement.width !== expectedWidth ||
      gl.domElement.height !== expectedHeight
    ) {
      gl.setSize(width, height, false)
    }
  })

  return null
}

function InspectScene({
  exploded,
  hoveredPartId,
  selectedPartId,
  selectedRocket,
  showLivery,
  onHoverPart,
  onSelectPart,
}: Pick<
  RocketSceneProps,
  | 'exploded'
  | 'hoveredPartId'
  | 'selectedPartId'
  | 'selectedRocket'
  | 'showLivery'
  | 'onHoverPart'
  | 'onSelectPart'
>) {
  const scaleMultiplier = fitScale(selectedRocket, 'inspect', exploded)

  return (
    <group>
      <RocketModel
        exploded={exploded}
        hoveredPartId={hoveredPartId}
        rocket={selectedRocket}
        scaleMultiplier={scaleMultiplier}
        selectedPartId={selectedPartId}
        showLivery={showLivery}
        onHoverPart={onHoverPart}
        onSelectPart={onSelectPart}
      />
      <DimensionGuide rocket={selectedRocket} scaleMultiplier={scaleMultiplier} />
    </group>
  )
}

function LineupLabel({
  isSelected,
  position,
  rocket,
}: {
  isSelected: boolean
  position: [number, number, number]
  rocket: RocketDefinition
}) {
  return (
    <Html
      center
      className="lineup-label-anchor"
      position={position}
      zIndexRange={[14, 0]}
    >
      <div
        className={`lineup-label ${isSelected ? 'is-selected' : ''}`}
        title={rocket.name}
      >
        <strong>{rocket.shortName ?? lineupDisplayNames[rocket.id] ?? rocket.name}</strong>
        <span>{rocket.stats.heightM} m</span>
      </div>
    </Html>
  )
}

function LineupScene({
  rockets,
  selectedRocketId,
  showLivery,
  onSelectRocket,
}: Pick<
  RocketSceneProps,
  'rockets' | 'selectedRocketId' | 'showLivery' | 'onSelectRocket'
>) {
  if (rockets.length === 0) return null

  const spacing = rockets.length > 10 ? 1.65 : rockets.length > 8 ? 1.85 : 2.25
  const start = -((rockets.length - 1) * spacing) / 2
  const maxHeight = Math.max(...rockets.map((rocket) => rocket.stats.heightM))
  const baselineY = -(maxHeight * MODEL_SCALE) / 2
  const labelY = baselineY - 0.42

  return (
    <group position={[0, -0.35, 0]}>
      {rockets.map((rocket, index) => {
        const x = start + index * spacing
        const isSelected = rocket.id === selectedRocketId
        const modelYOffset = ((maxHeight - rocket.stats.heightM) * MODEL_SCALE) / 2
        return (
          <group key={rocket.id}>
            <group
              position={[x, modelYOffset, 0]}
              onClick={(event) => {
                event.stopPropagation()
                onSelectRocket(rocket.id)
              }}
            >
              <RocketModel
                exploded={false}
                globalMuted={!isSelected}
                hoveredPartId={null}
                interactive={false}
                rocket={rocket}
                selectedPartId=""
                showLivery={showLivery}
                onHoverPart={() => undefined}
                onSelectPart={() => undefined}
              />
            </group>
            <LineupLabel
              isSelected={isSelected}
              position={[x, labelY, 0]}
              rocket={rocket}
            />
          </group>
        )
      })}
      <Line
        color="#38413c"
        lineWidth={1}
        points={[
          [start - 1.2, baselineY, 0],
          [start + (rockets.length - 1) * spacing + 1.2, baselineY, 0],
        ]}
      />
    </group>
  )
}

function CameraSetup({
  exploded,
  mode,
  rocketCount,
}: {
  exploded: boolean
  mode: SceneMode
  rocketCount: number
}) {
  const isLineup = mode === 'lineup'
  const isExplodedInspect = mode === 'inspect' && exploded
  const canPan = isLineup || isExplodedInspect
  const lineupDistance = Math.max(22, 10 + rocketCount * 1.25)
  const cameraPosition = isLineup
    ? [0, 4.8, lineupDistance]
    : isExplodedInspect
      ? [7.6, 4.8, 10.2]
      : [7.2, 4.2, 8.7]
  const maxDistance = isLineup
    ? Math.max(28, lineupDistance + 8)
    : isExplodedInspect
      ? 18
      : 15
  const minDistance = isLineup ? 7 : isExplodedInspect ? 2.8 : 3.4

  return (
    <>
      <PerspectiveCamera
        fov={isLineup ? 38 : 34}
        makeDefault
        position={cameraPosition as [number, number, number]}
      />
      <OrbitControls
        dampingFactor={0.07}
        enableDamping
        enablePan={canPan}
        enableRotate={!isLineup}
        maxDistance={maxDistance}
        maxPolarAngle={Math.PI * 0.86}
        minDistance={minDistance}
        mouseButtons={
          isLineup
            ? {
                LEFT: MOUSE.PAN,
                MIDDLE: MOUSE.DOLLY,
                RIGHT: MOUSE.PAN,
              }
            : isExplodedInspect
              ? {
                  LEFT: MOUSE.PAN,
                  MIDDLE: MOUSE.DOLLY,
                  RIGHT: MOUSE.ROTATE,
                }
            : {
                LEFT: MOUSE.ROTATE,
                MIDDLE: MOUSE.DOLLY,
                RIGHT: MOUSE.PAN,
              }
        }
        panSpeed={canPan ? 1.15 : 1}
        screenSpacePanning={canPan}
        target={[0, 0, 0]}
        touches={{
          ONE: canPan ? TOUCH.PAN : TOUCH.ROTATE,
          TWO: canPan ? TOUCH.DOLLY_PAN : TOUCH.DOLLY_ROTATE,
        }}
      />
    </>
  )
}

function SceneContent(props: RocketSceneProps) {
  useCursor(Boolean(props.hoveredPartId))
  const lineupKey = props.rockets.map((rocket) => rocket.id).join('|')
  const modeKey = useMemo(
    () =>
      props.sceneMode === 'lineup'
        ? `${props.sceneMode}-${lineupKey}`
        : `${props.sceneMode}-${props.selectedRocket.id}-${props.exploded}`,
    [lineupKey, props.exploded, props.sceneMode, props.selectedRocket.id],
  )

  return (
    <>
      <CanvasSizer />
      <CameraSetup
        key={modeKey}
        exploded={props.exploded}
        mode={props.sceneMode}
        rocketCount={props.rockets.length}
      />
      <SceneLights />
      <Stars count={1200} depth={32} factor={4} fade radius={48} speed={0.12} />
      {props.sceneMode === 'inspect' ? (
        <InspectScene
          exploded={props.exploded}
          hoveredPartId={props.hoveredPartId}
          selectedPartId={props.selectedPartId}
          selectedRocket={props.selectedRocket}
          showLivery={props.showLivery}
          onHoverPart={props.onHoverPart}
          onSelectPart={props.onSelectPart}
        />
      ) : (
        <LineupScene
          rockets={props.rockets}
          selectedRocketId={props.selectedRocketId}
          showLivery={props.showLivery}
          onSelectRocket={props.onSelectRocket}
        />
      )}
      <ContactShadows
        blur={2.8}
        far={12}
        opacity={0.32}
        position={[0, -4.15, 0]}
        resolution={1024}
        scale={18}
      />
    </>
  )
}

export function RocketScene(props: RocketSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [canvasSize, setCanvasSize] = useState({
    dpr: 1,
    height: 0,
    width: 0,
  })

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    const syncSize = () => {
      const rect = host.getBoundingClientRect()
      setCanvasSize({
        dpr: Math.min(window.devicePixelRatio || 1, 1.8),
        height: Math.max(1, Math.round(rect.height)),
        width: Math.max(1, Math.round(rect.width)),
      })
    }

    syncSize()
    const observer = new ResizeObserver(syncSize)
    observer.observe(host)
    window.addEventListener('resize', syncSize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncSize)
    }
  }, [])

  useEffect(() => {
    const canvas = hostRef.current?.querySelector('canvas')
    if (!canvas || canvasSize.width <= 0 || canvasSize.height <= 0) return

    canvas.width = Math.round(canvasSize.width * canvasSize.dpr)
    canvas.height = Math.round(canvasSize.height * canvasSize.dpr)
  }, [canvasSize])

  return (
    <div className="rocket-canvas-host" ref={hostRef}>
      {canvasSize.width > 0 && canvasSize.height > 0 && (
        <Canvas
          dpr={canvasSize.dpr}
          gl={{ antialias: true, alpha: true }}
          shadows={{ type: PCFShadowMap }}
          style={{ height: '100%', width: '100%' }}
          onCreated={({ gl }) => {
            gl.setPixelRatio(canvasSize.dpr)
            gl.setSize(canvasSize.width, canvasSize.height, false)
          }}
          onPointerMissed={() => props.onHoverPart(null)}
        >
          <Suspense fallback={null}>
            <SceneContent {...props} />
          </Suspense>
        </Canvas>
      )}
    </div>
  )
}
