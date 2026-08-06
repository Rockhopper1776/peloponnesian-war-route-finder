import type {
  Link,
  Location,
  MovementMode,
  MovementOptions,
  MovementProfile,
  RouteLeg,
  RoutePath,
  RouteResult,
  Side,
} from '../domain/types'

interface QueueItem {
  id: string
  cost: number
}

interface PreviousStep {
  previousId: string
  link: Link
  mode: MovementMode
}

interface AdjacentStep {
  nextId: string
  link: Link
  mode: MovementMode
}

export function getOpposingSide(side: Side): Side {
  return side === 'athens' ? 'sparta' : 'athens'
}

export function getLocationBlockReason(
  location: Location,
  options: MovementOptions,
): string | null {
  if (options.excludedLocationIds.includes(location.id)) {
    return `${location.name} is excluded.`
  }

  if (
    location.allegianceKey &&
    options.allegiances[location.allegianceKey] === 'neutral'
  ) {
    return `${location.name} is neutral.`
  }

  if (
    location.controlKey &&
    options.controls[location.controlKey] !== options.activeSide
  ) {
    return `${location.name} is not controlled by the active side.`
  }

  return null
}

function getDestinationBlockReason(
  location: Location,
  options: MovementOptions,
  destinationId?: string,
): string | null {
  if (options.excludedLocationIds.includes(location.id)) {
    return `${location.name} is excluded.`
  }

  if (
    location.allegianceKey &&
    options.allegiances[location.allegianceKey] === 'neutral'
  ) {
    return `${location.name} is neutral.`
  }

  if (
    location.id !== destinationId &&
    location.controlKey &&
    options.controls[location.controlKey] !== options.activeSide
  ) {
    return `${location.name} is not controlled by the active side.`
  }

  return null
}

function chooseMode(link: Link, options: MovementOptions): MovementMode | null {
  const allowedModes = getAllowedModes(options.movementProfile)
  return link.modes.find((mode) => allowedModes.includes(mode)) ?? null
}

function getAllowedModes(profile: MovementProfile): MovementMode[] {
  if (profile === 'leader') {
    return ['land', 'naval']
  }

  if (profile === 'land') {
    return ['land']
  }

  return ['naval']
}

function getLinkBlockReason(link: Link, options: MovementOptions): string | null {
  if (!chooseMode(link, options)) {
    return `${getLinkName(link)} is not legal for this movement profile.`
  }

  if (
    link.requirement?.option === 'capeTaenarumSyracuse' &&
    !options.useCapeTaenarumSyracuse
  ) {
    return `${getLinkName(link)} is disabled.`
  }

  const blockedControl = link.requirement?.controls?.find(
    (control) => options.controls[control] !== options.activeSide,
  )

  if (blockedControl) {
    return `${getLinkName(link)} is not controlled by the active side.`
  }

  return null
}

function getLinkName(link: Link): string {
  return link.label ?? link.id
}

function collectUniqueReasons(reasons: string[]): string[] {
  return Array.from(new Set(reasons)).slice(0, 5)
}

function buildLegalAdjacency(
  locations: Location[],
  links: Link[],
  locationById: Map<string, Location>,
  options: MovementOptions,
  destinationId?: string,
  blockedReasons?: string[],
): Map<string, AdjacentStep[]> {
  const adjacency = new Map<string, AdjacentStep[]>()

  locations.forEach((location) => adjacency.set(location.id, []))

  links.forEach((link) => {
    const from = locationById.get(link.from)
    const to = locationById.get(link.to)

    if (!from || !to) {
      blockedReasons?.push(`${getLinkName(link)} references a missing location.`)
      return
    }

    const fromBlock = options.excludedLocationIds.includes(from.id)
      ? `${from.name} is excluded.`
      : null
    const toBlock = getDestinationBlockReason(to, options, destinationId)
    const linkBlock = getLinkBlockReason(link, options)

    if (fromBlock || toBlock || linkBlock) {
      blockedReasons?.push(...[fromBlock, toBlock, linkBlock].filter(isString))
      return
    }

    const mode = chooseMode(link, options)

    if (!mode) {
      return
    }

    adjacency.get(link.from)?.push({ nextId: link.to, link, mode })

    if (link.bidirectional !== false) {
      adjacency.get(link.to)?.push({ nextId: link.from, link, mode })
    }
  })

  return adjacency
}

export function canFindRoute(
  locations: Location[],
  links: Link[],
  startId: string,
  destinationId: string,
  options: MovementOptions,
): boolean {
  const locationById = new Map(locations.map((location) => [location.id, location]))
  const start = locationById.get(startId)
  const destination = locationById.get(destinationId)

  if (
    !start ||
    !destination ||
    start.id === destination.id ||
    options.excludedLocationIds.includes(start.id) ||
    options.excludedLocationIds.includes(destination.id)
  ) {
    return false
  }

  return collectReachableIds(
    start.id,
    buildLegalAdjacency(locations, links, locationById, options, destination.id),
  ).has(destination.id)
}

export function getValidDestinationIds(
  locations: Location[],
  links: Link[],
  startId: string,
  options: MovementOptions,
): Set<string> {
  const locationById = new Map(locations.map((location) => [location.id, location]))
  const start = locationById.get(startId)

  if (!start || options.excludedLocationIds.includes(start.id)) {
    return new Set()
  }

  // A controlled location may end a route but may not be crossed. First collect
  // every traversable destination, then check the few endpoint-only exceptions.
  const adjacency = buildLegalAdjacency(locations, links, locationById, options)
  const reachableIds = collectReachableIds(start.id, adjacency)

  locations.forEach((location) => {
    if (
      location.controlKey &&
      options.controls[location.controlKey] !== options.activeSide &&
      canFindRoute(locations, links, start.id, location.id, options)
    ) {
      reachableIds.add(location.id)
    }
  })

  reachableIds.delete(start.id)
  return reachableIds
}

export function getValidOriginIds(
  locations: Location[],
  links: Link[],
  destinationId: string,
  options: MovementOptions,
): Set<string> {
  const locationById = new Map(locations.map((location) => [location.id, location]))
  const destination = locationById.get(destinationId)

  if (!destination || options.excludedLocationIds.includes(destination.id)) {
    return new Set()
  }

  const adjacency = buildLegalAdjacency(
    locations,
    links,
    locationById,
    options,
    destination.id,
  )
  const reverseAdjacency = new Map<string, AdjacentStep[]>()

  // Reversing the already-filtered graph finds every legal origin in one pass.
  locations.forEach((location) => reverseAdjacency.set(location.id, []))
  adjacency.forEach((steps, fromId) => {
    steps.forEach((step) => {
      reverseAdjacency.get(step.nextId)?.push({
        nextId: fromId,
        link: step.link,
        mode: step.mode,
      })
    })
  })

  const validOriginIds = collectReachableIds(destination.id, reverseAdjacency)
  validOriginIds.delete(destination.id)
  return validOriginIds
}

function collectReachableIds(
  startId: string,
  adjacency: Map<string, AdjacentStep[]>,
): Set<string> {
  const pendingIds = [startId]
  const reachableIds = new Set<string>()

  while (pendingIds.length > 0) {
    const currentId = pendingIds.shift()

    if (!currentId || reachableIds.has(currentId)) {
      continue
    }

    reachableIds.add(currentId)
    adjacency.get(currentId)?.forEach(({ nextId }) => {
      if (!reachableIds.has(nextId)) {
        pendingIds.push(nextId)
      }
    })
  }

  return reachableIds
}

export function findRoute(
  locations: Location[],
  links: Link[],
  startId: string,
  destinationId: string,
  options: MovementOptions,
): RouteResult {
  const locationById = new Map(locations.map((location) => [location.id, location]))
  const start = locationById.get(startId)
  const destination = locationById.get(destinationId)
  const blockedReasons: string[] = []

  if (!start || !destination) {
    return {
      status: 'no-route',
      totalCost: 0,
      legs: [],
      routes: [],
      visitedCount: 0,
      blockedReasons: ['Start or destination is missing from the map data.'],
    }
  }

  if (start.id === destination.id) {
    return {
      status: 'same-location',
      totalCost: 0,
      legs: [],
      routes: [
        {
          id: start.id,
          totalCost: 0,
          legs: [],
        },
      ],
      visitedCount: 1,
      blockedReasons: [],
    }
  }

  const startBlock = options.excludedLocationIds.includes(start.id)
    ? `${start.name} is excluded.`
    : null
  const destinationBlock = options.excludedLocationIds.includes(destination.id)
    ? `${destination.name} is excluded.`
    : null

  if (startBlock || destinationBlock) {
    return {
      status: 'no-route',
      totalCost: 0,
      legs: [],
      routes: [],
      visitedCount: 0,
      blockedReasons: collectUniqueReasons(
        [startBlock, destinationBlock].filter((reason): reason is string => Boolean(reason)),
      ),
    }
  }

  const adjacency = buildLegalAdjacency(
    locations,
    links,
    locationById,
    options,
    destination.id,
    blockedReasons,
  )

  const queue: QueueItem[] = [{ id: start.id, cost: 0 }]
  const costs = new Map<string, number>([[start.id, 0]])
  const previous = new Map<string, PreviousStep[]>()
  const visited = new Set<string>()
  let bestDestinationCost: number | undefined

  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost)
    const current = queue.shift()

    if (!current || visited.has(current.id)) {
      continue
    }

    if (bestDestinationCost !== undefined && current.cost > bestDestinationCost) {
      break
    }

    visited.add(current.id)

    if (current.id === destination.id) {
      bestDestinationCost = current.cost
      continue
    }

    adjacency.get(current.id)?.forEach(({ nextId, link, mode }) => {
      if (visited.has(nextId)) {
        return
      }

      const nextCost = current.cost + link.cost
      const knownCost = costs.get(nextId)

      if (bestDestinationCost !== undefined && nextCost > bestDestinationCost) {
        return
      }

      if (knownCost === undefined || nextCost < knownCost) {
        costs.set(nextId, nextCost)
        previous.set(nextId, [{ previousId: current.id, link, mode }])
        queue.push({ id: nextId, cost: nextCost })
        return
      }

      if (nextCost === knownCost) {
        const steps = previous.get(nextId) ?? []
        steps.push({ previousId: current.id, link, mode })
        previous.set(nextId, steps)
      }
    })
  }

  const totalCost = costs.get(destination.id)

  if (totalCost === undefined) {
    return {
      status: 'no-route',
      totalCost: 0,
      legs: [],
      routes: [],
      visitedCount: visited.size,
      blockedReasons: collectUniqueReasons(blockedReasons),
    }
  }

  const routes = buildShortestRoutes(
    start.id,
    destination.id,
    previous,
    locationById,
    totalCost,
  )
  const legs = routes[0]?.legs ?? []

  return {
    status: 'ready',
    totalCost,
    legs,
    routes,
    visitedCount: visited.size,
    blockedReasons: collectUniqueReasons(blockedReasons),
  }
}

function isString(value: string | null): value is string {
  return typeof value === 'string'
}

function buildShortestRoutes(
  startId: string,
  destinationId: string,
  previous: Map<string, PreviousStep[]>,
  locationById: Map<string, Location>,
  totalCost: number,
): RoutePath[] {
  const buildLegs = (cursorId: string): RouteLeg[][] => {
    if (cursorId === startId) {
      return [[]]
    }

    const steps = previous.get(cursorId) ?? []

    return steps.flatMap((step) => {
      const from = locationById.get(step.previousId)
      const to = locationById.get(cursorId)

      if (!from || !to) {
        return []
      }

      const leg: RouteLeg = {
        from,
        to,
        link: step.link,
        mode: step.mode,
        cost: step.link.cost,
      }

      return buildLegs(step.previousId).map((legs) => [...legs, leg])
    })
  }

  return buildLegs(destinationId)
    .map((legs, index) => ({
      id: `route-${index + 1}`,
      totalCost,
      legs,
    }))
    .sort((a, b) => getRouteSortKey(a).localeCompare(getRouteSortKey(b)))
}

function getRouteSortKey(route: RoutePath): string {
  return route.legs.map((leg) => `${leg.from.name}>${leg.to.name}`).join('|')
}
