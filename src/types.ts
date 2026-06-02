export type RocketId =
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
  | 'zhuque-2'

export type PartId = string

export type RocketVisualProfile =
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
  | 'zhuque2'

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
  parts: RocketPart[]
  role: string
  sources: RocketSource[]
  stats: RocketStats
  status: string
  visualProfile: RocketVisualProfile
}
