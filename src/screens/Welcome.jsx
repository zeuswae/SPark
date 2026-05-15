import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SparkLogo from '../components/SparkLogo'

const slides = [
  { title: "Welcome to SPark", subtitle: "The Smart Way to Parking." },
  { title: "Find Spots Easily", subtitle: "Real-time parking availability at your fingertips." },
  { title: "Park with Confidence", subtitle: "Navigate directly to your assigned spot." },
]

export default function Welcome() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const navigate = useNavigate()

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      navigate('/login')
    }
  }

  return (
    <div className="flex flex-col items-center justify-between h-screen bg-white px-8 py-12">
      {/* Main content - centered */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <SparkLogo size={220} />
            <h2 className="font-poppins font-semibold text-2xl text-spark-dark mt-8">
              {slides[currentSlide].title}
            </h2>
            <p className="text-spark-gray text-sm mt-2 font-poppins">
              {slides[currentSlide].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: dots left, Next button right */}
      <div className="flex items-center justify-between w-full">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentSlide ? 'bg-spark-blue' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="btn-press bg-spark-blue text-white font-poppins font-semibold px-7 py-2.5 rounded-full text-sm"
        >
          {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
        </button>
      </div>
    </div>
  )
}
