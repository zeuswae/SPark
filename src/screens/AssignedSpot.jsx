import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import ParkingGrid from '../components/ParkingGrid'
import { useApp } from '../context/AppContext'

export default function AssignedSpot() {
  const navigate = useNavigate()
  const { currentSession } = useApp()
  const spot = currentSession?.spot || 'A3'
  const floor = currentSession?.floor || '1st Floor'
  const zone = currentSession?.zone || 'Zone 1'

  return (
    <Layout bgColor="bg-spark-blue">
      <div className="px-5 py-4">
        <h2 className="font-poppins font-bold text-lg text-white text-center mb-4">
          Assigned Spot
        </h2>

        {/* Floor/Zone indicators */}
        <div className="flex gap-2 justify-center mb-3">
          <span className="bg-white text-spark-blue px-4 py-1.5 rounded-full text-xs font-semibold">
            {floor}
          </span>
          <span className="bg-spark-gold text-spark-dark px-4 py-1.5 rounded-full text-xs font-semibold">
            {zone}
          </span>
        </div>

        {/* Parking Grid */}
        <div className="bg-white/10 rounded-2xl p-3">
          <ParkingGrid floor={floor} zone={zone} />
        </div>

        {/* Bottom confirmation card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl p-5 mt-4"
        >
          <h3 className="font-poppins font-semibold text-sm text-spark-dark text-center">
            Let's go to your parking spot!
          </h3>
          <p className="text-spark-gray text-xs text-center mt-2">
            Have you parked at {floor} {spot} yet?
          </p>
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => navigate('/your-spot')}
              className="btn-press flex-1 bg-spark-blue text-white py-2.5 rounded-full font-poppins font-semibold text-sm"
            >
              Yes
            </button>
            <button
              onClick={() => navigate('/arrived')}
              className="btn-press flex-1 border-2 border-spark-blue text-spark-blue py-2.5 rounded-full font-poppins font-semibold text-sm"
            >
              Not yet
            </button>
          </div>
        </motion.div>
      </div>
    </Layout>
  )
}
