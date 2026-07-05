export type Side = 'athens' | 'sparta'

export type Allegiance = Side | 'neutral'

export type MovementMode = 'land' | 'naval'

export type MovementProfile = 'leader' | 'land' | 'naval' | 'transport'

export type SpecialControlKey =
  | 'corinthianIsthmus'
  | 'naupactus'
  | 'byzantium'
  | 'amphipolis'

export type SpecialAllegianceKey = 'argos' | 'syracuse'

export type LocationKind = 'land' | 'coastal' | 'island' | 'polis' | 'port' | 'strait'

export interface Location {
  id: string
  name: string
  region: string
  kind: LocationKind
  x?: number
  y?: number
  color?: 'Green' | 'Red' | 'Yellow' | string
  hasFortress?: boolean
  sourceType?: string
  allegianceKey?: SpecialAllegianceKey
  controlKey?: SpecialControlKey
}

export interface LinkRequirement {
  controls?: SpecialControlKey[]
  option?: 'capeTaenarumSyracuse'
}

export interface Link {
  id: string
  from: string
  to: string
  modes: MovementMode[]
  cost: number
  bidirectional?: boolean
  label?: string
  requirement?: LinkRequirement
}

export interface MovementOptions {
  activeSide: Side
  movementProfile: MovementProfile
  allegiances: Record<SpecialAllegianceKey, Allegiance>
  controls: Record<SpecialControlKey, Allegiance>
  useCapeTaenarumSyracuse: boolean
  excludedLocationIds: string[]
}

export interface RouteLeg {
  from: Location
  to: Location
  link: Link
  mode: MovementMode
  cost: number
}

export interface RoutePath {
  id: string
  totalCost: number
  legs: RouteLeg[]
}

export interface RouteResult {
  status: 'ready' | 'same-location' | 'no-route'
  totalCost: number
  legs: RouteLeg[]
  routes: RoutePath[]
  visitedCount: number
  blockedReasons: string[]
}
