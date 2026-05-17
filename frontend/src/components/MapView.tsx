import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

interface Stop {
  address: string
  lat: number
  lng: number
}

interface MapViewProps {
  stops: Stop[]
  route: any
}

mapboxgl.accessToken = 'YOUR_MAPBOX_ACCESS_TOKEN'

export default function MapView({ stops, route }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (!mapContainer.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [46.6753, 24.7136],
      zoom: 12
    })

    return () => {
      map.current?.remove()
    }
  }, [])

  useEffect(() => {
    if (!map.current) return

    // Remove existing markers
    const markers = document.querySelectorAll('.mapboxgl-marker')
    markers.forEach(marker => marker.remove())

    // Add markers for stops
    stops.forEach((stop, index) => {
      new mapboxgl.Marker({ color: index === 0 ? '#10b981' : '#3b82f6' })
        .setLngLat([stop.lng, stop.lat])
        .addTo(map.current!)
    })

    // Draw route if available
    if (route && map.current.getSource('route')) {
      map.current.getSource('route')?.setData({
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: route.route
        }
      })
    }
  }, [stops, route])

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Map View</h2>
      <div ref={mapContainer} className="w-full h-96 rounded-lg" />
    </div>
  )
}
