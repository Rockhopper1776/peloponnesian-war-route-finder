import { writeFile } from 'node:fs/promises'

const entryUrl = process.argv[2]
const outputPath = new URL('../src/data/peloponnesianWarMap.ts', import.meta.url)

if (!entryUrl) {
  throw new Error('Usage: node scripts/import-route-graph-data.mjs <entry-url>')
}

function toLiteral(value) {
  return JSON.stringify(value, null, 2)
}

function getAppBundleUrl(html) {
  const scripts = [...html.matchAll(/<script src=([^ >]+)>/g)].map((match) =>
    match[1].replace(/^["']|["']$/g, ''),
  )
  const appScript = scripts.find((script) => /\/js\/app\.[\w-]+\.js$/.test(script))

  if (!appScript) {
    throw new Error('Could not find the app bundle in the route finder entry page.')
  }

  return new URL(appScript, entryUrl).href
}

function getEmbeddedMapData(bundleText) {
  const moduleMatch = bundleText.match(
    /1725:function\(e\)\{e\.exports=JSON\.parse\('([^']*)'\)\}/,
  )

  if (!moduleMatch) {
    throw new Error('Could not find the embedded data.json module in the app bundle.')
  }

  return JSON.parse(moduleMatch[1])
}

function toKind(type) {
  if (type === 'Coastal') return 'coastal'
  if (type === 'Island') return 'island'
  return 'land'
}

function toLocationId(id) {
  if (id === 'ATHENS') return 'Athens'
  if (id === 'SPARTA') return 'Sparta'
  return id
}

function isCorinthianIsthmusPair(from, to) {
  const pair = new Set([from, to])
  return pair.has('Corinth') && pair.has('Cenchrae')
}

function toModes(link, from, to) {
  const modes = []

  if (link.LandLOC) modes.push('land')
  if (link.SeaLOC) modes.push('naval')
  if (isCorinthianIsthmusPair(from, to) && !modes.includes('naval')) {
    modes.push('naval')
  }

  return modes
}

function getSpecialLocationFields(id) {
  if (id === 'Argos') return { allegianceKey: 'argos' }
  if (id === 'Syracuse') return { allegianceKey: 'syracuse' }
  if (id === 'Naupactus') return { controlKey: 'naupactus' }
  if (id === 'Byzantium') return { controlKey: 'byzantium' }
  if (id === 'Amphipolis') return { controlKey: 'amphipolis' }
  return {}
}

function getLinkRequirement(from, to) {
  const pair = new Set([from, to])

  if (isCorinthianIsthmusPair(from, to)) {
    return { controls: ['corinthianIsthmus'] }
  }

  if (pair.has('Cape Taenarum') && pair.has('Syracuse')) {
    return { option: 'capeTaenarumSyracuse' }
  }

  return undefined
}

function getLinkLabel(from, to) {
  const pair = new Set([from, to])

  if (isCorinthianIsthmusPair(from, to)) {
    return 'Corinthian Isthmus'
  }

  if (pair.has('Cape Taenarum') && pair.has('Syracuse')) {
    return 'Cape Taenarum passage'
  }

  return undefined
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function convertData(data) {
  const sourceLocations = Object.values(data.Locations).sort((a, b) =>
    toLocationId(a.ID).localeCompare(toLocationId(b.ID)),
  )

  const locations = sourceLocations.map((location) => {
    const id = toLocationId(location.ID)

    return {
      id,
      name: id,
      kind: toKind(location.Type),
      color: location.Color,
      hasFortress: location.HasFortress,
      ...getSpecialLocationFields(id),
    }
  })

  const links = []

  sourceLocations.forEach((location) => {
    location.Links.forEach((link, index) => {
      const from = toLocationId(location.ID)
      const to = toLocationId(link.Destination)
      const requirement = getLinkRequirement(from, to)
      const label = getLinkLabel(from, to)

      links.push({
        id: `${slug(from)}-${slug(to)}-${index}`,
        from,
        to,
        modes: toModes(link, from, to),
        cost: 1,
        bidirectional: false,
        ...(label ? { label } : {}),
        ...(requirement ? { requirement } : {}),
      })
    })
  })

  return { locations, links }
}

function renderModule({ locations, links }) {
  return `import type { Link, Location, MovementOptions } from '../domain/types'

/*
 * Peloponnesian War route graph data. The source data reflects the board
 * game's printed map LOC graph: ${locations.length} locations and ${links.length} directed links.
 */

export const locations = ${toLiteral(locations)} satisfies Location[]

export const links = ${toLiteral(links)} satisfies Link[]

export const defaultOptions: MovementOptions = {
  activeSide: 'athens',
  movementProfile: 'leader',
  allegiances: {
    argos: 'neutral',
    syracuse: 'neutral',
  },
  controls: {
    corinthianIsthmus: 'sparta',
    naupactus: 'athens',
    byzantium: 'athens',
    amphipolis: 'athens',
  },
  useCapeTaenarumSyracuse: true,
  excludedLocationIds: [],
}
`
}

const entryResponse = await fetch(entryUrl)

if (!entryResponse.ok) {
  throw new Error(`Failed to fetch ${entryUrl}: ${entryResponse.status}`)
}

const entryHtml = await entryResponse.text()
const appBundleUrl = getAppBundleUrl(entryHtml)
const bundleResponse = await fetch(appBundleUrl)

if (!bundleResponse.ok) {
  throw new Error(`Failed to fetch ${appBundleUrl}: ${bundleResponse.status}`)
}

const sourceData = getEmbeddedMapData(await bundleResponse.text())
const converted = convertData(sourceData)

await writeFile(outputPath, renderModule(converted))

console.log(
  `Imported ${converted.locations.length} locations and ${converted.links.length} directed links from ${appBundleUrl}`,
)
