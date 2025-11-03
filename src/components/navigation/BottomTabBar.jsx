import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

const tabs = [
  { path: '/farmer-dashboard', icon: '🏠', label: 'dashboard', roles: ['farmer'], exact: false },
  { path: '/distributor-dashboard', icon: '🚚', label: 'dashboard', roles: ['distributor'], exact: false },
  { path: '/retailer-dashboard', icon: '🏪', label: 'dashboard', roles: ['retailer'], exact: false },
  { path: '/consumer-home', icon: '🏠', label: 'home', roles: ['consumer'], exact: false },
  { path: '/government-analytics', icon: '📊', label: 'analytics', roles: ['government', 'admin'], exact: false },
  { path: '/profile', icon: '👤', label: 'profile', roles: ['farmer', 'distributor', 'retailer', 'consumer', 'government', 'admin'], exact: true }
]

function BottomTabBar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { role } = useSelector((state) => state.auth)
  const { t } = useTranslation()

  const roleTabs = tabs.filter(tab => 
    tab.roles.includes(role) || tab.roles.includes('all')
  )

  const activeTab = roleTabs.find(tab => 
    tab.exact ? location.pathname === tab.path : location.pathname.startsWith(tab.path)
  )

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-cream border-t-2 border-green-border safe-area-bottom z-50 max-w-mobile mx-auto">
      <div className="flex justify-around items-center py-2">
        {roleTabs.map((tab) => {
          const isActive = activeTab?.path === tab.path
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center justify-center tap-target px-4 py-2 rounded-lg flex-1"
              aria-label={t(`nav.${tab.label}`)}
            >
              <span className={`text-2xl mb-1 ${isActive ? 'opacity-100' : 'opacity-50'}`}>
                {tab.icon}
              </span>
              <span className={`text-xs ${isActive ? 'text-green-primary font-medium' : 'text-green-primary/60'}`}>
                {t(`nav.${tab.label}`)}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default BottomTabBar
