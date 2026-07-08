export type BuiltInRocketId =
  | 'falcon-9'
  | 'starship'
  | 'electron'
  | 'new-glenn'
  | 'ariane-64'
  | 'sls-block-1'
  | 'vulcan-vc6'
  | 'long-march-5'
  | 'long-march-5b'
  | 'long-march-7'
  | 'long-march-2f'
  | 'long-march-10b'
  | 'zhuque-2'
  | 'zhuque-3'
  | 'long-march-12'
  | 'long-march-12b'

export type RocketId = BuiltInRocketId | (string & {})

export type PartId = string

export type BuiltInRocketVisualProfile =
  | 'falcon9'
  | 'starship'
  | 'electron'
  | 'newGlenn'
  | 'ariane64'
  | 'sls'
  | 'vulcan'
  | 'longMarch5'
  | 'longMarch5B'
  | 'longMarch7'
  | 'longMarch2F'
  | 'longMarch10B'
  | 'zhuque2'
  | 'zhuque3'
  | 'longMarch12'
  | 'longMarch12B'

export type RocketVisualProfile = BuiltInRocketVisualProfile | (string & {})

export type RocketModelOrigin =
  | 'built-in'
  | 'local-generated'
  | 'community-candidate'

export type SceneMode = 'inspect' | 'lineup'

export interface RocketPart {
  id: PartId
  label: string
  category: string
  description: string
  facts: string[]
}

export interface RocketSource {
  label: string
  note: string
  url: string
}

export interface RocketStats {
  diameterM: number
  engines: string
  heightM: number
  payloadLeoKg?: number
  propellant: string
  serialStages: number
  stageConfiguration: string
}

export interface RocketDefinition {
  configuration: string
  defaultPartId: PartId
  description: string
  id: RocketId
  manufacturer: string
  name: string
  origin?: RocketModelOrigin
  parts: RocketPart[]
  role: string
  shortName?: string
  sources: RocketSource[]
  stats: RocketStats
  status: string
  visualProfile: RocketVisualProfile
}
