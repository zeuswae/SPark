import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Layout from '../components/Layout'
import { useApp } from '../context/AppContext'

export default function History() {
  const [activeTab, setActiveTab] = useState('history')
  const navigate = useNavigate()
  const { parkingHistory, hasActiveSession, currentSession } = useApp()

  return (
    <Layout>
      <div className="px-5 py-4">
        <h2 className="font-poppins font-bold text-lg text-spark-dark text-center mb-4">
          Parking History
        </h2>

        {/* Tab Switcher */}
        <div className="flex gap-2 justify-center mb-5">
          <button
            onClick={() => setActiveTab('ongoing')}
            className={`btn-press px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'ongoing'
                ? 'bg-spark-blue text-white'
                : 'bg-gray-100 text-spark-gray'
            }`}
          >
            Ongoing
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`btn-press px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'history'
                ? 'bg-spark-blue text-white'
                : 'bg-gray-100 text-spark-gray'
            }`}
          >
            History
          </button>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'ongoing' ? (
            <motion.div
              key="ongoing"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {hasActiveSession && currentSession ? (
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-spark-gray">Parking Code</p>
                      <p className="font-semibold text-sm text-spark-dark">{currentSession.parkingCode}</p>
                    </div>
                    <span className="bg-spark-green text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Ongoing
                    </span>
                  </div>
                  <h4 className="font-poppins font-bold text-base text-spark-dark mt-2">{currentSession.location}</h4>
                  <p className="text-xs text-spark-gray">{currentSession.address}</p>
                  <button
                    onClick={() => navigate('/pay/ongoing')}
                    className="btn-press w-full mt-3 bg-spark-blue text-white py-2.5 rounded-full font-semibold text-sm"
                  >
                    End
                  </button>
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-spark-gray text-sm">No Ongoing Parking</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              {parkingHistory.length > 0 ? (
                parkingHistory.map((record, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs text-spark-gray">Parking Code</p>
                        <p className="font-semibold text-sm text-spark-dark">{record.code}</p>
                      </div>
                      <span className="font-poppins font-bold text-base text-spark-blue">
                        ₱ {record.amount.toFixed(2)}
                      </span>
                    </div>
                    <h4 className="font-poppins font-bold text-sm text-spark-dark mt-2">{record.location}</h4>
                    <p className="text-xs text-spark-gray">{record.address}</p>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16">
                  <p className="text-spark-gray text-sm">No parking history yet</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  )
}
