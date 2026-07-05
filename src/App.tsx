import { useEffect, useMemo, useState } from 'react'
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
import { findRoute } from './lib/routing'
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
type RouteMapPoint = { location: Location; coordinate: MapCoordinate }

function App() {
  const [isPinMode, setIsPinMode] = useState(false)
  const [originId, setOriginId] = useState('')
  const [destinationId, setDestinationId] = useState('')
  const [pendingExcludeId, setPendingExcludeId] = useState('Corcyra')
  const [options, setOptions] = useState<MovementOptions>(defaultOptions)
  const [routeSelection, setRouteSelection] = useState({ key: '', index: 0 })
  const [pinLocationId, setPinLocationId] = useState('ATHENS')
  const [pinZoom, setPinZoom] = useState(1.75)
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
  const routePolyline = routePoints
    .map((point) => `${toMapX(point.coordinate.x)},${toMapY(point.coordinate.y)}`)
    .join(' ')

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

  const updateOptions = (nextOptions: Partial<MovementOptions>) => {
    setOptions((current) => ({ ...current, ...nextOptions }))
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

  const resetOptions = () => {
    setOptions(defaultOptions)
    setOriginId('')
    setDestinationId('')
    setPendingExcludeId('Corcyra')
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
        <div>
          <p className="eyebrow">GMT Peloponnesian War</p>
          <h1>Route Finder</h1>
        </div>
        <div className="header-actions">
          <span className="data-badge">Full map data</span>
          <button
            className={isPinMode ? 'primary-action' : 'secondary-action'}
            type="button"
            onClick={() => setIsPinMode((current) => !current)}
          >
            {isPinMode ? 'Route mode' : 'Pin mode'}
          </button>
          <button className="secondary-action" type="button" onClick={resetOptions}>
            Reset
          </button>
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
            </>
          ) : (
            <>
              <div className="control-section">
                <h2>Route</h2>
                <LocationSearchField
                  fieldId="origin-select"
                  label="From"
                  locations={locations}
                  value={originId}
                  onChange={setOriginId}
                />
                <LocationSearchField
                  fieldId="destination-select"
                  label="To"
                  locations={locations}
                  value={destinationId}
                  onChange={setDestinationId}
                />
              </div>

              <div className="control-section">
                <h2>Movement</h2>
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
              </div>

              <div className="control-section">
                <h2>Allegiance</h2>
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

              <div className="control-section">
                <h2>Control</h2>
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

              <div className="control-section">
                <h2>Excluded</h2>
                <div className="exclude-row">
                  <select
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
                <div className="chip-list" aria-label="Excluded locations">
                  {options.excludedLocationIds.length === 0 ? (
                    <span className="empty-state">None</span>
                  ) : (
                    options.excludedLocationIds.map((locationId) => (
                      <button
                        className="chip"
                        key={locationId}
                        type="button"
                        onClick={() => removeExcludedLocation(locationId)}
                      >
                        {locationById.get(locationId)?.name ?? locationId}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </aside>

        <section className="board-panel" aria-label="Route overview">
          <div className="map-meta">
            <div>
              <p className="eyebrow">{isPinMode ? 'Map Pin Editor' : 'Imported LOC Graph'}</p>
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
            <span>
              {isPinMode
                ? `${refinedPinCount} refined`
                : routeCountLabel}
            </span>
          </div>

          <div
            className={`map-stage${isPinMode ? ' pin-map-stage' : ''}`}
            key={isPinMode ? 'pin-map' : 'route-map'}
            style={mapStageStyle}
          >
            <div
              className="map-canvas"
              role={isPinMode ? 'button' : undefined}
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
                  routePoints.map(({ location, coordinate }, index) => (
                    <g className="route-overlay-point" key={`${location.id}-${index}`}>
                      <circle
                        cx={toMapX(coordinate.x)}
                        cy={toMapY(coordinate.y)}
                        r={index === 0 ? 44 : 34}
                      />
                      <text x={toMapX(coordinate.x) + 48} y={toMapY(coordinate.y) - 40}>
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

              {!hasRouteEndpoints && (
                <div className="notice">Select a From and To location.</div>
              )}

              {route.status === 'same-location' && (
                <div className="notice">Origin and destination match.</div>
              )}

              {hasRouteEndpoints && route.status === 'no-route' && (
                <div className="notice strong">
                  Route unavailable
                  {route.blockedReasons.length > 0 && (
                    <ul>
                      {route.blockedReasons.map((reason) => (
                        <li key={reason}>{reason}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {route.status === 'ready' && (
                <>
                  <div className="route-actions">
                    <span>{getRouteCountLabel(route.routes.length)}</span>
                    <button className="secondary-action" type="button" onClick={selectRandomRoute}>
                      Pick random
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
    </main>
  )
}

function LocationSearchField({
  fieldId,
  label,
  locations: locationOptions,
  value,
  onChange,
}: {
  fieldId: string
  label: string
  locations: Location[]
  value: string
  onChange: (locationId: string) => void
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
  const suggestions = useMemo(
    () => getLocationSuggestions(query, locationOptions),
    [locationOptions, query],
  )
  const shouldShowSuggestions = isSuggestionListOpen && suggestions.length > 0
  const visibleSuggestionIndex = Math.min(activeSuggestionIndex, Math.max(suggestions.length - 1, 0))
  const activeSuggestion = suggestions[visibleSuggestionIndex] ?? suggestions[0]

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
    setDraft({
      locationId: value,
      query: nextQuery,
    })
    setIsSuggestionListOpen(Boolean(normalizeLocationQuery(nextQuery)))
    setActiveSuggestionIndex(0)

    if (!normalizeLocationQuery(nextQuery)) {
      onChange('')
      return
    }

    const exactMatch = findExactLocationMatch(nextQuery, locationOptions)
    if (exactMatch) {
      onChange(exactMatch.id)
    }
  }

  const resolveQuery = () => {
    setIsSuggestionListOpen(false)

    if (!normalizeLocationQuery(query)) {
      onChange('')
      setDraft({
        locationId: '',
        query: '',
      })
      return
    }

    const exactMatch = findExactLocationMatch(query, locationOptions)
    if (exactMatch) {
      applyLocation(exactMatch)
      return
    }

    setDraft({
      locationId: value,
      query: selectedName,
    })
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

    const match = shouldShowSuggestions ? activeSuggestion : findBestLocationMatch(query, locationOptions)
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
          aria-expanded={shouldShowSuggestions}
          autoComplete="off"
          data-testid={fieldId}
          id={fieldId}
          role="combobox"
          type="text"
          value={query}
          onBlur={resolveQuery}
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
                  <small>{location.region}</small>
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
