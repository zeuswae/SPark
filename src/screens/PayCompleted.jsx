import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { useApp } from '../context/AppContext'

export default function PayCompleted() {
  const navigate = useNavigate()
  const { currentSession } = useApp()

  const session = currentSession || {
    parkingCode: 'ASDPGH-RL-1234',
    location: 'Ezem Malls',
    startTime: '2025-09-15T09:00:00',
    endTime: '2025-09-15T10:24:00',
    status: 'Completed',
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
                Completed
              </span>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">Start Time</span>
                <span className="text-xs font-medium text-spark-dark">{formatTime(session.startTime)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">End Time</span>
                <span className="text-xs font-medium text-spark-dark">{formatTime(session.endTime)}</span>
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <h5 className="font-poppins font-semibold text-sm text-spark-dark">Fee Breakdown</h5>
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">1st hour parking</span>
                <span className="text-xs text-spark-dark">₱ 50.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">Tax</span>
                <span className="text-xs text-spark-dark">₱ 6.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-spark-gray">Additional</span>
                <span className="text-xs text-spark-dark">₱ 14.00</span>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-2">
                <span className="text-sm font-bold text-spark-dark">Total Cost</span>
                <span className="text-sm font-bold text-spark-blue">₱ 70.00</span>
              </div>
            </div>

            <p className="text-center text-xs text-spark-gray mt-3">
              Please scan your QR at the exit. Thank you!
            </p>
          </div>

          <button
            onClick={() => navigate('/home')}
            className="btn-press w-full mt-5 bg-spark-blue text-white py-3 rounded-full font-poppins font-semibold text-sm"
          >
            Re-Book Parking
          </button>
        </motion.div>
      </div>
    </Layout>
  )
}
