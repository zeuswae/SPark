import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet'
import { mapCoords } from '../data/mock'
import L from 'leaflet'

const userIcon = new L.DivIcon({
  className: 'custom-marker',
  html: `<div style="width:16px;height:16px;background:#1E74F2;border:3px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
})

const destIcon = new L.DivIcon({
  className: 'custom-marker',
  html: `<div style="width:20px;height:20px;background:#EF4444;border:3px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
})

function FitBounds() {
  const map = useMap()
  const bounds = L.latLngBounds([mapCoords.userLocation, mapCoords.destination])
  map.fitBounds(bounds, { padding: [40, 40] })
  return null
}

export default function MapView({ className = '' }) {
  const center = [
    (mapCoords.userLocation[0] + mapCoords.destination[0]) / 2,
    (mapCoords.userLocation[1] + mapCoords.destination[1]) / 2
  ]

  return (
    <div className={`w-full ${className}`}>
      <MapContainer
        center={center}
        zoom={15}
        scrollWheelZoom={false}
        zoomControl={false}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={mapCoords.userLocation} icon={userIcon} />
        <Marker position={mapCoords.destination} icon={destIcon} />
        <Polyline
          positions={[mapCoords.userLocation, mapCoords.destination]}
          pathOptions={{ color: '#1E74F2', weight: 4, dashArray: '10, 6' }}
        />
        <FitBounds />
      </MapContainer>
    </div>
  )
}
