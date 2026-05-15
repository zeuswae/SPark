import { createContext, useContext, useState } from 'react'
import { mockUser, mockSession, mockHistory } from '../data/mock'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(mockUser)
  const [vehicle, setVehicle] = useState(mockUser.vehicle)
  const [currentSession, setCurrentSession] = useState(null)
  const [parkingHistory, setParkingHistory] = useState(mockHistory)
  const [hasActiveSession, setHasActiveSession] = useState(false)

  const login = () => {
    setIsAuthenticated(true)
  }

  const logout = () => {
    setIsAuthenticated(false)
  }

  const startSession = () => {
    setCurrentSession(mockSession)
    setHasActiveSession(true)
  }

  const endSession = () => {
    const ended = {
      ...currentSession,
      endTime: new Date().toISOString(),
      status: "Completed"
    }
    setCurrentSession(ended)
    setHasActiveSession(false)
    setParkingHistory(prev => [
      { code: ended.parkingCode, location: ended.location, address: ended.address, amount: 70.00, status: "Completed" },
      ...prev
    ])
  }

  const value = {
    isAuthenticated,
    user,
    setUser,
    vehicle,
    setVehicle,
    currentSession,
    setCurrentSession,
    parkingHistory,
    hasActiveSession,
    login,
    logout,
    startSession,
    endSession,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
