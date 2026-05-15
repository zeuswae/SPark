import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { useApp } from '../context/AppContext'

export default function YourSpot() {
  const navigate = useNavigate()
  const { currentSession } = useApp()
  const spot = currentSession?.spot || 'A3'
  const floor = currentSession?.floor || '1st Floor'
  const zone = currentSession?.zone || 'Zone 1'

  return (
    <Layout bgColor="bg-spark-blue">
      <div className="flex flex-col items-center justify-center px-5 py-8 min-h-[70vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="font-poppins font-bold text-lg text-white">Your Parking Spot</h2>
          <p className="text-white/70 text-sm mt-1">{floor} / {zone}</p>

          <div className="my-8">
            <span className="font-bebas text-8xl text-white">{spot}</span>
          </div>

          {/* Top-down car */}
          <div className="relative mx-auto w-40 h-56">
            <div className="absolute inset-0 border-2 border-dashed border-white/30 rounded-lg" />
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-spark-gold" />
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-spark-gold" />
            <svg className="absolute inset-0 m-auto" width="70" height="140" viewBox="0 0 70 140">
              <rect x="8" y="15" width="54" height="110" rx="18" fill="#3B82F6" />
              <rect x="12" y="28" width="46" height="28" rx="7" fill="#87CEEB" opacity="0.6" />
              <rect x="12" y="85" width="46" height="22" rx="7" fill="#87CEEB" opacity="0.6" />
              <rect x="3" y="35" width="7" height="18" rx="3.5" fill="#1E293B" />
              <rect x="60" y="35" width="7" height="18" rx="3.5" fill="#1E293B" />
              <rect x="3" y="90" width="7" height="18" rx="3.5" fill="#1E293B" />
              <rect x="60" y="90" width="7" height="18" rx="3.5" fill="#1E293B" />
            </svg>
          </div>

          <button
            onClick={() => navigate('/scan-qr')}
            className="btn-press mt-6 bg-spark-gold text-spark-dark px-8 py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Scan QR Code
          </button>
        </motion.div>
      </div>
    </Layout>
  )
}
