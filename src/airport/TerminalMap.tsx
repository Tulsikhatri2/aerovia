import { CircleMarker, MapContainer, Polygon, Polyline, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import { MapPin } from 'lucide-react'
import type { Facility } from './types'

export default function TerminalMap({ facilities, selectedId, onSelect, route }: {
  facilities: Facility[]
  selectedId?: string
  onSelect: (facility: Facility) => void
  route?: [number, number][]
}) {
  const selected = facilities.find((facility) => facility.id === selectedId)
  const bounds: L.LatLngBoundsExpression = [[0, 0], [100, 200]]
  const terminalShapes: L.LatLngExpression[][] = [
    [[12, 12], [34, 12], [34, 67], [12, 67]],
    [[12, 72], [34, 72], [34, 132], [12, 132]],
    [[12, 137], [34, 137], [34, 192], [12, 192]],
    [[53, 12], [75, 12], [75, 67], [53, 67]],
    [[53, 72], [75, 72], [75, 132], [53, 132]],
    [[53, 137], [75, 137], [75, 192], [53, 192]],
  ]
  const corridor: L.LatLngExpression[] = [[43, 8], [43, 194]]
  return (
    <div className="airport-map" role="region" aria-label="Illustrative terminal map">
      <MapContainer crs={L.CRS.Simple} bounds={bounds} maxBounds={bounds} maxBoundsViscosity={1} minZoom={-0.7} maxZoom={1.5} zoomControl scrollWheelZoom={false} className="airport-leaflet">
        <Polygon positions={terminalShapes} pathOptions={{ color: '#b9974f', weight: 1.5, fillColor: '#191815', fillOpacity: .96 }} />
        <Polyline positions={corridor} pathOptions={{ color: '#8b7540', weight: 3, dashArray: '5 7' }} />
        {route && <Polyline positions={route} pathOptions={{ color: '#f0d47a', weight: 4, opacity: .9 }} />}
        {facilities.map((facility) => (
          <CircleMarker
            key={facility.id}
            center={facility.position}
            radius={selectedId === facility.id ? 9 : 6}
            pathOptions={{ color: selectedId === facility.id ? '#0e0d0a' : '#f2d57c', fillColor: selectedId === facility.id ? '#f2d57c' : '#b9974f', fillOpacity: 1, weight: 2 }}
            eventHandlers={{ click: () => onSelect(facility) }}
          >
            <Tooltip direction="top" offset={[0, -6]}>{facility.name} · {facility.terminal}</Tooltip>
          </CircleMarker>
        ))}
        {selected && <CircleMarker center={selected.position} radius={14} pathOptions={{ color: '#f2d57c', fillColor: '#f2d57c', fillOpacity: .18, weight: 1 }} interactive={false} />}
      </MapContainer>
      <div className="map-disclaimer"><MapPin size={14} /> Schematic terminal map · Locations are illustrative</div>
    </div>
  )
}
