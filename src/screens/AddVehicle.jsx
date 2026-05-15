import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, Car, Hash, CircleDot } from 'lucide-react'
import SparkLogo from '../components/SparkLogo'
import { useApp } from '../context/AppContext'

const colors = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'Gray/Silver', hex: '#9CA3AF' },
  { name: 'Blue', hex: '#1E74F2' },
  { name: 'Green', hex: '#22C55E' },
]

const vehicleTypes = ['Sedan', 'SUV', 'Hatchback', 'Van', 'Motorcycle']

export default function AddVehicle() {
  const [selectedColor, setSelectedColor] = useState('Blue')
  const [selectedType, setSelectedType] = useState('')
  const [plate, setPlate] = useState('')
  const [model, setModel] = useState('')
  const [isEV, setIsEV] = useState(false)
  const [showColorDropdown, setShowColorDropdown] = useState(false)
  const [showTypeDropdown, setShowTypeDropdown] = useState(false)
  const navigate = useNavigate()
  const { setVehicle } = useApp()

  const handleNext = () => {
    setVehicle({ type: selectedType, make: '', model, plateNumber: plate, color: selectedColor })
    navigate('/add-payment')
  }

  const carColor = colors.find(c => c.name === selectedColor)?.hex || '#1E74F2'

  return (
    <div className="flex flex-col items-center h-screen bg-white px-8 py-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex flex-col items-center"
      >
        {/* Logo */}
        <SparkLogo size={140} />

        {/* Heading */}
        <h2 className="font-poppins font-bold text-xl text-spark-dark mt-2">Add a Vehicle</h2>

        {/* Car Illustration */}
        <div className="my-6 w-full flex justify-center">
          <svg width="260" height="130" viewBox="0 0 260 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Car body */}
            <path d="M40 80 L55 45 Q60 35 75 35 L185 35 Q195 35 200 45 L215 80 Q218 85 215 88 L215 95 L40 95 L40 88 Q38 85 40 80Z" fill={carColor} stroke={carColor === '#FFFFFF' ? '#CBD5E1' : 'none'} strokeWidth="1" />
            {/* Roof */}
            <path d="M80 35 L88 18 Q92 12 100 12 L160 12 Q168 12 172 18 L180 35" fill={carColor} stroke={carColor === '#FFFFFF' ? '#CBD5E1' : 'none'} strokeWidth="1" />
            {/* Windows */}
            <path d="M85 35 L91 20 Q93 16 98 16 L128 16 L128 35 Z" fill="#B0D4FF" opacity="0.7" />
            <path d="M132 16 L162 16 Q167 16 169 20 L175 35 L132 35 Z" fill="#B0D4FF" opacity="0.7" />
            {/* Headlights */}
            <rect x="210" y="68" width="10" height="8" rx="3" fill="#FCD34D" />
            <rect x="36" y="68" width="10" height="8" rx="3" fill="#FCD34D" />
            {/* Wheels */}
            <circle cx="80" cy="95" r="16" fill="#1E293B" />
            <circle cx="80" cy="95" r="10" fill="#475569" />
            <circle cx="80" cy="95" r="4" fill="#94A3B8" />
            <circle cx="180" cy="95" r="16" fill="#1E293B" />
            <circle cx="180" cy="95" r="10" fill="#475569" />
            <circle cx="180" cy="95" r="4" fill="#94A3B8" />
            {/* Reflection */}
            <path d="M60 55 L100 55" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
          </svg>
        </div>

        {/* Form fields with icons */}
        <div className="w-full space-y-3">
          {/* Vehicle Type */}
          <div className="relative flex items-center gap-3">
            <Car className="w-5 h-5 text-spark-gray flex-shrink-0" />
            <button
              onClick={() => { setShowTypeDropdown(!showTypeDropdown); setShowColorDropdown(false) }}
              className="flex-1 flex items-center justify-between px-4 py-3 border-b-2 border-gray-200 text-sm"
            >
              <span className={selectedType ? 'text-spark-dark' : 'text-gray-400'}>{selectedType || 'Vehicle Type'}</span>
              <ChevronDown className="w-4 h-4 text-spark-gray" />
            </button>
            {showTypeDropdown && (
              <div className="absolute top-full left-8 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                {vehicleTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => { setSelectedType(type); setShowTypeDropdown(false) }}
                    className={`w-full px-4 py-3 text-left text-sm hover:bg-blue-50 ${selectedType === type ? 'bg-blue-50 text-spark-blue' : 'text-spark-dark'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Vehicle Color */}
          <div className="relative flex items-center gap-3">
            <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" style={{ backgroundColor: carColor }} />
            <button
              onClick={() => { setShowColorDropdown(!showColorDropdown); setShowTypeDropdown(false) }}
              className="flex-1 flex items-center justify-between px-4 py-3 border-b-2 border-gray-200 text-sm"
            >
              <span className={selectedColor ? 'text-spark-dark' : 'text-gray-400'}>{selectedColor || 'Vehicle Color'}</span>
              <ChevronDown className="w-4 h-4 text-spark-gray" />
            </button>
            {showColorDropdown && (
              <div className="absolute top-full left-8 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                {colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => { setSelectedColor(color.name); setShowColorDropdown(false) }}
                    className={`w-full px-4 py-3 flex items-center gap-3 text-left text-sm hover:bg-blue-50 ${selectedColor === color.name ? 'bg-blue-50' : ''}`}
                  >
                    <div className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: color.hex }} />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Plate Number */}
          <div className="flex items-center gap-3">
            <Hash className="w-5 h-5 text-spark-gray flex-shrink-0" />
            <input
              type="text"
              value={plate}
              onChange={(e) => setPlate(e.target.value)}
              className="flex-1 px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent"
              placeholder="Plate Number #"
            />
          </div>

          {/* Car Model */}
          <div className="flex items-center gap-3">
            <CircleDot className="w-5 h-5 text-spark-gray flex-shrink-0" />
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="flex-1 px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent"
              placeholder="Car Model"
            />
          </div>

          {/* Electronic Vehicle toggle */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setIsEV(!isEV)}
              className={`w-9 h-5 rounded-full transition-colors relative ${isEV ? 'bg-spark-blue' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${isEV ? 'translate-x-4' : 'translate-x-0.5'}`} />
            </button>
            <span className="text-sm text-spark-dark">Electronic Vehicle</span>
          </div>
        </div>

        {/* Bottom: dots + Next button */}
        <div className="flex items-center justify-between w-full mt-auto pt-8 pb-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-300" />
            <div className="w-3 h-3 rounded-full bg-gray-300" />
            <div className="w-3 h-3 rounded-full bg-spark-blue" />
          </div>
          <button
            onClick={handleNext}
            className="btn-press bg-spark-blue text-white font-poppins font-semibold px-7 py-2.5 rounded-full text-sm"
          >
            Next
          </button>
        </div>
      </motion.div>
    </div>
  )
}
