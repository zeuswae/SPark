import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SparkLogo from '../components/SparkLogo'

const paymentMethods = [
  { name: 'Mastercard', color1: '#EB001B', color2: '#F79E1B' },
  { name: 'GCash', color1: '#007DFE', color2: '#007DFE' },
  { name: 'BDO', color1: '#004B8D', color2: '#FFD700' },
]

export default function AddPayment() {
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [cardNumber, setCardNumber] = useState('')
  const [cardHolder, setCardHolder] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [saveInfo, setSaveInfo] = useState(false)
  const navigate = useNavigate()

  const handleSave = (e) => {
    e.preventDefault()
    navigate('/congrats')
  }

  return (
    <div className="flex flex-col items-center h-screen bg-white px-8 py-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex flex-col items-center"
      >
        <SparkLogo size={130} />
        <h2 className="font-poppins font-bold text-xl text-spark-dark mt-2">Add Payment Info</h2>

        {/* Payment Methods */}
        <div className="grid grid-cols-3 gap-3 w-full mt-6">
          {paymentMethods.map((method) => (
            <button
              key={method.name}
              onClick={() => setSelectedMethod(method.name)}
              className={`btn-press p-3 rounded-xl border-2 flex flex-col items-center gap-2 ${
                selectedMethod === method.name ? 'border-spark-blue bg-blue-50' : 'border-gray-200'
              }`}
            >
              <div className="flex gap-0.5">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: method.color1 }} />
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: method.color2 }} />
              </div>
              <span className="text-[10px] font-medium text-spark-dark">{method.name}</span>
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="w-full mt-6 space-y-4">
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue bg-transparent"
            placeholder="Card Number"
          />
          <input
            type="text"
            value={cardHolder}
            onChange={(e) => setCardHolder(e.target.value)}
            className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue bg-transparent"
            placeholder="Cardholder Name"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue bg-transparent"
              placeholder="MM/YY"
            />
            <input
              type="text"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue bg-transparent"
              placeholder="CVV"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={saveInfo}
              onChange={(e) => setSaveInfo(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-spark-blue focus:ring-spark-blue"
            />
            <span className="text-sm text-spark-dark">Save payment info</span>
          </label>

          <button
            type="submit"
            className="btn-press w-full bg-spark-blue text-white py-3.5 rounded-full font-poppins font-semibold text-sm"
          >
            Save
          </button>
        </form>

        <button
          onClick={() => navigate('/congrats')}
          className="mt-3 text-spark-blue text-sm font-medium"
        >
          Skip
        </button>
      </motion.div>
    </div>
  )
}
