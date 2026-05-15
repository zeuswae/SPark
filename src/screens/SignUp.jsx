import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SparkLogo from '../components/SparkLogo'

export default function SignUp() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/add-vehicle')
  }

  const updateField = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  return (
    <div className="flex flex-col items-center h-screen bg-white px-10 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex flex-col items-center"
      >
        {/* Logo */}
        <div className="mt-2 mb-4">
          <SparkLogo size={160} />
        </div>

        {/* Heading */}
        <h2 className="font-poppins font-bold text-2xl text-spark-dark">Get Started</h2>
        <p className="text-spark-gray text-sm mt-1">Create An Account</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full mt-6 space-y-4">
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent"
            placeholder="Full Name"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent"
            placeholder="Email"
          />
          <input
            type="password"
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent"
            placeholder="Password"
          />

          {/* Sign Up button */}
          <button
            type="submit"
            className="btn-press w-full mt-4 bg-spark-blue text-white py-3.5 rounded-full font-poppins font-semibold text-sm"
          >
            Sign Up
          </button>
        </form>

        {/* Login With Google */}
        <button className="btn-press w-full mt-4 border-2 border-gray-300 py-3.5 rounded-full font-poppins font-medium text-sm text-spark-dark">
          Login With Google
        </button>

        {/* Already have account */}
        <p className="mt-4 text-sm text-spark-gray">
          Already Have An Account?{' '}
          <button onClick={() => navigate('/login')} className="text-spark-blue font-semibold">
            Login
          </button>
        </p>

        {/* Bottom dots */}
        <div className="flex gap-2 mt-auto pt-6 pb-4">
          <div className="w-3 h-3 rounded-full bg-gray-300" />
          <div className="w-3 h-3 rounded-full bg-gray-300" />
          <div className="w-3 h-3 rounded-full bg-gray-300" />
        </div>
      </motion.div>
    </div>
  )
}
