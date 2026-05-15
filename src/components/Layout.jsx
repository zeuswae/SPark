import TopBar from './TopBar'
import BottomNav from './BottomNav'

export default function Layout({ children, showTopBar = true, showBottomNav = true, bgColor = 'bg-white' }) {
  return (
    <div className={`flex flex-col h-screen w-full ${bgColor} relative`}>
      {showTopBar && <TopBar />}
      <div className={`flex-1 overflow-y-auto ${showBottomNav ? 'pb-20' : ''}`}>
        {children}
      </div>
      {showBottomNav && <BottomNav />}
    </div>
  )
}
