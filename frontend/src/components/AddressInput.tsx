import { useState } from 'react'
import { MapPin, Plus } from 'lucide-react'

interface AddressInputProps {
  onAddStop: (address: string, lat: number, lng: number) => void
}

export default function AddressInput({ onAddStop }: AddressInputProps) {
  const [address, setAddress] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (address.trim()) {
      // Simulated geocoding - in production, call API
      onAddStop(address, 24.7136 + Math.random() * 0.01, 46.6753 + Math.random() * 0.01)
      setAddress('')
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <MapPin className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold">Add Delivery Address</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter address (Arabic or English)"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        
        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Stop</span>
        </button>
      </form>
    </div>
  )
}
