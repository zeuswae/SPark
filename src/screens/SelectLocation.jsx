import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, ArrowLeft } from 'lucide-react'
import MapView from '../components/MapView'
import BottomNav from '../components/BottomNav'
import { useApp } from '../context/AppContext'

export default function SelectLocation() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { startSession } = useApp()

  const handleGoParking = () => {
    startSession()
    navigate('/parking-slots')
  }

  return (
    <div className="flex flex-col h-screen w-full bg-white relative">
      {/* Search bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center gap-2">
        <button onClick={() => navigate(-1)} className="bg-white p-2.5 rounded-full shadow-md">
          <ArrowLeft className="w-4 h-4 text-spark-dark" />
        </button>
        <div className="flex-1 bg-white rounded-full px-4 py-2.5 flex items-center gap-2 shadow-md border border-gray-100">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Location"
            className="flex-1 text-sm text-spark-dark bg-transparent outline-none"
            autoFocus
          />
          <Search className="w-4 h-4 text-spark-gray" />
        </div>
        <button className="bg-white p-2.5 rounded-full shadow-md border border-gray-100">
          <SlidersHorizontal className="w-4 h-4 text-spark-gray" />
        </button>
      </div>

      {/* Map */}
      <div className="flex-1">
        <MapView className="h-full" />
      </div>

      {/* Bottom Sheet */}
      <motion.div
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        className="absolute bottom-16 left-0 right-0 bg-white rounded-t-3xl px-5 pt-4 pb-20 shadow-xl z-20"
      >
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-3" />
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-poppins font-bold text-base text-spark-dark">Ezem Malls</h3>
            <p className="text-spark-gray text-xs mt-0.5">Cartida Fountain, Santa Cruz, Metro Manila</p>
          </div>
          <span className="bg-spark-gold text-spark-dark text-xs font-bold px-3 py-1 rounded-full">
            ₱ 50
          </span>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => navigate('/parking-slots')}
            className="btn-press flex-1 bg-white border-2 border-spark-blue text-spark-blue py-2.5 rounded-full font-poppins font-semibold text-sm"
          >
            Start Search
          </button>
          <button
            onClick={handleGoParking}
            className="btn-press flex-1 bg-spark-blue text-white py-2.5 rounded-full font-poppins font-semibold text-sm"
          >
            Go Parking
          </button>
        </div>
      </motion.div>

      <BottomNav />
    </div>
  )
}
