import { useNavigate } from 'react-router-dom'
import SparkLogo from './SparkLogo'

export default function TopBar() {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-center px-5 py-2 bg-white">
      <div className="cursor-pointer" onClick={() => navigate('/home')}>
        <SparkLogo size={80} />
      </div>
    </div>
  )
}
