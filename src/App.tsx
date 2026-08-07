import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { defaultOptions, links, locations } from './data/peloponnesianWarMap'
import { mapCoordinates } from './data/mapCoordinates'
import type { MapCoordinate } from './data/mapCoordinates'
import type {
  Allegiance,
  Location,
  MovementMode,
  MovementProfile,
  MovementOptions,
  RoutePath,
  Side,
  SpecialAllegianceKey,
  SpecialControlKey,
} from './domain/types'
import { findRoute, getValidDestinationIds, getValidOriginIds } from './lib/routing'
import boardMap from '../PelopWar_map-120.jpg'
import './App.css'

const sideLabels: Record<Side, string> = {
  athens: 'Athens',
  sparta: 'Sparta',
}

const allegianceLabels: Record<Allegiance, string> = {
  athens: 'Athens',
  sparta: 'Sparta',
  neutral: 'Neutral',
}

const modeLabels: Record<MovementMode, string> = {
  land: 'Land',
  naval: 'Naval',
}

const movementProfileLabels: Record<MovementProfile, string> = {
  leader: 'Leader only',
  land: 'Land expedition',
  naval: 'Naval expedition',
  transport: 'Land carried by naval SPs',
}

const movementProfileNotes: Record<MovementProfile, string> = {
  leader: 'Leaders may use any LOC type.',
  land: 'Uses Land and Combined LOCs.',
  naval: 'Uses Naval and Combined LOCs.',
  transport: 'Uses Naval and Combined LOCs; assumes naval SPs can carry all land SPs.',
}

const specialControls: Array<[SpecialControlKey, string]> = [
  ['corinthianIsthmus', 'Corinth and Cenchrae'],
  ['naupactus', 'Naupactus'],
  ['byzantium', 'Byzantium'],
  ['amphipolis', 'Amphipolis'],
]

const specialAllegiances: Array<[SpecialAllegianceKey, string]> = [
  ['argos', 'Argos'],
  ['syracuse', 'Syracuse'],
]

const locationById = new Map(locations.map((location) => [location.id, location]))
const mapWidth = 4080
const mapHeight = 2640
const coordinateOverrideStorageKey = 'peloponnesian-war-route-finder.map-coordinate-overrides'
const routeMinZoom = 1
const routeMaxZoom = 3
const routeZoomStep = 0.25
const routeValidityStatusId = 'route-validity-status'
const validDestinationMessage =
  'That destination is valid with the selected movement settings'
const invalidDestinationMessage =
  'That destination is not a valid destination with the selected movement settings'
const canUsePinMode = import.meta.env.DEV || import.meta.env.VITE_ENABLE_PIN_MODE === 'true'
type LocationInputValidity = 'neutral' | 'valid' | 'invalid'
type RouteMapPoint = { location: Location; coordinate: MapCoordinate }
type RouteSvgPoint = RouteMapPoint & { x: number; y: number }
type RouteLabelPlacement = {
  point: RouteSvgPoint
  labelX: number
  labelY: number
  connectorStartX: number
  connectorStartY: number
  connectorEndX: number
  connectorEndY: number
}
type MapPan = { x: number; y: number }
type RouteLocationTooltip = {
  location: Location
  routeIndex: number
  x: number
  y: number
  placement: 'above' | 'below'
}
type RoutePanDrag = {
  pointerId: number
  startClientX: number
  startClientY: number
  startPan: MapPan
}
const routeLabelRadius = 48
const routeLabelGap = 132
const routeLabelCandidates: MapPan[] = [
  { x: routeLabelGap, y: -routeLabelGap },
  { x: -routeLabelGap, y: -routeLabelGap },
  { x: routeLabelGap, y: routeLabelGap },
  { x: -routeLabelGap, y: routeLabelGap },
  { x: 0, y: -routeLabelGap * 1.15 },
  { x: routeLabelGap * 1.15, y: 0 },
  { x: -routeLabelGap * 1.15, y: 0 },
  { x: 0, y: routeLabelGap * 1.15 },
]

function App() {
  const [routeMapStageElement, setRouteMapStageElement] = useState<HTMLDivElement | null>(null)
  const [requestedPinMode, setRequestedPinMode] = useState(false)
  const isPinMode = canUsePinMode && requestedPinMode
  const [originId, setOriginId] = useState('')
  const [destinationId, setDestinationId] = useState('')
  const [originDraftValidity, setOriginDraftValidity] =
    useState<LocationInputValidity>('neutral')
  const [destinationDraftValidity, setDestinationDraftValidity] =
    useState<LocationInputValidity>('neutral')
  const [routeFieldResetKey, setRouteFieldResetKey] = useState(0)
  const [pendingExcludeId, setPendingExcludeId] = useState('Corcyra')
  const [options, setOptions] = useState<MovementOptions>(defaultOptions)
  const [routeSelection, setRouteSelection] = useState({ key: '', index: 0 })
  const [pinLocationId, setPinLocationId] = useState('Athens')
  const [pinZoom, setPinZoom] = useState(1.75)
  const [routeZoom, setRouteZoom] = useState(routeMinZoom)
  const [routePan, setRoutePan] = useState<MapPan>({ x: 0, y: 0 })
  const [routePanDrag, setRoutePanDrag] = useState<RoutePanDrag | null>(null)
  const [routeTooltip, setRouteTooltip] = useState<RouteLocationTooltip | null>(null)
  const [pinStatus, setPinStatus] = useState('')
  const [coordinateOverrides, setCoordinateOverrides] = useState(loadCoordinateOverrides)
  const activeMapCoordinates = useMemo(
    () => ({ ...mapCoordinates, ...coordinateOverrides }),
    [coordinateOverrides],
  )
  const routeSelectionKey = useMemo(
    () => getRouteSelectionKey(originId, destinationId, options),
    [destinationId, options, originId],
  )

  useEffect(() => {
    window.localStorage.setItem(
      coordinateOverrideStorageKey,
      JSON.stringify(coordinateOverrides),
    )
  }, [coordinateOverrides])

  const hasRouteEndpoints = Boolean(originId && destinationId)
  const route = useMemo(
    () =>
      hasRouteEndpoints
        ? findRoute(locations, links, originId, destinationId, options)
        : {
            status: 'no-route' as const,
            totalCost: 0,
            legs: [],
            routes: [],
            visitedCount: 0,
            blockedReasons: [],
          },
    [destinationId, hasRouteEndpoints, options, originId],
  )
  const validDestinationIds = useMemo(
    () =>
      originId
        ? getValidDestinationIds(locations, links, originId, options)
        : undefined,
    [options, originId],
  )
  const validOriginIds = useMemo(
    () =>
      destinationId
        ? getValidOriginIds(locations, links, destinationId, options)
        : undefined,
    [destinationId, options],
  )
  const draftValidities = [originDraftValidity, destinationDraftValidity]
  const routeInputValidity: LocationInputValidity = hasRouteEndpoints
    ? route.status === 'ready'
      ? 'valid'
      : 'invalid'
    : draftValidities.includes('invalid')
      ? 'invalid'
      : draftValidities.includes('valid')
        ? 'valid'
        : 'neutral'
  const showInvalidDestinationCard = routeInputValidity === 'invalid'
  const routeValidityStatus =
    routeInputValidity === 'valid'
      ? validDestinationMessage
      : routeInputValidity === 'invalid'
        ? invalidDestinationMessage
        : ''
  const selectedRouteIndex =
    routeSelection.key === routeSelectionKey ? routeSelection.index : 0
  const selectedRoute =
    route.routes.length > 0
      ? route.routes[Math.min(selectedRouteIndex, route.routes.length - 1)]
      : undefined

  const routeLocations = useMemo(() => {
    if (route.status !== 'ready' || !selectedRoute) {
      return []
    }

    const origin = locationById.get(originId)
    return [origin, ...selectedRoute.legs.map((leg) => leg.to)].filter(
      (location): location is Location => Boolean(location),
    )
  }, [originId, route.status, selectedRoute])
  const routePoints = routeLocations
    .map((location) => ({
      location,
      coordinate: activeMapCoordinates[location.id],
    }))
    .filter((point): point is RouteMapPoint => Boolean(point.coordinate))
  const routeSvgPoints = routePoints.map((point) => ({
    ...point,
    x: toMapX(point.coordinate.x),
    y: toMapY(point.coordinate.y),
  }))
  const routePolyline = routeSvgPoints
    .map((point) => `${point.x},${point.y}`)
    .join(' ')
  const routeLabelPlacements = placeRouteLabels(routeSvgPoints)

  const availableExcludeLocations = locations.filter(
    (location) =>
      location.id !== originId &&
      location.id !== destinationId &&
      !options.excludedLocationIds.includes(location.id),
  )
  const activePendingExcludeId = availableExcludeLocations.some(
    (location) => location.id === pendingExcludeId,
  )
    ? pendingExcludeId
    : (availableExcludeLocations[0]?.id ?? '')
  const originName = locationById.get(originId)?.name
  const destinationName = locationById.get(destinationId)?.name
  const routeSummaryLabel =
    originName && destinationName ? `${originName} to ${destinationName}` : 'Choose route endpoints'
  const routeCountLabel = hasRouteEndpoints ? getRouteCountLabel(route.routes.length) : 'Awaiting route'
  const pinLocation: Location = locationById.get(pinLocationId) ?? locations[0]
  const selectedPinCoordinate = activeMapCoordinates[pinLocation.id]
  const selectedPinIsRefined = Boolean(coordinateOverrides[pinLocation.id])
  const pinMarkerPoints = locations
    .map(
      (location): { location: Location; coordinate: MapCoordinate | undefined } => ({
      location,
      coordinate: activeMapCoordinates[location.id],
    }),
    )
    .filter((point): point is RouteMapPoint => Boolean(point.coordinate))
  const refinedPinCount = Object.keys(coordinateOverrides).length
  const pinExportSource = useMemo(
    () => createMapCoordinatesSource(activeMapCoordinates),
    [activeMapCoordinates],
  )
  const mapStageStyle = isPinMode
    ? ({ '--pin-zoom': pinZoom } as CSSProperties)
    : undefined
  const routeMapCanvasStyle = !isPinMode
    ? ({
        '--route-pan-x': `${routePan.x}px`,
        '--route-pan-y': `${routePan.y}px`,
        '--route-zoom': routeZoom,
      } as CSSProperties)
    : undefined
  const routeMapIsZoomed = !isPinMode && routeZoom > routeMinZoom
  const routeViewIsReset =
    routeZoom === routeMinZoom && routePan.x === 0 && routePan.y === 0
  const mapStageClassName = [
    'map-stage',
    isPinMode ? 'pin-map-stage' : 'route-map-stage',
    routeMapIsZoomed ? 'route-map-zoomed' : '',
    routePanDrag ? 'route-map-panning' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const updateOptions = (nextOptions: Partial<MovementOptions>) => {
    setOptions((current) => ({ ...current, ...nextOptions }))
  }

  const updateRouteZoom = useCallback((
    nextZoom: number,
    stageElement: HTMLDivElement | null = routeMapStageElement,
  ) => {
    setRouteTooltip(null)
    const clampedZoom = clampRouteZoom(nextZoom)
    setRouteZoom(clampedZoom)
    setRoutePan((current) => clampRoutePan(current, clampedZoom, stageElement))
  }, [routeMapStageElement])

  const adjustRouteZoom = (change: number) => {
    updateRouteZoom(routeZoom + change)
  }

  const resetRouteView = () => {
    setRouteZoom(routeMinZoom)
    setRoutePan({ x: 0, y: 0 })
    setRoutePanDrag(null)
    setRouteTooltip(null)
  }

  useEffect(() => {
    const stageElement = routeMapStageElement

    if (!stageElement || isPinMode) {
      return
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      updateRouteZoom(
        routeZoom + (event.deltaY < 0 ? routeZoomStep : -routeZoomStep),
        stageElement,
      )
    }

    stageElement.addEventListener('wheel', handleWheel, { passive: false })
    return () => stageElement.removeEventListener('wheel', handleWheel)
  }, [isPinMode, routeMapStageElement, routeZoom, updateRouteZoom])

  const startRoutePan = (event: PointerEvent<HTMLDivElement>) => {
    if (isPinMode || routeZoom <= routeMinZoom || event.button !== 0) {
      return
    }

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    setRouteTooltip(null)
    setRoutePanDrag({
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startPan: routePan,
    })
  }

  const moveRoutePan = (event: PointerEvent<HTMLDivElement>) => {
    if (!routePanDrag || routePanDrag.pointerId !== event.pointerId) {
      return
    }

    event.preventDefault()
    const nextPan = {
      x: routePanDrag.startPan.x + event.clientX - routePanDrag.startClientX,
      y: routePanDrag.startPan.y + event.clientY - routePanDrag.startClientY,
    }
    setRoutePan(clampRoutePan(nextPan, routeZoom, event.currentTarget))
  }

  const finishRoutePan = (event: PointerEvent<HTMLDivElement>) => {
    if (!routePanDrag || routePanDrag.pointerId !== event.pointerId) {
      return
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setRoutePanDrag(null)
  }

  const showRouteTooltip = (
    location: Location,
    routeIndex: number,
    targetElement: SVGGraphicsElement,
    stageElement: HTMLDivElement,
  ) => {
    const stageRect = stageElement.getBoundingClientRect()
    const targetRect = targetElement.getBoundingClientRect()
    const rawX = targetRect.left + targetRect.width / 2 - stageRect.left
    const rawY = targetRect.top + targetRect.height / 2 - stageRect.top
    const horizontalMargin = Math.min(170, Math.max(24, stageRect.width / 2 - 16))

    setRouteTooltip({
      location,
      routeIndex,
      x: clampNumber(rawX, horizontalMargin, stageRect.width - horizontalMargin),
      y: clampNumber(rawY, 24, stageRect.height - 24),
      placement: rawY < 170 ? 'below' : 'above',
    })
  }

  const showRouteTooltipFromTarget = (
    location: Location,
    routeIndex: number,
    targetElement: SVGGraphicsElement,
  ) => {
    if (!routeMapStageElement) {
      return
    }

    showRouteTooltip(location, routeIndex, targetElement, routeMapStageElement)
  }

  const updateSelectedPin = (event: PointerEvent<HTMLDivElement>) => {
    if (!isPinMode || event.button !== 0) {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = roundMapPercent(((event.clientX - rect.left) / rect.width) * 100)
    const y = roundMapPercent(((event.clientY - rect.top) / rect.height) * 100)
    const previous = activeMapCoordinates[pinLocation.id]

    setCoordinateOverrides((current) => ({
      ...current,
      [pinLocation.id]: {
        grid: previous?.grid ?? 'custom',
        x,
        y,
      },
    }))
    setPinStatus(`${pinLocation.name}: ${formatCoordinate(x)}, ${formatCoordinate(y)}`)
  }

  const selectAdjacentPin = (direction: -1 | 1) => {
    const currentIndex = locations.findIndex((location) => location.id === pinLocation.id)
    const nextIndex = (currentIndex + direction + locations.length) % locations.length
    setPinLocationId(locations[nextIndex].id)
  }

  const resetSelectedPin = () => {
    setCoordinateOverrides((current) => {
      const next = { ...current }
      delete next[pinLocation.id]
      return next
    })
    setPinStatus(`${pinLocation.name}: grid coordinate`)
  }

  const clearAllPinOverrides = () => {
    setCoordinateOverrides({})
    setPinStatus('All pins reset')
  }

  const copyPinExport = async () => {
    try {
      await navigator.clipboard.writeText(pinExportSource)
      setPinStatus('Coordinate file copied')
    } catch {
      setPinStatus('Copy unavailable')
    }
  }

  const updateAllegiance = (key: SpecialAllegianceKey, value: Allegiance) => {
    setOptions((current) => ({
      ...current,
      allegiances: {
        ...current.allegiances,
        [key]: value,
      },
    }))
  }

  const updateControl = (key: SpecialControlKey, value: Allegiance) => {
    setOptions((current) => ({
      ...current,
      controls: {
        ...current.controls,
        [key]: value,
      },
    }))
  }

  const addExcludedLocation = () => {
    if (!activePendingExcludeId || options.excludedLocationIds.includes(activePendingExcludeId)) {
      return
    }

    setOptions((current) => ({
      ...current,
      excludedLocationIds: [...current.excludedLocationIds, activePendingExcludeId],
    }))

    const nextLocation = availableExcludeLocations.find(
      (location) => location.id !== activePendingExcludeId,
    )
    setPendingExcludeId(nextLocation?.id ?? '')
  }

  const removeExcludedLocation = (locationId: string) => {
    setOptions((current) => ({
      ...current,
      excludedLocationIds: current.excludedLocationIds.filter((id) => id !== locationId),
    }))
  }

  const swapRouteEndpoints = () => {
    if (!originId && !destinationId) {
      return
    }

    setOriginId(destinationId)
    setDestinationId(originId)
    setOriginDraftValidity('neutral')
    setDestinationDraftValidity('neutral')
    setRouteFieldResetKey((current) => current + 1)
    setRouteTooltip(null)
  }

  const resetOptions = () => {
    setOptions(defaultOptions)
    setOriginId('')
    setDestinationId('')
    setOriginDraftValidity('neutral')
    setDestinationDraftValidity('neutral')
    setRouteFieldResetKey((current) => current + 1)
    setPendingExcludeId('Corcyra')
    resetRouteView()
  }

  const selectRandomRoute = () => {
    if (route.routes.length === 0) {
      return
    }

    setRouteSelection({
      key: routeSelectionKey,
      index: Math.floor(Math.random() * route.routes.length),
    })
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="app-title-group">
          <h1>Peloponnesian War</h1>
          <p className="game-credit">
            Designed by <strong>Mark Herman</strong> | Published by <strong>GMT Games</strong>
          </p>
        </div>
        <div className="app-tool-mark" aria-label="Route Finder">
          <span>Route Finder</span>
        </div>
      </header>

      <section
        className={`workspace${isPinMode ? ' pin-workspace' : ''}`}
        aria-label="Route finder workspace"
      >
        <aside
          className="control-panel"
          key={isPinMode ? 'pin-controls' : 'route-controls'}
          aria-label="Route controls"
        >
          {isPinMode ? (
            <>
              <div className="control-section">
                <h2>Pin</h2>
                <label htmlFor="pin-location-select">
                  Location
                  <select
                    id="pin-location-select"
                    value={pinLocation.id}
                    onChange={(event) => setPinLocationId(event.target.value)}
                  >
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="pin-nav-row">
                  <button
                    className="secondary-action"
                    type="button"
                    onClick={() => selectAdjacentPin(-1)}
                  >
                    Previous
                  </button>
                  <button
                    className="secondary-action"
                    type="button"
                    onClick={() => selectAdjacentPin(1)}
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="control-section">
                <h2>Position</h2>
                <div className="pin-coordinate-readout">
                  <span>X</span>
                  <strong>{formatCoordinate(selectedPinCoordinate?.x)}</strong>
                  <span>Y</span>
                  <strong>{formatCoordinate(selectedPinCoordinate?.y)}</strong>
                </div>
                <span className={selectedPinIsRefined ? 'pin-state refined' : 'pin-state'}>
                  {selectedPinIsRefined ? 'Refined' : 'Grid'}
                </span>
                <button className="secondary-action full-action" type="button" onClick={resetSelectedPin}>
                  Reset pin
                </button>
              </div>

              <div className="control-section">
                <h2>View</h2>
                <label>
                  Zoom
                  <input
                    max="3"
                    min="1"
                    step="0.25"
                    type="range"
                    value={pinZoom}
                    onChange={(event) => setPinZoom(Number(event.target.value))}
                  />
                </label>
                <div className="pin-zoom-value">{pinZoom.toFixed(2)}x</div>
              </div>

              <div className="control-section">
                <h2>Progress</h2>
                <div className="pin-progress">
                  <strong>{refinedPinCount}</strong>
                  <span>refined</span>
                </div>
                <button className="secondary-action full-action" type="button" onClick={clearAllPinOverrides}>
                  Clear refinements
                </button>
              </div>

              <div className="control-section">
                <h2>Export</h2>
                <button className="secondary-action full-action" type="button" onClick={copyPinExport}>
                  Copy coordinate file
                </button>
                <p className="control-note">{pinStatus || `${pinLocation.name} selected`}</p>
                <details className="pin-export-details">
                  <summary>Coordinate file</summary>
                  <textarea className="coordinate-export" readOnly value={pinExportSource} />
                </details>
              </div>

              {canUsePinMode && (
                <div className="control-section optional-section">
                  <h2>Optional</h2>
                  <button
                    className="secondary-action full-action optional-mode-action"
                    type="button"
                    onClick={() => setRequestedPinMode(false)}
                  >
                    Route Mode
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="control-section">
                <h2>Route Options</h2>
                <label>
                  Active side
                  <select
                    value={options.activeSide}
                    onChange={(event) =>
                      updateOptions({ activeSide: event.target.value as Side })
                    }
                  >
                    {(Object.keys(sideLabels) as Side[]).map((side) => (
                      <option key={side} value={side}>
                        {sideLabels[side]}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Moving force
                  <select
                    value={options.movementProfile}
                    onChange={(event) =>
                      updateOptions({
                        movementProfile: event.target.value as MovementProfile,
                      })
                    }
                  >
                    {(Object.keys(movementProfileLabels) as MovementProfile[]).map((profile) => (
                      <option key={profile} value={profile}>
                        {movementProfileLabels[profile]}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="control-note">{movementProfileNotes[options.movementProfile]}</p>
                <div className="route-option-group">
                  <h3>Allegiance</h3>
                  {specialAllegiances.map(([key, label]) => (
                    <label key={key}>
                      {label}
                      <select
                        value={options.allegiances[key]}
                        onChange={(event) => updateAllegiance(key, event.target.value as Allegiance)}
                      >
                        {(Object.keys(allegianceLabels) as Allegiance[]).map((allegiance) => (
                          <option key={allegiance} value={allegiance}>
                            {allegianceLabels[allegiance]}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
                <div className="route-option-group">
                  <h3>Control</h3>
                  {specialControls.map(([key, label]) => (
                    <label key={key}>
                      {label}
                      <select
                        value={options.controls[key]}
                        onChange={(event) => updateControl(key, event.target.value as Allegiance)}
                      >
                        {(Object.keys(allegianceLabels) as Allegiance[]).map((allegiance) => (
                          <option key={allegiance} value={allegiance}>
                            {allegianceLabels[allegiance]}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                  <label className="check-control">
                    <input
                      checked={options.useCapeTaenarumSyracuse}
                      type="checkbox"
                      onChange={(event) =>
                        updateOptions({ useCapeTaenarumSyracuse: event.target.checked })
                      }
                    />
                    Cape Taenarum to Syracuse
                  </label>
                  <p className="control-note">
                    Cape passage is player-side only; resolve its storm roll after selection.
                  </p>
                </div>
              </div>

              <div className="control-section">
                <h2>Route</h2>
                <div className="route-endpoint-controls">
                  <LocationSearchField
                    fieldId="origin-select"
                    inputValidity={routeInputValidity}
                    key={`origin-${routeFieldResetKey}`}
                    label="From"
                    locations={locations}
                    validationDescriptionId={routeValidityStatusId}
                    validLocationIds={validOriginIds}
                    value={originId}
                    onChange={setOriginId}
                    onDraftValidityChange={setOriginDraftValidity}
                  />
                  <button
                    aria-label="Swap From and To locations"
                    className="secondary-action route-swap-action"
                    disabled={!originId && !destinationId}
                    title="Swap From and To locations"
                    type="button"
                    onClick={swapRouteEndpoints}
                  >
                    <svg
                      aria-hidden="true"
                      className="route-swap-icon"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 19V5m0 0L4 9m4-4 4 4" />
                      <path d="M16 5v14m0 0 4-4m-4 4-4-4" />
                    </svg>
                  </button>
                  <LocationSearchField
                    fieldId="destination-select"
                    inputValidity={routeInputValidity}
                    key={`destination-${routeFieldResetKey}`}
                    label="To"
                    locations={locations}
                    validationDescriptionId={routeValidityStatusId}
                    validLocationIds={validDestinationIds}
                    value={destinationId}
                    onChange={setDestinationId}
                    onDraftValidityChange={setDestinationDraftValidity}
                  />
                </div>
                <p
                  aria-live="polite"
                  className="visually-hidden"
                  id={routeValidityStatusId}
                >
                  {routeValidityStatus}
                </p>
                <button
                  className="secondary-action app-reset-action route-reset-action"
                  type="button"
                  onClick={resetOptions}
                >
                  Reset
                </button>
              </div>

              <div className="control-section optional-section">
                <h2>Optional</h2>
                <div className="optional-control">
                  <span className="optional-control-title">Exclude</span>
                  <div className="exclude-row">
                    <select
                      aria-label="Location to exclude"
                      value={activePendingExcludeId}
                      onChange={(event) => setPendingExcludeId(event.target.value)}
                    >
                      {availableExcludeLocations.map((location) => (
                        <option key={location.id} value={location.id}>
                          {location.name}
                        </option>
                      ))}
                    </select>
                    <button
                      className="secondary-action"
                      disabled={!activePendingExcludeId || availableExcludeLocations.length === 0}
                      type="button"
                      onClick={addExcludedLocation}
                    >
                      Add
                    </button>
                  </div>
                  {options.excludedLocationIds.length > 0 && (
                    <div className="chip-list" aria-label="Excluded locations">
                      {options.excludedLocationIds.map((locationId) => (
                        <button
                          className="chip"
                          key={locationId}
                          type="button"
                          onClick={() => removeExcludedLocation(locationId)}
                        >
                          {locationById.get(locationId)?.name ?? locationId}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {canUsePinMode && (
                  <button
                    className="secondary-action full-action optional-mode-action"
                    type="button"
                    onClick={() => setRequestedPinMode(true)}
                  >
                    Pin Mode
                  </button>
                )}
              </div>
            </>
          )}
        </aside>

        <section className="board-panel" aria-label="Route overview">
          <div className="map-meta">
            <div>
              {isPinMode && <p className="eyebrow">Map Pin Editor</p>}
              <h2>
                {isPinMode
                  ? pinLocation.name
                  : route.status === 'ready' && selectedRoute
                  ? `${selectedRoute.legs.length + 1} locations`
                  : hasRouteEndpoints
                    ? 'No path'
                    : 'Select route'}
              </h2>
            </div>
            <div className="map-meta-actions">
              {!isPinMode && (
                <div className="map-view-controls" aria-label="Map view controls">
                  <button
                    aria-label="Zoom out"
                    className="map-icon-action"
                    disabled={routeZoom <= routeMinZoom}
                    title="Zoom out"
                    type="button"
                    onClick={() => adjustRouteZoom(-routeZoomStep)}
                  >
                    -
                  </button>
                  <label className="map-zoom-control">
                    Zoom
                    <input
                      aria-label="Map zoom"
                      max={routeMaxZoom}
                      min={routeMinZoom}
                      step={routeZoomStep}
                      type="range"
                      value={routeZoom}
                      onChange={(event) => updateRouteZoom(Number(event.target.value))}
                    />
                  </label>
                  <strong className="map-zoom-readout">{routeZoom.toFixed(2)}x</strong>
                  <button
                    aria-label="Zoom in"
                    className="map-icon-action"
                    disabled={routeZoom >= routeMaxZoom}
                    title="Zoom in"
                    type="button"
                    onClick={() => adjustRouteZoom(routeZoomStep)}
                  >
                    +
                  </button>
                  <button
                    className="secondary-action map-reset-action"
                    disabled={routeViewIsReset}
                    type="button"
                    onClick={resetRouteView}
                  >
                    Reset View
                  </button>
                </div>
              )}
              <span>
                {isPinMode
                  ? `${refinedPinCount} refined`
                  : routeCountLabel}
              </span>
            </div>
          </div>

          <div
            className={mapStageClassName}
            key={isPinMode ? 'pin-map' : 'route-map'}
            ref={setRouteMapStageElement}
            style={mapStageStyle}
            onPointerCancel={finishRoutePan}
            onPointerDown={startRoutePan}
            onPointerLeave={finishRoutePan}
            onPointerMove={moveRoutePan}
            onPointerUp={finishRoutePan}
          >
            <div
              className={`map-canvas${!isPinMode ? ' route-map-canvas' : ''}`}
              role={isPinMode ? 'button' : undefined}
              style={routeMapCanvasStyle}
              tabIndex={isPinMode ? 0 : undefined}
              onPointerDown={updateSelectedPin}
            >
              <img className="board-map-image" src={boardMap} alt="Peloponnesian War board map" />
              <svg
                className="route-overlay"
                viewBox={`0 0 ${mapWidth} ${mapHeight}`}
                aria-label={isPinMode ? 'Map pin overlay' : 'Selected route overlay'}
              >
                {!isPinMode && routePolyline && (
                  <polyline className="route-overlay-line" points={routePolyline} />
                )}
                {!isPinMode &&
                  routeSvgPoints.map(({ location, x, y }, index) => (
                    <g className="route-overlay-point" key={`${location.id}-${index}`}>
                      <circle
                        aria-label={getRouteLocationAriaLabel(location, index, routeSvgPoints.length)}
                        cx={x}
                        cy={y}
                        r={index === 0 || index === routeSvgPoints.length - 1 ? 44 : 34}
                        role="img"
                        tabIndex={0}
                        onBlur={() => setRouteTooltip(null)}
                        onClick={(event) =>
                          showRouteTooltipFromTarget(location, index, event.currentTarget)
                        }
                        onFocus={(event) =>
                          showRouteTooltipFromTarget(location, index, event.currentTarget)
                        }
                        onMouseEnter={(event) =>
                          showRouteTooltipFromTarget(location, index, event.currentTarget)
                        }
                        onMouseLeave={() => setRouteTooltip(null)}
                        onPointerDown={(event) => event.stopPropagation()}
                        onPointerEnter={(event) =>
                          showRouteTooltipFromTarget(location, index, event.currentTarget)
                        }
                        onPointerLeave={() => setRouteTooltip(null)}
                      />
                    </g>
                  ))}
                {!isPinMode &&
                  routeLabelPlacements.map((label, index) => (
                    <g className="route-overlay-label" key={`${label.point.location.id}-${index}`}>
                      <line
                        x1={label.connectorStartX}
                        y1={label.connectorStartY}
                        x2={label.connectorEndX}
                        y2={label.connectorEndY}
                      />
                      <circle cx={label.labelX} cy={label.labelY} r={routeLabelRadius} />
                      <text
                        dominantBaseline="central"
                        textAnchor="middle"
                        x={label.labelX}
                        y={label.labelY}
                      >
                        {index + 1}
                      </text>
                    </g>
                  ))}
                {isPinMode &&
                  pinMarkerPoints.map(({ location, coordinate }) => (
                    <g
                      className={
                        location.id === pinLocation.id
                          ? 'pin-overlay-point selected'
                          : coordinateOverrides[location.id]
                            ? 'pin-overlay-point refined'
                            : 'pin-overlay-point'
                      }
                      key={location.id}
                    >
                      <circle cx={toMapX(coordinate.x)} cy={toMapY(coordinate.y)} r="20" />
                      {location.id === pinLocation.id && (
                        <>
                          <circle
                            className="pin-overlay-ring"
                            cx={toMapX(coordinate.x)}
                            cy={toMapY(coordinate.y)}
                            r="58"
                          />
                          <text x={toMapX(coordinate.x) + 74} y={toMapY(coordinate.y) - 62}>
                            {location.name}
                          </text>
                        </>
                      )}
                    </g>
                  ))}
              </svg>
            </div>
            {!isPinMode && route.status === 'ready' && routeTooltip && (
              <div
                className="route-location-tooltip"
                data-placement={routeTooltip.placement}
                role="tooltip"
                style={{ left: routeTooltip.x, top: routeTooltip.y }}
              >
                <div className="route-location-tooltip-header">
                  <span>
                    {getRouteLocationPositionLabel(routeTooltip.routeIndex, routeSvgPoints.length)}
                  </span>
                  <strong>{routeTooltip.location.name}</strong>
                </div>
                <dl>
                  {getLocationAttributes(routeTooltip.location).map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {!isPinMode && route.status !== 'ready' && (
              <div className="map-empty">
                {hasRouteEndpoints
                  ? 'Select reachable locations to see shortest routes.'
                  : 'Choose From and To locations to see shortest routes.'}
              </div>
            )}
          </div>

        </section>

        {!isPinMode && <aside
          className="result-panel"
          key="route-result"
          aria-label="Route result"
        >
          <>
              <div className="result-summary">
                <p className="eyebrow">{sideLabels[options.activeSide]} movement</p>
                <h2>{routeSummaryLabel}</h2>
              </div>

              {!hasRouteEndpoints && !showInvalidDestinationCard && (
                <div className="notice">Select a From and To location.</div>
              )}

              {showInvalidDestinationCard && (
                <div className="notice strong invalid-destination-card">
                  {invalidDestinationMessage}
                </div>
              )}

              {route.status === 'ready' && (
                <>
                  <div className="route-actions">
                    <span>{getRouteCountLabel(route.routes.length)}</span>
                    <button className="random-route-action" type="button" onClick={selectRandomRoute}>
                      Pick Random
                    </button>
                  </div>

                  <ol className="route-option-list" aria-label="Shortest routes">
                    {route.routes.map((candidate, index) => (
                      <li key={candidate.id}>
                        <button
                          aria-pressed={index === selectedRouteIndex}
                          className="route-option"
                          type="button"
                          onClick={() => setRouteSelection({ key: routeSelectionKey, index })}
                        >
                          <strong>Route {index + 1}</strong>
                          <span>{candidate.legs.length + 1} locations</span>
                          <small>{formatRoutePath(candidate, originId)}</small>
                        </button>
                      </li>
                    ))}
                  </ol>

                  {selectedRoute && (
                    <>
                      <div className="selected-route-heading">
                        <span>Selected route</span>
                        <strong>
                          {selectedRoute.legs.length} link
                          {selectedRoute.legs.length === 1 ? '' : 's'}
                        </strong>
                      </div>
                      <ol className="route-list">
                        {selectedRoute.legs.map((leg, index) => (
                          <li className="route-step" key={`${leg.link.id}-${index}`}>
                            <span className="step-number">{index + 1}</span>
                            <div>
                              <strong>
                                {leg.from.name} to {leg.to.name}
                              </strong>
                              <span>{formatModes(leg.link.modes)} LOC</span>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                </>
              )}
            </>
        </aside>}
      </section>

      <footer className="about-credit" aria-label="About and credits">
        <div className="about-credit-inner">
          <p className="eyebrow">About & Credit</p>
          <p>
            Built as an independent player aid for <strong>Peloponnesian War</strong>, designed by{' '}
            <strong>Mark Herman</strong> and published by{' '}
            <a href="https://www.gmtgames.com/" rel="noreferrer" target="_blank">
              GMT Games
            </a>
            .
          </p>
          <p className="credit-note">
            Peloponnesian War, its map, rules, names, and artwork are credited to their respective
            rights holders. Use of the map has been granted by Mark Herman. This route finder is not
            affiliated with or endorsed by GMT Games.
          </p>
        </div>
      </footer>
    </main>
  )
}

function LocationSearchField({
  fieldId,
  inputValidity,
  label,
  locations: locationOptions,
  validationDescriptionId,
  validLocationIds,
  value,
  onChange,
  onDraftValidityChange,
}: {
  fieldId: string
  inputValidity: LocationInputValidity
  label: string
  locations: Location[]
  validationDescriptionId: string
  validLocationIds?: ReadonlySet<string>
  value: string
  onChange: (locationId: string) => void
  onDraftValidityChange: (validity: LocationInputValidity) => void
}) {
  const selectedLocation = locationOptions.find((location) => location.id === value)
  const selectedName = selectedLocation?.name ?? value
  const [draft, setDraft] = useState(() => ({
    locationId: value,
    query: selectedName,
  }))
  const [isSuggestionListOpen, setIsSuggestionListOpen] = useState(false)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0)
  const query = draft.locationId === value ? draft.query : selectedName
  const listId = `${fieldId}-options`
  const selectableLocations = useMemo(
    () =>
      validLocationIds
        ? locationOptions.filter((location) => validLocationIds.has(location.id))
        : locationOptions,
    [locationOptions, validLocationIds],
  )
  const suggestions = useMemo(
    () => getLocationSuggestions(query, selectableLocations),
    [query, selectableLocations],
  )
  const draftValidity = useMemo<LocationInputValidity>(() => {
    if (!validLocationIds || !normalizeLocationQuery(query)) {
      return 'neutral'
    }

    const exactMatch = findExactLocationMatch(query, locationOptions)
    if (exactMatch) {
      return validLocationIds.has(exactMatch.id) ? 'valid' : 'invalid'
    }

    return suggestions.length > 0 ? 'valid' : 'invalid'
  }, [locationOptions, query, suggestions.length, validLocationIds])
  const displayedValidity = draftValidity === 'neutral' ? inputValidity : draftValidity
  const shouldShowSuggestions = isSuggestionListOpen && suggestions.length > 0
  const visibleSuggestionIndex = Math.min(activeSuggestionIndex, Math.max(suggestions.length - 1, 0))
  const activeSuggestion = suggestions[visibleSuggestionIndex] ?? suggestions[0]

  useEffect(() => {
    onDraftValidityChange(draftValidity)
  }, [draftValidity, onDraftValidityChange])

  const applyLocation = (location: Location) => {
    onChange(location.id)
    setDraft({
      locationId: location.id,
      query: location.name,
    })
    setIsSuggestionListOpen(false)
    setActiveSuggestionIndex(0)
  }

  const updateQuery = (nextQuery: string) => {
    const exactMatch = findExactLocationMatch(nextQuery, selectableLocations)
    const nextLocationId = exactMatch?.id ?? ''

    setDraft({
      locationId: nextLocationId,
      query: nextQuery,
    })
    setIsSuggestionListOpen(Boolean(normalizeLocationQuery(nextQuery)))
    setActiveSuggestionIndex(0)

    if (nextLocationId !== value) {
      onChange(nextLocationId)
    }
  }

  const resolveQuery = (resolvedQuery: string) => {
    setIsSuggestionListOpen(false)

    if (!normalizeLocationQuery(resolvedQuery)) {
      onChange('')
      setDraft({
        locationId: '',
        query: '',
      })
      return
    }

    const exactMatch = findExactLocationMatch(resolvedQuery, selectableLocations)
    if (exactMatch) {
      applyLocation(exactMatch)
      return
    }

    if (!validLocationIds) {
      setDraft({
        locationId: value,
        query: selectedName,
      })
      return
    }

    setDraft({
      locationId: '',
      query: resolvedQuery,
    })
    onChange('')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && suggestions.length > 0) {
      event.preventDefault()
      setIsSuggestionListOpen(true)
      setActiveSuggestionIndex((index) => (index + 1) % suggestions.length)
      return
    }

    if (event.key === 'ArrowUp' && suggestions.length > 0) {
      event.preventDefault()
      setIsSuggestionListOpen(true)
      setActiveSuggestionIndex((index) => (index - 1 + suggestions.length) % suggestions.length)
      return
    }

    if (event.key === 'Escape') {
      setIsSuggestionListOpen(false)
      return
    }

    if (event.key !== 'Enter') {
      return
    }

    const match = shouldShowSuggestions
      ? activeSuggestion
      : findBestLocationMatch(query, selectableLocations)
    if (!match) {
      return
    }

    event.preventDefault()
    applyLocation(match)
  }

  return (
    <div className="location-search-field">
      <label htmlFor={fieldId}>{label}</label>
      <div className="location-search-control">
        <input
          aria-activedescendant={
            shouldShowSuggestions ? `${listId}-${visibleSuggestionIndex}` : undefined
          }
          aria-autocomplete="list"
          aria-controls={listId}
          aria-describedby={validationDescriptionId}
          aria-expanded={shouldShowSuggestions}
          autoComplete="off"
          aria-invalid={displayedValidity === 'invalid'}
          className="location-search-input"
          data-validation-state={displayedValidity}
          data-testid={fieldId}
          id={fieldId}
          role="combobox"
          type="text"
          value={query}
          onBlur={(event) => resolveQuery(event.currentTarget.value)}
          onChange={(event) => updateQuery(event.target.value)}
          onFocus={() => {
            setIsSuggestionListOpen(Boolean(normalizeLocationQuery(query)))
            setActiveSuggestionIndex(0)
          }}
          onKeyDown={handleKeyDown}
        />
        {shouldShowSuggestions && (
          <ul className="location-suggestion-list" id={listId} role="listbox">
            {suggestions.map((location, index) => (
              <li
                aria-selected={index === visibleSuggestionIndex}
                id={`${listId}-${index}`}
                key={location.id}
                role="option"
              >
                <button
                  className="location-suggestion"
                  type="button"
                  onClick={() => applyLocation(location)}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveSuggestionIndex(index)}
                >
                  <span>{location.name}</span>
                  <small>{formatLocationSummary(location)}</small>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function getLocationSuggestions(
  query: string,
  locationOptions: Location[],
  maxSuggestions = 16,
): Location[] {
  const normalizedQuery = normalizeLocationQuery(query)

  if (!normalizedQuery) {
    return []
  }

  const sortedLocations = [...locationOptions].sort(compareLocationsByName)
  const exactMatches = sortedLocations.filter((location) =>
    isExactLocationMatch(location, normalizedQuery),
  )
  const prefixMatches = sortedLocations.filter(
    (location) =>
      !isExactLocationMatch(location, normalizedQuery) &&
      normalizeLocationQuery(location.name).startsWith(normalizedQuery),
  )
  const containsMatches = sortedLocations.filter((location) => {
    const normalizedName = normalizeLocationQuery(location.name)
    return (
      !isExactLocationMatch(location, normalizedQuery) &&
      !normalizedName.startsWith(normalizedQuery) &&
      normalizedName.includes(normalizedQuery)
    )
  })

  if (exactMatches.length > 0) {
    return exactMatches.slice(0, maxSuggestions)
  }

  if (prefixMatches.length > 0) {
    return prefixMatches.slice(0, maxSuggestions)
  }

  return containsMatches.slice(0, maxSuggestions)
}

function findExactLocationMatch(
  query: string,
  locationOptions: Location[],
): Location | undefined {
  const normalizedQuery = normalizeLocationQuery(query)

  if (!normalizedQuery) {
    return undefined
  }

  return locationOptions.find((location) => isExactLocationMatch(location, normalizedQuery))
}

function findBestLocationMatch(query: string, locationOptions: Location[]): Location | undefined {
  const exactMatch = findExactLocationMatch(query, locationOptions)
  if (exactMatch) {
    return exactMatch
  }

  const normalizedQuery = normalizeLocationQuery(query)
  if (!normalizedQuery) {
    return undefined
  }

  return (
    locationOptions.find((location) =>
      normalizeLocationQuery(location.name).startsWith(normalizedQuery),
    ) ??
    locationOptions.find((location) =>
      normalizeLocationQuery(location.name).includes(normalizedQuery),
    )
  )
}

function normalizeLocationQuery(value: string): string {
  return value.trim().toLocaleLowerCase()
}

function isExactLocationMatch(location: Location, normalizedQuery: string): boolean {
  return (
    normalizeLocationQuery(location.name) === normalizedQuery ||
    normalizeLocationQuery(location.id) === normalizedQuery
  )
}

function compareLocationsByName(left: Location, right: Location): number {
  return left.name.localeCompare(right.name, undefined, { sensitivity: 'base' })
}

function formatModes(modes: MovementMode[]): string {
  if (modes.length === 2) return 'Land/Sea'
  return modeLabels[modes[0]]
}

function getRouteLocationAriaLabel(
  location: Location,
  index: number,
  routeLocationCount: number,
): string {
  return [
    getRouteLocationPositionLabel(index, routeLocationCount),
    location.name,
    formatLocationKind(location.kind),
    location.color ? `${location.color} map color` : undefined,
    location.hasFortress ? 'fortress' : 'no fortress',
  ]
    .filter(Boolean)
    .join(', ')
}

function getRouteLocationPositionLabel(index: number, routeLocationCount: number): string {
  if (index === 0) {
    return 'Start'
  }

  if (index === routeLocationCount - 1) {
    return 'Destination'
  }

  return `Location ${index + 1}`
}

function getLocationAttributes(location: Location): Array<[string, string]> {
  const attributes: Array<[string, string]> = [
    ['Color', location.color ?? 'Not specified'],
    ['Type', formatLocationKind(location.kind)],
    ['Fortress', location.hasFortress ? 'Yes' : 'No'],
  ]

  if (location.allegianceKey) {
    attributes.push(['Allegiance rule', getSpecialAllegianceLabel(location.allegianceKey)])
  }

  if (location.controlKey) {
    attributes.push(['Control rule', getSpecialControlLabel(location.controlKey)])
  }

  return attributes
}

function formatLocationSummary(location: Location): string {
  return [location.color, formatLocationKind(location.kind)].filter(Boolean).join(' ')
}

function formatLocationKind(kind: Location['kind']): string {
  return kind
    .split('-')
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(' ')
}

function getSpecialAllegianceLabel(key: SpecialAllegianceKey): string {
  return specialAllegiances.find(([candidate]) => candidate === key)?.[1] ?? key
}

function getSpecialControlLabel(key: SpecialControlKey): string {
  return specialControls.find(([candidate]) => candidate === key)?.[1] ?? key
}

function getRouteCountLabel(count: number): string {
  if (count === 0) return 'No shortest routes'
  if (count === 1) return '1 shortest route'
  return `${count} shortest routes`
}

function formatRoutePath(route: RoutePath, originId: string): string {
  const origin = locationById.get(originId)?.name ?? originId
  return [origin, ...route.legs.map((leg) => leg.to.name)].join(' > ')
}

function getRouteSelectionKey(
  originId: string,
  destinationId: string,
  options: MovementOptions,
): string {
  return [
    originId,
    destinationId,
    options.activeSide,
    options.movementProfile,
    options.allegiances.argos,
    options.allegiances.syracuse,
    options.controls.corinthianIsthmus,
    options.controls.naupactus,
    options.controls.byzantium,
    options.controls.amphipolis,
    options.useCapeTaenarumSyracuse ? 'cape-open' : 'cape-closed',
    options.excludedLocationIds.join(','),
  ].join('|')
}

function toMapX(percent: number): number {
  return (percent / 100) * mapWidth
}

function toMapY(percent: number): number {
  return (percent / 100) * mapHeight
}

function roundMapPercent(value: number): number {
  return Math.min(100, Math.max(0, Number(value.toFixed(3))))
}

function placeRouteLabels(points: RouteSvgPoint[]): RouteLabelPlacement[] {
  const placements: RouteLabelPlacement[] = []
  const segments = points.slice(0, -1).map((point, index) => ({
    start: point,
    end: points[index + 1],
  }))

  for (const point of points) {
    let bestCandidate: { x: number; y: number; score: number } | undefined

    for (const candidate of routeLabelCandidates) {
      const x = clampNumber(
        point.x + candidate.x,
        routeLabelRadius + 16,
        mapWidth - routeLabelRadius - 16,
      )
      const y = clampNumber(
        point.y + candidate.y,
        routeLabelRadius + 16,
        mapHeight - routeLabelRadius - 16,
      )
      const labelCenter = { x, y }
      const offset = normalizeVector({ x: x - point.x, y: y - point.y })
      let score = 0

      const routeDirection = getRouteDirection(points, point)
      if (routeDirection && offset) {
        score += Math.abs(dotVectors(routeDirection, offset)) * 120
      }

      for (const segment of segments) {
        const distance = distanceToSegment(labelCenter, segment.start, segment.end)
        if (distance < 110) {
          score += (110 - distance) * 30
        }
      }

      for (const routePoint of points) {
        const distance = distanceBetween(labelCenter, routePoint)
        if (distance < 116) {
          score += (116 - distance) * 45
        }
      }

      for (const placement of placements) {
        const distance = distanceBetween(labelCenter, {
          x: placement.labelX,
          y: placement.labelY,
        })
        if (distance < routeLabelRadius * 2 + 18) {
          score += (routeLabelRadius * 2 + 18 - distance) * 55
        }
      }

      if (!bestCandidate || score < bestCandidate.score) {
        bestCandidate = { x, y, score }
      }
    }

    const labelX = bestCandidate?.x ?? point.x + routeLabelGap
    const labelY = bestCandidate?.y ?? point.y - routeLabelGap
    const connectorDirection = normalizeVector({ x: labelX - point.x, y: labelY - point.y }) ?? {
      x: 1,
      y: -1,
    }

    placements.push({
      point,
      labelX,
      labelY,
      connectorStartX: point.x + connectorDirection.x * 58,
      connectorStartY: point.y + connectorDirection.y * 58,
      connectorEndX: labelX - connectorDirection.x * routeLabelRadius,
      connectorEndY: labelY - connectorDirection.y * routeLabelRadius,
    })
  }

  return placements
}

function getRouteDirection(points: RouteSvgPoint[], point: RouteSvgPoint): MapPan | undefined {
  const index = points.indexOf(point)
  const previous = points[index - 1]
  const next = points[index + 1]

  if (previous && next) {
    return normalizeVector({
      x: next.x - previous.x,
      y: next.y - previous.y,
    })
  }

  if (next) {
    return normalizeVector({ x: next.x - point.x, y: next.y - point.y })
  }

  if (previous) {
    return normalizeVector({ x: point.x - previous.x, y: point.y - previous.y })
  }

  return undefined
}

function normalizeVector(vector: MapPan): MapPan | undefined {
  const length = Math.hypot(vector.x, vector.y)
  if (length === 0) {
    return undefined
  }

  return {
    x: vector.x / length,
    y: vector.y / length,
  }
}

function dotVectors(left: MapPan, right: MapPan): number {
  return left.x * right.x + left.y * right.y
}

function distanceBetween(left: MapPan, right: MapPan): number {
  return Math.hypot(left.x - right.x, left.y - right.y)
}

function distanceToSegment(point: MapPan, start: MapPan, end: MapPan): number {
  const segmentLengthSquared = (end.x - start.x) ** 2 + (end.y - start.y) ** 2

  if (segmentLengthSquared === 0) {
    return distanceBetween(point, start)
  }

  const projection =
    ((point.x - start.x) * (end.x - start.x) + (point.y - start.y) * (end.y - start.y)) /
    segmentLengthSquared
  const clampedProjection = clampNumber(projection, 0, 1)

  return distanceBetween(point, {
    x: start.x + clampedProjection * (end.x - start.x),
    y: start.y + clampedProjection * (end.y - start.y),
  })
}

function clampRouteZoom(value: number): number {
  return clampNumber(Number(value.toFixed(2)), routeMinZoom, routeMaxZoom)
}

function clampRoutePan(
  pan: MapPan,
  zoom: number,
  stageElement: HTMLDivElement | null,
): MapPan {
  if (zoom <= routeMinZoom) {
    return { x: 0, y: 0 }
  }

  if (!stageElement) {
    return pan
  }

  const rect = stageElement.getBoundingClientRect()
  const maxX = (rect.width * (zoom - 1)) / 2
  const maxY = (rect.height * (zoom - 1)) / 2

  return {
    x: clampNumber(pan.x, -maxX, maxX),
    y: clampNumber(pan.y, -maxY, maxY),
  }
}

function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function formatCoordinate(value: number | undefined): string {
  if (typeof value !== 'number') return '-'
  return value.toFixed(3)
}

function loadCoordinateOverrides(): Partial<Record<string, MapCoordinate>> {
  const stored = window.localStorage.getItem(coordinateOverrideStorageKey)

  if (!stored) {
    return {}
  }

  try {
    const parsed = JSON.parse(stored) as Partial<Record<string, MapCoordinate>>
    return Object.fromEntries(
      Object.entries(parsed).filter(([, coordinate]) => isMapCoordinate(coordinate)),
    )
  } catch {
    return {}
  }
}

function isMapCoordinate(value: unknown): value is MapCoordinate {
  if (!value || typeof value !== 'object') {
    return false
  }

  const coordinate = value as Partial<MapCoordinate>
  return (
    typeof coordinate.grid === 'string' &&
    typeof coordinate.x === 'number' &&
    typeof coordinate.y === 'number'
  )
}

function createMapCoordinatesSource(
  coordinates: Partial<Record<string, MapCoordinate>>,
): string {
  const entries = locations
    .map((location) => {
      const coordinate = coordinates[location.id]
      if (!coordinate) {
        return undefined
      }

      return `  '${escapeSourceString(location.id)}': { grid: '${escapeSourceString(
        coordinate.grid,
      )}', x: ${formatCoordinate(coordinate.x)}, y: ${formatCoordinate(coordinate.y)} },`
    })
    .filter((entry): entry is string => Boolean(entry))
    .join('\n')

  return `export interface MapCoordinate {
  grid: string
  x: number
  y: number
}

export const mapCoordinates: Partial<Record<string, MapCoordinate>> = {
${entries}
}
`
}

function escapeSourceString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
}

export default App
