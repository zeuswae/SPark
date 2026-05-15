import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SparkLogo from '../components/SparkLogo'
import { useApp } from '../context/AppContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const { login } = useApp()

  const handleLogin = (e) => {
    e.preventDefault()
    login()
    navigate('/home')
  }

  return (
    <div className="flex flex-col items-center h-screen bg-white px-10 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex flex-col items-center"
      >
        {/* Logo */}
        <div className="mt-4 mb-6">
          <SparkLogo size={180} />
        </div>

        {/* Heading */}
        <h2 className="font-poppins font-bold text-2xl text-spark-dark">Welcome Back!</h2>
        <p className="text-spark-gray text-sm mt-1">Enter your account details to login</p>

        {/* Form */}
        <form onSubmit={handleLogin} className="w-full mt-8 space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent"
              placeholder="Email"
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-b-2 border-gray-200 text-spark-dark text-sm focus:outline-none focus:border-spark-blue transition-colors bg-transparent pr-16"
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-spark-gray text-sm font-medium"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="text-center pt-2">
            <button type="button" className="text-spark-blue text-sm font-medium">
              Forgot password?
            </button>
          </div>
        </form>

        {/* Login With Google button */}
        <button
          onClick={handleLogin}
          className="btn-press w-full mt-12 border-2 border-gray-300 py-3.5 rounded-full font-poppins font-medium text-sm text-spark-dark"
        >
          Login With Google
        </button>

        {/* Create Account link */}
        <button
          onClick={() => navigate('/signup')}
          className="mt-4 text-spark-blue text-sm font-medium"
        >
          Create A New Account
        </button>

        {/* Bottom dots */}
        <div className="flex gap-2 mt-auto pt-8 pb-4">
          <div className="w-3 h-3 rounded-full bg-gray-300" />
          <div className="w-3 h-3 rounded-full bg-spark-blue" />
          <div className="w-3 h-3 rounded-full bg-gray-300" />
        </div>
      </motion.div>
    </div>
  )
}
