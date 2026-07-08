import { AnimatePresence, motion } from 'framer-motion'
import {
  BadgeInfo,
  Box,
  ChevronRight,
  CircleDot,
  ExternalLink,
  Gauge,
  Layers3,
  Palette,
  Ruler,
  ScanSearch,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { Suspense, lazy, useMemo, useState } from 'react'
import './App.css'
import { rockets } from './data/rocketCatalog'
import type { PartId, SceneMode } from './types'

const formatter = new Intl.NumberFormat('zh-CN')
const originLabels = {
  'built-in': '内置模型',
  'community-candidate': '贡献候选',
  'local-generated': '本地模型',
} as const
const RocketScene = lazy(() =>
  import('./components/RocketScene').then((module) => ({
    default: module.RocketScene,
  })),
)

function App() {
  const [selectedRocketId, setSelectedRocketId] = useState(rockets[0].id)
  const [selectedPartId, setSelectedPartId] = useState<PartId | null>(null)
  const [hoveredPartId, setHoveredPartId] = useState<PartId | null>(null)
  const [sceneMode, setSceneMode] = useState<SceneMode>('inspect')
  const [exploded, setExploded] = useState(false)
  const [showLivery, setShowLivery] = useState(true)
  const [isRocketListOpen, setIsRocketListOpen] = useState(false)

  const selectedRocket = useMemo(
    () => rockets.find((rocket) => rocket.id === selectedRocketId) ?? rockets[0],
    [selectedRocketId],
  )

  const selectedPart = selectedPartId
    ? selectedRocket.parts.find((part) => part.id === selectedPartId)
    : null
  const selectedOriginLabel =
    originLabels[selectedRocket.origin ?? 'built-in'] ?? '内置模型'

  const handleRocketChange = (rocketId: string) => {
    const rocket = rockets.find((item) => item.id === rocketId)
    if (!rocket) return

    setSelectedRocketId(rocket.id)
    setSelectedPartId(null)
    setHoveredPartId(null)
    setSceneMode('inspect')
  }

  const topSpecs = [
    { label: '高度', value: `${selectedRocket.stats.heightM} m` },
    { label: '直径', value: `${selectedRocket.stats.diameterM} m` },
    {
      label: 'LEO 载荷',
      value: selectedRocket.stats.payloadLeoKg
        ? `${formatter.format(selectedRocket.stats.payloadLeoKg)} kg`
        : '未公开',
    },
    {
      detail: selectedRocket.stats.stageConfiguration,
      label: '串联级数',
      value: `${selectedRocket.stats.serialStages}`,
    },
  ]

  return (
    <main className="app-shell">
      <section className="viewer-stage" aria-label="3D 火箭浏览器">
        <header className="topbar">
          <div>
            <p className="eyebrow">Rockets3D / 火箭比例参考台</p>
          </div>
          <div className="topbar-actions" role="group" aria-label="视图模式">
            <button
              className={sceneMode === 'inspect' ? 'is-active' : ''}
              type="button"
              onClick={() => setSceneMode('inspect')}
            >
              <ScanSearch size={16} />
              单体检查
            </button>
            <button
              className={sceneMode === 'lineup' ? 'is-active' : ''}
              type="button"
              onClick={() => setSceneMode('lineup')}
            >
              <Ruler size={16} />
              比例队列
            </button>
          </div>
        </header>

        <div className="scene-frame">
          <Suspense
            fallback={
              <div className="scene-loading" role="status">
                正在载入 3D 模型
              </div>
            }
          >
            <RocketScene
              exploded={exploded}
              hoveredPartId={hoveredPartId}
              rockets={rockets}
              sceneMode={sceneMode}
              selectedPartId={selectedPartId}
              selectedRocket={selectedRocket}
              selectedRocketId={selectedRocketId}
              showLivery={showLivery}
              onHoverPart={setHoveredPartId}
              onSelectPart={setSelectedPartId}
              onSelectRocket={handleRocketChange}
            />
          </Suspense>
          <div className="scene-gradient" aria-hidden="true" />
          <div className="scene-readout">
            <span>
              {selectedRocket.manufacturer} / {selectedOriginLabel}
            </span>
            <strong>{selectedRocket.name}</strong>
            <small>{selectedRocket.configuration}</small>
          </div>
          <div className="scene-controls">
            <button
              className={showLivery ? 'is-active' : ''}
              type="button"
              onClick={() => setShowLivery((value) => !value)}
            >
              <Palette size={16} />
              {showLivery ? '涂装视图' : '结构视图'}
            </button>
            <button
              className={exploded ? 'is-active' : ''}
              type="button"
              onClick={() => setExploded((value) => !value)}
            >
              <Layers3 size={16} />
              {exploded ? '收起组件' : '分解组件'}
            </button>
          </div>
        </div>

        <div className="metric-rail" aria-label="核心参数">
          {topSpecs.map((spec) => (
            <div className="metric" key={spec.label}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
              {'detail' in spec && spec.detail ? <small>{spec.detail}</small> : null}
            </div>
          ))}
        </div>
      </section>

      <aside className="inspector" aria-label="火箭资料与部件说明">
        <section className="rocket-switcher">
          <button
            aria-controls="rocket-list-panel"
            aria-expanded={isRocketListOpen}
            className="section-heading section-toggle"
            type="button"
            onClick={() => setIsRocketListOpen((value) => !value)}
          >
            <Box size={18} />
            <span>
              <span className="section-toggle-title">模型库</span>
              <small>{selectedRocket.name}</small>
            </span>
            <span className="section-toggle-state">
              {isRocketListOpen ? '收起' : '展开'}
              <ChevronRight
                className={isRocketListOpen ? 'is-open' : ''}
                size={16}
              />
            </span>
          </button>
          {isRocketListOpen ? (
            <div className="rocket-list" id="rocket-list-panel">
              {rockets.map((rocket) => (
                <button
                  className={rocket.id === selectedRocketId ? 'is-selected' : ''}
                  key={rocket.id}
                  type="button"
                  onClick={() => handleRocketChange(rocket.id)}
                >
                  <span className="rocket-list-mark" />
                  <span>
                    <strong>{rocket.name}</strong>
                    <small>
                      {rocket.manufacturer}
                      {rocket.origin && rocket.origin !== 'built-in'
                        ? ` / ${originLabels[rocket.origin]}`
                        : ''}
                    </small>
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
          ) : null}
        </section>

        <section className="rocket-summary">
          <div className="section-heading">
            <Gauge size={18} />
            <h2>任务画像</h2>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRocket.id}
              animate={{ opacity: 1, y: 0 }}
              className="summary-body"
              exit={{ opacity: 0, y: 10 }}
              initial={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              <p className="vehicle-role">{selectedRocket.role}</p>
              <p>{selectedRocket.description}</p>
              <dl>
                <div>
                  <dt>推进剂</dt>
                  <dd>{selectedRocket.stats.propellant}</dd>
                </div>
                <div>
                  <dt>发动机</dt>
                  <dd>{selectedRocket.stats.engines}</dd>
                </div>
                <div>
                  <dt>级数构型</dt>
                  <dd>
                    {selectedRocket.stats.serialStages} 级串联 /{' '}
                    {selectedRocket.stats.stageConfiguration}
                  </dd>
                </div>
                <div>
                  <dt>首飞/状态</dt>
                  <dd>{selectedRocket.status}</dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </section>

        <section className="part-inspector">
          <div className="section-heading">
            <CircleDot size={18} />
            <h2>部件高亮</h2>
          </div>
          <div className="part-tools">
            <button
              className={!selectedPartId ? 'is-selected' : ''}
              type="button"
              onClick={() => setSelectedPartId(null)}
            >
              <XCircle size={14} />
              整箭视图
            </button>
          </div>
          <div className="part-list">
            {selectedRocket.parts.map((part) => (
              <button
                className={part.id === selectedPartId ? 'is-selected' : ''}
                key={part.id}
                type="button"
                onClick={() =>
                  setSelectedPartId((current) =>
                    current === part.id ? null : part.id,
                  )
                }
                onMouseEnter={() => setHoveredPartId(part.id)}
                onMouseLeave={() => setHoveredPartId(null)}
              >
                <span>{part.label}</span>
                <small>{part.category}</small>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={`${selectedRocket.id}-${selectedPart?.id ?? 'all'}`}
              animate={{ opacity: 1, y: 0 }}
              className={`part-detail ${selectedPart ? '' : 'part-detail-empty'}`}
              exit={{ opacity: 0, y: 8 }}
              initial={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              {selectedPart ? (
                <>
                  <div className="part-detail-title">
                    <Sparkles size={16} />
                    <h3>{selectedPart.label}</h3>
                  </div>
                  <p>{selectedPart.description}</p>
                  <ul>
                    {selectedPart.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <div className="part-detail-title">
                    <Sparkles size={16} />
                    <h3>整箭视图</h3>
                  </div>
                  <p>
                    当前显示完整火箭外形。点击模型或下方部件名称后，会只高亮对应构件；再次点击同一构件可回到整箭视图。
                  </p>
                </>
              )}
            </motion.article>
          </AnimatePresence>
        </section>

        <section className="source-panel">
          <div className="section-heading">
            <BadgeInfo size={18} />
            <h2>资料来源</h2>
          </div>
          <p>
            当前模型以公开参数约束比例，用照片特征和公开说明补足外观构件。
          </p>
          <div className="source-list">
            {selectedRocket.sources.map((source) => (
              <a href={source.url} key={source.url} target="_blank">
                <span>
                  <strong>{source.label}</strong>
                  <small>{source.note}</small>
                </span>
                <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </section>
      </aside>
    </main>
  )
}

export default App
