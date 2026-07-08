import type { RocketDefinition } from '../types'
import type { LocalRocketDefinition, LocalRocketModule } from '../rocket-model/local-model-types'

const localModelModules = import.meta.glob<LocalRocketModule>(
  '../local-models/*/model.ts',
  { eager: true },
)

function localIdFromPath(path: string) {
  return path.match(/local-models\/([^/]+)\/model\.ts$/)?.[1]
}

function readLocalDefinitions(module: LocalRocketModule) {
  if (Array.isArray(module.default)) return module.default
  if (module.default) return [module.default]
  if (module.rockets) return module.rockets
  if (module.rocket) return [module.rocket]
  return []
}

function normalizeLocalRocket(
  rocket: LocalRocketDefinition,
  fallbackId: string,
): RocketDefinition {
  const id = rocket.id || fallbackId

  return {
    ...rocket,
    id,
    origin: rocket.origin ?? 'local-generated',
    visualProfile: rocket.visualProfile ?? id,
  }
}

export const localRockets: RocketDefinition[] = Object.entries(localModelModules)
  .flatMap(([path, module]) => {
    const fallbackId = localIdFromPath(path)
    if (!fallbackId) return []

    return readLocalDefinitions(module).map((rocket) =>
      normalizeLocalRocket(rocket, fallbackId),
    )
  })
