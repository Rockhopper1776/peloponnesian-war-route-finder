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
  destinationId: string,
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

  const adjacency = new Map<string, Array<{ nextId: string; link: Link; mode: MovementMode }>>()

  locations.forEach((location) => adjacency.set(location.id, []))

  links.forEach((link) => {
    const from = locationById.get(link.from)
    const to = locationById.get(link.to)

    if (!from || !to) {
      blockedReasons.push(`${getLinkName(link)} references a missing location.`)
      return
    }

    const fromBlock = options.excludedLocationIds.includes(from.id)
      ? `${from.name} is excluded.`
      : null
    const toBlock = getDestinationBlockReason(to, options, destination.id)
    const linkBlock = getLinkBlockReason(link, options)

    if (fromBlock || toBlock || linkBlock) {
      blockedReasons.push(...[fromBlock, toBlock, linkBlock].filter(isString))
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
