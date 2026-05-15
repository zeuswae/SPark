import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import QRCodeDisplay from '../components/QRCodeDisplay'
import { useApp } from '../context/AppContext'
import SparkyIllustration from '../components/SparkyIllustration'

export default function QRCode() {
  const { currentSession, hasActiveSession } = useApp()

  if (!hasActiveSession && !currentSession) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center px-5 py-12 min-h-[60vh]">
          <SparkyIllustration size={130} mood="sad" />
          <p className="text-spark-dark text-center text-base mt-4 font-poppins font-semibold">
            Kroo-kroo....
          </p>
          <p className="text-spark-gray text-center text-sm mt-1 font-poppins">
            You haven't listed a parking spot or a location yet.
          </p>
        </div>
      </Layout>
    )
  }

  const session = currentSession || {
    parkingCode: 'ASDPGH-RL-1234',
    placeNumber: 'MNS-2083',
    location: 'Ezem Malls',
    address: 'Cartida Fountain, Santa Cruz, Metro Manila',
    floor: '1st Floor',
    zone: 'Zone 1',
    spot: 'A3',
    startTime: '2025-09-15T09:00:00',
  }

  const formatDate = (iso) => {
    if (!iso) return '--'
    const d = new Date(iso)
    return d.toLocaleString('en-PH', { dateStyle: 'short', timeStyle: 'short' })
  }

  return (
    <Layout>
      <div className="px-5 py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <h3 className="font-poppins font-bold text-lg text-spark-dark text-center">
            Parking QR
          </h3>

          <div className="my-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
            <QRCodeDisplay size={180} />
          </div>

          <p className="font-poppins font-bold text-base text-spark-blue text-center">
            {session.floor}, {session.zone}, {session.spot}
          </p>

          <div className="w-full mt-4 space-y-2 text-sm">
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-spark-gray">Place #</span>
              <span className="font-medium text-spark-dark">{session.placeNumber}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-spark-gray">Car Model</span>
              <span className="font-medium text-spark-dark">Vios 2025 Red</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-spark-gray">Parking Code</span>
              <span className="font-medium text-spark-dark">{session.parkingCode}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-spark-gray">Date From</span>
              <span className="font-medium text-spark-dark">{formatDate(session.startTime)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-spark-gray">Date To</span>
              <span className="font-medium text-spark-dark">{formatDate(session.endTime)}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-spark-gray">Address</span>
              <span className="font-medium text-spark-dark text-right text-xs max-w-[180px]">{session.address}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  )
}
