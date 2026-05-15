import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Car, CreditCard, Settings, LogOut, ChevronRight, User } from 'lucide-react'
import Layout from '../components/Layout'
import { useApp } from '../context/AppContext'

const menuItems = [
  { icon: Car, label: 'My Vehicles', path: '/add-vehicle' },
  { icon: CreditCard, label: 'Payment', path: '/add-payment' },
  { icon: Settings, label: 'Settings', path: null },
  { icon: LogOut, label: 'Log Out', path: '/login', isLogout: true },
]

export default function Account() {
  const navigate = useNavigate()
  const { user, logout } = useApp()

  const handleMenuClick = (item) => {
    if (item.isLogout) {
      logout()
      navigate('/login')
    } else if (item.path) {
      navigate(item.path)
    }
  }

  return (
    <Layout>
      <div className="px-5 py-4">
        <h2 className="font-poppins font-bold text-lg text-spark-dark text-center mb-6">
          Account
        </h2>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center">
              <User className="w-7 h-7 text-spark-blue" />
            </div>
            <div>
              <h3 className="font-poppins font-bold text-base text-spark-dark">{user.name}</h3>
              <p className="text-xs text-spark-gray">{user.email}</p>
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                onClick={() => handleMenuClick(item)}
                className={`btn-press w-full flex items-center justify-between px-5 py-4 ${
                  index < menuItems.length - 1 ? 'border-b border-gray-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${item.isLogout ? 'text-red-500' : 'text-spark-blue'}`} />
                  <span className={`font-poppins font-medium text-sm ${item.isLogout ? 'text-red-500' : 'text-spark-dark'}`}>
                    {item.label}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-spark-gray" />
              </button>
            )
          })}
        </motion.div>
      </div>
    </Layout>
  )
}
