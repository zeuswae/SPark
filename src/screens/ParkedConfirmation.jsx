import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

export default function ParkedConfirmation() {
  const navigate = useNavigate()
  const { currentSession } = useApp()
  const spot = currentSession?.spot || 'A3'
  const floor = currentSession?.floor || '1st Floor'

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full bg-white rounded-2xl p-6 text-center"
      >
        <h3 className="font-poppins font-bold text-xl text-spark-dark">
          Have you parked at {floor} {spot} yet?
        </h3>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => navigate('/scan-qr')}
            className="btn-press flex-1 bg-spark-blue text-white py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Yes
          </button>
          <button
            onClick={() => navigate('/assigned-spot')}
            className="btn-press flex-1 border-2 border-spark-blue text-spark-blue py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Not yet
          </button>
        </div>
      </motion.div>
    </div>
  )
}
