import { useNavigate, useLocation } from 'react-router-dom'
import { LayoutGrid, Clock, KeyRound, User } from 'lucide-react'

const navItems = [
  { icon: LayoutGrid, path: '/home', label: 'Home' },
  { icon: Clock, path: '/history', label: 'History' },
  { icon: KeyRound, path: '/parking-slots', label: 'Parking' },
  { icon: User, path: '/account', label: 'Profile' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 flex justify-around items-center z-50">
      {navItems.map(({ icon: Icon, path, label }) => {
        const isActive = location.pathname === path
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`btn-press flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-colors ${
              isActive ? 'text-spark-blue' : 'text-spark-gray'
            }`}
          >
            <div className={`p-1.5 rounded-full ${isActive ? 'bg-blue-50' : ''}`}>
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[9px] font-medium">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
