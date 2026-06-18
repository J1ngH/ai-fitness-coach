import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Home, Dumbbell, Calendar, User } from 'lucide-react'

const tabs = [
  { to: '/', icon: Home, label: '首页' },
  { to: '/exercises', icon: Dumbbell, label: '动作库' },
  { to: '/plan', icon: Calendar, label: '计划' },
  { to: '/profile', icon: User, label: '我的' },
]

export default function Layout() {
  const location = useLocation()
  const hideNav = location.pathname.startsWith('/onboarding') ||
    location.pathname === '/welcome' ||
    location.pathname.startsWith('/plan/generate')

  return (
    <div className="app-container flex flex-col min-h-screen">
      <main className="flex-1 overflow-y-auto pb-16">
        <Outlet />
      </main>
      {!hideNav && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-gray-100 safe-bottom z-40">
          <div className="flex items-center justify-around h-14">
            {tabs.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                    isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
                  }`
                }
              >
                <Icon size={22} />
                <span className="text-[10px] font-medium">{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  )
}
