import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Splash from './screens/Splash'
import Welcome from './screens/Welcome'
import Login from './screens/Login'
import SignUp from './screens/SignUp'
import AddVehicle from './screens/AddVehicle'
import AddPayment from './screens/AddPayment'
import Congrats from './screens/Congrats'
import Home from './screens/Home'
import SelectLocation from './screens/SelectLocation'
import Sparky from './screens/Sparky'
import ParkingSlots from './screens/ParkingSlots'
import Arrived from './screens/Arrived'
import AssignedSpot from './screens/AssignedSpot'
import ParkedConfirmation from './screens/ParkedConfirmation'
import YourSpot from './screens/YourSpot'
import ScanQR from './screens/ScanQR'
import QRCode from './screens/QRCode'
import PayOngoing from './screens/PayOngoing'
import PayCompleted from './screens/PayCompleted'
import History from './screens/History'
import Account from './screens/Account'

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="w-full max-w-[390px] min-h-screen relative bg-white mx-auto overflow-hidden shadow-2xl">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Splash /></PageWrapper>} />
          <Route path="/welcome" element={<PageWrapper><Welcome /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/signup" element={<PageWrapper><SignUp /></PageWrapper>} />
          <Route path="/add-vehicle" element={<PageWrapper><AddVehicle /></PageWrapper>} />
          <Route path="/add-payment" element={<PageWrapper><AddPayment /></PageWrapper>} />
          <Route path="/congrats" element={<PageWrapper><Congrats /></PageWrapper>} />
          <Route path="/home" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/search" element={<PageWrapper><SelectLocation /></PageWrapper>} />
          <Route path="/sparky" element={<PageWrapper><Sparky /></PageWrapper>} />
          <Route path="/parking-slots" element={<PageWrapper><ParkingSlots /></PageWrapper>} />
          <Route path="/arrived" element={<PageWrapper><Arrived /></PageWrapper>} />
          <Route path="/assigned-spot" element={<PageWrapper><AssignedSpot /></PageWrapper>} />
          <Route path="/parked" element={<PageWrapper><ParkedConfirmation /></PageWrapper>} />
          <Route path="/your-spot" element={<PageWrapper><YourSpot /></PageWrapper>} />
          <Route path="/scan-qr" element={<PageWrapper><ScanQR /></PageWrapper>} />
          <Route path="/qr" element={<PageWrapper><QRCode /></PageWrapper>} />
          <Route path="/pay/ongoing" element={<PageWrapper><PayOngoing /></PageWrapper>} />
          <Route path="/pay/completed" element={<PageWrapper><PayCompleted /></PageWrapper>} />
          <Route path="/history" element={<PageWrapper><History /></PageWrapper>} />
          <Route path="/account" element={<PageWrapper><Account /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
