import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  BadgeInfo,
  Box,
  ChevronRight,
  CircleDot,
  ExternalLink,
  Gauge,
  GripVertical,
  Layers3,
  ListChecks,
  Palette,
  Ruler,
  ScanSearch,
  Sparkles,
  Square,
  SquareCheck,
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
  const [comparisonRocketIds, setComparisonRocketIds] = useState<string[]>(() =>
    rockets.map((rocket) => rocket.id),
  )

  const selectedRocket = useMemo(
    () => rockets.find((rocket) => rocket.id === selectedRocketId) ?? rockets[0],
    [selectedRocketId],
  )
  const comparisonRockets = useMemo(
    () =>
      comparisonRocketIds
        .map((rocketId) => rockets.find((rocket) => rocket.id === rocketId))
        .filter((rocket): rocket is (typeof rockets)[number] => Boolean(rocket)),
    [comparisonRocketIds],
  )
  const comparisonRocketIdSet = useMemo(
    () => new Set(comparisonRocketIds),
    [comparisonRocketIds],
  )
  const isAllCompared = comparisonRocketIds.length === rockets.length
  const isOnlySelectedCompared =
    comparisonRocketIds.length === 1 && comparisonRocketIds[0] === selectedRocketId
  const rocketListItems = useMemo(
    () => [
      ...comparisonRockets,
      ...rockets.filter((rocket) => !comparisonRocketIdSet.has(rocket.id)),
    ],
    [comparisonRocketIdSet, comparisonRockets],
  )

  const selectedPart = selectedPartId
    ? selectedRocket.parts.find((part) => part.id === selectedPartId)
    : null
  const selectedOriginLabel =
    originLabels[selectedRocket.origin ?? 'built-in'] ?? '内置模型'

  const handleRocketChange = (
    rocketId: string,
    nextSceneMode: SceneMode = 'inspect',
  ) => {
    const rocket = rockets.find((item) => item.id === rocketId)
    if (!rocket) return

    setSelectedRocketId(rocket.id)
    setSelectedPartId(null)
    setHoveredPartId(null)
    setSceneMode(nextSceneMode)
  }

  const handleSceneModeChange = (nextSceneMode: SceneMode) => {
    if (
      nextSceneMode === 'lineup' &&
      !comparisonRocketIdSet.has(selectedRocketId)
    ) {
      const nextRocket = comparisonRockets[0]
      if (nextRocket) {
        setSelectedRocketId(nextRocket.id)
        setSelectedPartId(null)
        setHoveredPartId(null)
      }
    }

    setSceneMode(nextSceneMode)
  }

  const handleComparisonToggle = (rocketId: string) => {
    const isCompared = comparisonRocketIdSet.has(rocketId)
    if (isCompared && comparisonRocketIds.length <= 1) return

    const nextIds = isCompared
      ? comparisonRocketIds.filter((id) => id !== rocketId)
      : [...comparisonRocketIds, rocketId]

    setComparisonRocketIds(nextIds)

    if (sceneMode === 'lineup' && !nextIds.includes(selectedRocketId)) {
      const nextRocketId = nextIds[0]
      if (nextRocketId) {
        setSelectedRocketId(nextRocketId)
        setSelectedPartId(null)
        setHoveredPartId(null)
      }
    }
  }

  const handleSelectAllComparisonRockets = () => {
    setComparisonRocketIds(rockets.map((rocket) => rocket.id))
  }

  const handleKeepOnlySelectedRocket = () => {
    setComparisonRocketIds([selectedRocketId])
  }

  const moveComparisonRocket = (rocketId: string, direction: -1 | 1) => {
    const currentIndex = comparisonRocketIds.indexOf(rocketId)
    const nextIndex = currentIndex + direction
    if (
      currentIndex < 0 ||
      nextIndex < 0 ||
      nextIndex >= comparisonRocketIds.length
    ) {
      return
    }

    const nextIds = [...comparisonRocketIds]
    const [rocketToMove] = nextIds.splice(currentIndex, 1)
    nextIds.splice(nextIndex, 0, rocketToMove)
    setComparisonRocketIds(nextIds)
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
              onClick={() => handleSceneModeChange('inspect')}
            >
              <ScanSearch size={16} />
              单体检查
            </button>
            <button
              className={sceneMode === 'lineup' ? 'is-active' : ''}
              type="button"
              onClick={() => handleSceneModeChange('lineup')}
            >
              <Ruler size={16} />
              比例队列 · {comparisonRockets.length}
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
              rockets={comparisonRockets}
              sceneMode={sceneMode}
              selectedPartId={selectedPartId}
              selectedRocket={selectedRocket}
              selectedRocketId={selectedRocketId}
              showLivery={showLivery}
              onHoverPart={setHoveredPartId}
              onSelectPart={setSelectedPartId}
              onSelectRocket={(rocketId) =>
                handleRocketChange(
                  rocketId,
                  sceneMode === 'lineup' ? 'lineup' : 'inspect',
                )
              }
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
              <small>
                {selectedRocket.name} / 对比 {comparisonRockets.length}
              </small>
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
              <div className="rocket-list-toolbar">
                <span>
                  <ListChecks size={15} />
                  对比队列
                </span>
                <small>
                  {comparisonRockets.length} / {rockets.length}
                </small>
              </div>
              <div className="rocket-list-bulk-actions">
                <button
                  aria-pressed={isAllCompared}
                  disabled={isAllCompared}
                  type="button"
                  onClick={handleSelectAllComparisonRockets}
                >
                  {isAllCompared ? <SquareCheck size={15} /> : <Square size={15} />}
                  全选
                </button>
                <button
                  disabled={isOnlySelectedCompared}
                  type="button"
                  onClick={handleKeepOnlySelectedRocket}
                >
                  <XCircle size={15} />
                  只留当前
                </button>
              </div>
              <div className="rocket-list-scroll">
                {rocketListItems.map((rocket) => {
                  const isCompared = comparisonRocketIdSet.has(rocket.id)
                  const comparisonIndex = comparisonRocketIds.indexOf(rocket.id)
                  const isOnlyComparedRocket =
                    isCompared && comparisonRocketIds.length === 1

                  return (
                    <div
                      className={`rocket-list-item ${
                        rocket.id === selectedRocketId ? 'is-selected' : ''
                      } ${isCompared ? 'is-compared' : ''}`.trim()}
                      key={rocket.id}
                    >
                      <button
                        className="rocket-select-button"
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
                      <button
                        aria-label={
                          isCompared
                            ? `从对比队列移除 ${rocket.name}`
                            : `加入对比队列 ${rocket.name}`
                        }
                        aria-pressed={isCompared}
                        className="comparison-toggle"
                        disabled={isOnlyComparedRocket}
                        title={isCompared ? '从对比队列移除' : '加入对比队列'}
                        type="button"
                        onClick={() => handleComparisonToggle(rocket.id)}
                      >
                        {isCompared ? (
                          <SquareCheck size={16} />
                        ) : (
                          <Square size={16} />
                        )}
                      </button>
                      <div
                        aria-label={`${rocket.name} 对比顺序`}
                        className="comparison-order-controls"
                      >
                        <span className="comparison-rank" aria-hidden="true">
                          {isCompared ? (
                            comparisonIndex + 1
                          ) : (
                            <GripVertical size={14} />
                          )}
                        </span>
                        <button
                          aria-label={`${rocket.name} 上移`}
                          disabled={!isCompared || comparisonIndex === 0}
                          title="上移"
                          type="button"
                          onClick={() => moveComparisonRocket(rocket.id, -1)}
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          aria-label={`${rocket.name} 下移`}
                          disabled={
                            !isCompared ||
                            comparisonIndex === comparisonRocketIds.length - 1
                          }
                          title="下移"
                          type="button"
                          onClick={() => moveComparisonRocket(rocket.id, 1)}
                        >
                          <ArrowDown size={14} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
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
