import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'

const root = resolve(import.meta.dirname, '..')
const failures = []

function fail(message) {
  failures.push(message)
}

function loadTsModule(path) {
  const source = readFileSync(path, 'utf8')
  const output = ts.transpileModule(source, {
    compilerOptions: {
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: path,
  }).outputText

  const module = { exports: {} }
  const context = {
    exports: module.exports,
    module,
    require: (specifier) => {
      throw new Error(`check-rockets does not load runtime imports: ${specifier}`)
    },
  }

  vm.runInNewContext(output, context, { filename: path })
  return module.exports
}

function collectProfileKeys() {
  const files = [
    join(root, 'src/rocket-model/profile-registry.tsx'),
    join(root, 'src/rocket-model/profiles/legacy.tsx'),
  ]
  const keys = new Set()

  for (const file of files) {
    const source = readFileSync(file, 'utf8')
    for (const match of source.matchAll(/^\s*([A-Za-z][A-Za-z0-9]*):/gm)) {
      keys.add(match[1])
    }
  }

  return keys
}

function getLocalModelPaths() {
  const localRoot = join(root, 'src/local-models')
  if (!existsSync(localRoot)) return []

  return readdirSync(localRoot)
    .map((entry) => join(localRoot, entry))
    .filter((path) => statSync(path).isDirectory())
    .map((path) => join(path, 'model.ts'))
    .filter((path) => existsSync(path))
}

function localIdFromPath(path) {
  return dirname(path).split(/[\\/]/).at(-1)
}

function normalizeLocalModule(module, fallbackId) {
  const definitions = Array.isArray(module.default)
    ? module.default
    : module.default
      ? [module.default]
      : module.rockets
        ? module.rockets
        : module.rocket
          ? [module.rocket]
          : []

  return definitions.map((rocket) => ({
    ...rocket,
    id: rocket.id || fallbackId,
    origin: rocket.origin ?? 'local-generated',
    visualProfile: rocket.visualProfile ?? rocket.id ?? fallbackId,
  }))
}

function validateRocket(rocket, sourceName, profileKeys) {
  if (!rocket || typeof rocket !== 'object') {
    fail(`${sourceName}: rocket entry is not an object`)
    return
  }

  const requiredStringFields = [
    'configuration',
    'defaultPartId',
    'description',
    'id',
    'manufacturer',
    'name',
    'role',
    'status',
    'visualProfile',
  ]

  for (const field of requiredStringFields) {
    if (!rocket[field] || typeof rocket[field] !== 'string') {
      fail(`${sourceName}/${rocket.id ?? 'unknown'}: missing string field ${field}`)
    }
  }

  if (!rocket.stats || typeof rocket.stats !== 'object') {
    fail(`${sourceName}/${rocket.id}: missing stats`)
  } else {
    if (!(rocket.stats.heightM > 0)) fail(`${sourceName}/${rocket.id}: invalid heightM`)
    if (!(rocket.stats.diameterM > 0)) fail(`${sourceName}/${rocket.id}: invalid diameterM`)
    if (!Number.isInteger(rocket.stats.serialStages) || rocket.stats.serialStages < 1) {
      fail(`${sourceName}/${rocket.id}: invalid serialStages`)
    }
  }

  if (!Array.isArray(rocket.parts) || rocket.parts.length === 0) {
    fail(`${sourceName}/${rocket.id}: missing parts`)
  } else {
    const partIds = new Set()
    for (const part of rocket.parts) {
      if (!part.id || !part.label || !part.category || !part.description) {
        fail(`${sourceName}/${rocket.id}: part has missing required text fields`)
      }
      if (!Array.isArray(part.facts) || part.facts.length === 0) {
        fail(`${sourceName}/${rocket.id}/${part.id}: part facts must be non-empty`)
      }
      partIds.add(part.id)
    }

    if (!partIds.has(rocket.defaultPartId)) {
      fail(`${sourceName}/${rocket.id}: defaultPartId does not match a part id`)
    }
  }

  if (rocket.origin !== 'local-generated') {
    if (!Array.isArray(rocket.sources) || rocket.sources.length === 0) {
      fail(`${sourceName}/${rocket.id}: built-in/candidate rockets need sources`)
    }

    if (!profileKeys.has(rocket.visualProfile)) {
      fail(`${sourceName}/${rocket.id}: visualProfile is not registered`)
    }
  }
}

const builtInModule = loadTsModule(join(root, 'src/data/rockets.ts'))
const builtInRockets = builtInModule.rockets ?? []
const profileKeys = collectProfileKeys()
const seenIds = new Set()
const allRockets = [...builtInRockets]

for (const localModelPath of getLocalModelPaths()) {
  const module = loadTsModule(localModelPath)
  allRockets.push(...normalizeLocalModule(module, localIdFromPath(localModelPath)))
}

for (const rocket of allRockets) {
  if (seenIds.has(rocket.id)) fail(`duplicate rocket id: ${rocket.id}`)
  seenIds.add(rocket.id)
  validateRocket(rocket, rocket.origin ?? 'built-in', profileKeys)
}

const gitignore = readFileSync(join(root, '.gitignore'), 'utf8')
for (const ignoredPath of ['src/local-models', '.rockets3d-runs']) {
  if (!gitignore.includes(ignoredPath)) fail(`.gitignore must include ${ignoredPath}`)
}

if (failures.length > 0) {
  console.error('Rockets3D model checks failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`Checked ${allRockets.length} rocket models.`)
