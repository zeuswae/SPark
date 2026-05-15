import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, MessageCircle } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import MapView from '../components/MapView'
import SparkLogo from '../components/SparkLogo'
import { useApp } from '../context/AppContext'

export default function Home() {
  const navigate = useNavigate()
  const { startSession } = useApp()

  const handleGoParking = () => {
    startSession()
    navigate('/parking-slots')
  }

  return (
    <div className="flex flex-col h-screen w-full bg-white relative">
      {/* Top bar with logo */}
      <div className="absolute top-3 left-0 right-0 z-10 flex items-center justify-center">
        <SparkLogo size={70} />
      </div>

      {/* Search bar */}
      <div className="absolute top-16 left-4 right-4 z-10 flex items-center gap-2">
        <div className="flex-1 bg-white rounded-full px-4 py-2.5 flex items-center gap-2 shadow-md border border-gray-100">
          <input
            type="text"
            placeholder="Search Location"
            className="flex-1 text-sm text-spark-dark bg-transparent outline-none"
            onFocus={() => navigate('/search')}
          />
          <Search className="w-4 h-4 text-spark-gray" />
        </div>
        <button className="bg-white p-2.5 rounded-full shadow-md border border-gray-100">
          <SlidersHorizontal className="w-4 h-4 text-spark-gray" />
        </button>
      </div>

      {/* Full-screen Map */}
      <div className="flex-1 relative">
        <MapView className="h-full" />

        {/* AI Chatbot FAB */}
        <button
          onClick={() => navigate('/sparky')}
          className="btn-press absolute bottom-24 right-4 z-10 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100"
        >
          <div className="w-10 h-10 rounded-full bg-spark-blue flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
        </button>
      </div>

      {/* Bottom sheet for location info */}
      <motion.div
        initial={{ y: 50 }}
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
            onClick={() => navigate('/search')}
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

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  )
}
