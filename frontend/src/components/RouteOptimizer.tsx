import { Play } from 'lucide-react'

interface Stop {
  address: string
  lat: number
  lng: number
}

interface RouteOptimizerProps {
  stops: Stop[]
  onOptimize: (route: any) => void
}

export default function RouteOptimizer({ stops, onOptimize }: RouteOptimizerProps) {
  const handleOptimize = () => {
    // Simulated optimization - in production, call API
    onOptimize({
      route: stops.map(s => [s.lat, s.lng]),
      totalDistance: 5.2,
      totalTime: 18
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Route Optimization</h2>
      
      <div className="space-y-2 mb-4">
        {stops.map((stop, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
              {index + 1}
            </span>
            <span className="flex-1">{stop.address}</span>
          </div>
        ))}
        
        {stops.length === 0 && (
          <p className="text-gray-500 text-center py-4">No stops added yet</p>
        )}
      </div>
      
      <button
        onClick={handleOptimize}
        disabled={stops.length < 2}
        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        <Play className="w-5 h-5" />
        <span>Optimize Route</span>
      </button>
    </div>
  )
}
