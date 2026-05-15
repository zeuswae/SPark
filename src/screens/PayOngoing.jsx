import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { useApp } from '../context/AppContext'

export default function PayOngoing() {
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()
  const { currentSession, endSession } = useApp()

  const session = currentSession || {
    parkingCode: 'ASDPGH-RL-1234',
    location: 'Ezem Malls',
    startTime: '2025-09-15T09:00:00',
    endTime: null,
    status: 'Ongoing',
  }

  const handleEnd = () => {
    endSession()
    navigate('/pay/completed')
  }

  const formatTime = (iso) => {
    if (!iso) return '--:--'
    const d = new Date(iso)
    return d.toLocaleString('en-PH', { dateStyle: 'short', timeStyle: 'short' })
  }

  return (
    <Layout>
      <div className="px-5 py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <h3 className="font-poppins font-bold text-lg text-spark-dark text-center">
            Parking Payment
          </h3>

          <div className="mt-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-spark-gray">Parking Code</span>
              <span className="text-sm font-semibold text-spark-dark">{session.parkingCode}</span>
            </div>

            <div className="text-center py-2">
              <h4 className="font-poppins font-bold text-xl text-spark-dark">{session.location}</h4>
              <span className="inline-block mt-2 bg-spark-green text-white text-xs font-bold px-3 py-1 rounded-full">
                {session.status}
              </span>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">Parking Start Time</span>
                <span className="text-xs font-medium text-spark-dark">{formatTime(session.startTime)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">Parking End Time</span>
                <span className="text-xs font-medium text-spark-dark">{formatTime(session.endTime)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowConfirm(true)}
            className="btn-press w-full mt-5 bg-spark-gold text-spark-dark py-3 rounded-full font-poppins font-semibold text-sm"
          >
            End
          </button>
        </motion.div>

        {/* Confirmation Modal */}
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-8"
          >
            <div className="bg-white rounded-2xl p-6 w-full max-w-[320px]">
              <h4 className="font-poppins font-bold text-base text-spark-dark text-center">
                End Parking Session?
              </h4>
              <p className="text-spark-gray text-sm text-center mt-2">
                Are you sure you want to end your parking session?
              </p>
              <div className="flex gap-3 mt-5">
                <button
                  onClick={handleEnd}
                  className="btn-press flex-1 bg-spark-blue text-white py-3 rounded-full font-semibold text-sm"
                >
                  Yes, End
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="btn-press flex-1 border-2 border-gray-200 text-spark-dark py-3 rounded-full font-semibold text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  )
}
