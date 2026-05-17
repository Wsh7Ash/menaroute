import { useState } from 'react'
import MapView from './components/MapView'
import RouteOptimizer from './components/RouteOptimizer'
import AddressInput from './components/AddressInput'
import { Map, Navigation } from 'lucide-react'

function App() {
  const [stops, setStops] = useState<Array<{ address: string; lat: number; lng: number }>>([])
  const [optimizedRoute, setOptimizedRoute] = useState<any>(null)

  const handleAddStop = (address: string, lat: number, lng: number) => {
    setStops([...stops, { address, lat, lng }])
  }

  const handleOptimize = (route: any) => {
    setOptimizedRoute(route)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Navigation className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MenaRoute</h1>
              <p className="text-sm text-gray-600">Last-Mile Routing Engine for MENA Cities</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <AddressInput onAddStop={handleAddStop} />
            <RouteOptimizer stops={stops} onOptimize={handleOptimize} />
          </div>

          <div className="lg:col-span-2">
            <MapView stops={stops} route={optimizedRoute} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
