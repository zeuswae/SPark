import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

export default function ScanQR() {
  const navigate = useNavigate()

  const handleCapture = () => {
    navigate('/pay/ongoing')
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900 relative">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-4 z-10 p-2 text-white"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Camera view (simulated) */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <p className="text-white text-center text-sm font-poppins px-8 mb-8">
          Take a picture of the Parking QR in front of you
        </p>

        {/* Scan frame */}
        <div className="relative w-56 h-56">
          {/* Corner indicators */}
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute inset-0"
          >
            {/* Top-left */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-spark-gold rounded-tl-lg" />
            {/* Top-right */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-spark-gold rounded-tr-lg" />
            {/* Bottom-left */}
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-spark-gold rounded-bl-lg" />
            {/* Bottom-right */}
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-spark-gold rounded-br-lg" />
          </motion.div>

          {/* Scan line animation */}
          <motion.div
            className="absolute left-4 right-4 h-0.5 bg-spark-gold/60"
            animate={{ top: ['10%', '90%', '10%'] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
          />
        </div>
      </div>

      {/* Capture button */}
      <div className="flex justify-center pb-12">
        <button
          onClick={handleCapture}
          className="btn-press w-16 h-16 rounded-full border-4 border-white flex items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full bg-white" />
        </button>
      </div>
    </div>
  )
}
