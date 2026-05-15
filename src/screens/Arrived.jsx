import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import MapView from '../components/MapView'
import BottomNav from '../components/BottomNav'

export default function Arrived() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-screen w-full bg-white relative">
      {/* Map */}
      <div className="flex-1">
        <MapView className="h-full" />
      </div>

      {/* Confirmation Card */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="absolute bottom-16 left-0 right-0 bg-white rounded-t-3xl px-5 py-6 shadow-xl z-20"
      >
        <h3 className="font-poppins font-bold text-lg text-spark-dark text-center">
          You've arrived at your destination!
        </h3>
        <div className="flex flex-col gap-3 mt-5">
          <button
            onClick={() => navigate('/parked')}
            className="btn-press w-full bg-spark-blue text-white py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Yes I'm here now
          </button>
          <button
            onClick={() => navigate('/home')}
            className="btn-press w-full border-2 border-gray-200 text-spark-dark py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Not yet
          </button>
        </div>
      </motion.div>

      <BottomNav />
    </div>
  )
}
