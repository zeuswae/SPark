import { motion } from 'framer-motion'
import { parkingSlots } from '../data/mock'
import { useApp } from '../context/AppContext'

export default function ParkingGrid({ floor, zone }) {
  const { currentSession } = useApp()
  const slots = parkingSlots[floor]?.[zone] || []
  const assignedSpot = currentSession?.spot

  return (
    <div className="flex flex-col items-center gap-2 px-4 py-4">
      {slots.map((row, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-1 w-full justify-center">
          {row.map((slot, colIndex) => {
            if (slot === null) {
              return (
                <div key={colIndex} className="w-10 flex items-center justify-center">
                  <div className="w-[2px] h-12 bg-white/20" />
                </div>
              )
            }

            const isAssigned = slot === assignedSpot
            return (
              <motion.div
                key={colIndex}
                className={`w-14 h-12 rounded-lg flex items-center justify-center text-[10px] font-semibold relative ${
                  isAssigned
                    ? 'bg-spark-gold text-spark-dark'
                    : 'bg-gray-700 text-gray-400'
                }`}
                animate={isAssigned ? { scale: [1, 1.05, 1] } : {}}
                transition={isAssigned ? { repeat: Infinity, duration: 2 } : {}}
              >
                {isAssigned && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-spark-dark text-[8px] font-bold px-2 py-0.5 rounded-full shadow">
                    Your Parking Spot
                  </div>
                )}
                <span>{slot}</span>
              </motion.div>
            )
          })}
        </div>
      ))}
      {/* Entrance arrow */}
      <div className="flex flex-col items-center mt-4 text-white/60">
        <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-white/60" />
        <div className="text-[10px] mt-1">Entrance</div>
      </div>
    </div>
  )
}
