import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import ParkingGrid from '../components/ParkingGrid'
import { useApp } from '../context/AppContext'

const floors = ['1st Floor', '2nd Floor', '3rd Floor']
const zones = ['Zone 1', 'Zone 2']

export default function ParkingSlots() {
  const [selectedFloor, setSelectedFloor] = useState('1st Floor')
  const [selectedZone, setSelectedZone] = useState('Zone 1')
  const navigate = useNavigate()
  const { currentSession } = useApp()

  return (
    <Layout bgColor="bg-spark-blue">
      <div className="px-5 py-4">
        <h2 className="font-poppins font-bold text-lg text-white text-center mb-4">
          Parking Slots
        </h2>

        {/* Floor Tabs */}
        <div className="flex gap-2 justify-center mb-3">
          {floors.map(floor => (
            <button
              key={floor}
              onClick={() => setSelectedFloor(floor)}
              className={`btn-press px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedFloor === floor
                  ? 'bg-white text-spark-blue'
                  : 'bg-white/20 text-white/70'
              }`}
            >
              {floor}
            </button>
          ))}
        </div>

        {/* Zone Tabs */}
        <div className="flex gap-2 justify-center mb-4">
          {zones.map(zone => (
            <button
              key={zone}
              onClick={() => setSelectedZone(zone)}
              className={`btn-press px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedZone === zone
                  ? 'bg-spark-gold text-spark-dark'
                  : 'bg-white/20 text-white/70'
              }`}
            >
              {zone}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          key={`${selectedFloor}-${selectedZone}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="bg-white/10 rounded-2xl p-3"
        >
          <ParkingGrid floor={selectedFloor} zone={selectedZone} />
        </motion.div>

        {currentSession && (
          <button
            onClick={() => navigate('/assigned-spot')}
            className="btn-press w-full mt-4 bg-spark-gold text-spark-dark py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Go to Your Spot
          </button>
        )}
      </div>
    </Layout>
  )
}
