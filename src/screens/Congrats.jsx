import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SparkLogo from '../components/SparkLogo'
import { useApp } from '../context/AppContext'

export default function Congrats() {
  const navigate = useNavigate()
  const { login } = useApp()

  const handleGo = () => {
    login()
    navigate('/home')
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="flex flex-col items-center text-center"
      >
        <SparkLogo size={200} />
        <h1 className="font-poppins font-bold text-2xl text-spark-dark mt-8">You're all set!</h1>
        <p className="text-spark-gray text-sm mt-2">Ready? Let's go!</p>
        <button
          onClick={handleGo}
          className="btn-press mt-10 bg-spark-blue text-white font-poppins font-semibold px-10 py-3 rounded-full text-sm"
        >
          Let's Go
        </button>
      </motion.div>
    </div>
  )
}
