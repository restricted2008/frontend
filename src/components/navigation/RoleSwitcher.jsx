import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { switchRole } from '../../store/slices/authSlice'
import { useTranslation } from 'react-i18next'

const roles = [
  { id: 'farmer', icon: '👨‍🌾', label: 'farmer' },
  { id: 'distributor', icon: '🚚', label: 'distributor' },
  { id: 'retailer', icon: '🏪', label: 'retailer' },
  { id: 'consumer', icon: '🛒', label: 'consumer' },
  { id: 'government', icon: '🏛️', label: 'government' }
]

function RoleSwitcher() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { role, isAuthenticated } = useSelector((state) => state.auth)
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()

  // Only show if authenticated
  if (!isAuthenticated) {
    return null
  }

  const handleRoleSwitch = (newRole) => {
    dispatch(switchRole(newRole))
    if (newRole === 'government') {
      navigate('/government-analytics')
    } else if (newRole === 'consumer') {
      navigate('/consumer-home')
    } else {
      navigate(`/${newRole}-dashboard`)
    }
    setIsOpen(false)
  }

  const currentRole = roles.find(r => r.id === role)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 border-2 border-green-border rounded-lg tap-target text-sm"
        aria-label={t('nav.switchRole')}
        aria-expanded={isOpen}
      >
        <span className="text-lg">{currentRole?.icon}</span>
        <span className="hidden sm:block text-green-primary">{t(`roles.${role}`)}</span>
        <span className="text-green-primary">▼</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 right-0 card min-w-[180px] z-50">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => handleRoleSwitch(r.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg tap-target text-left ${
                  r.id === role ? 'bg-green-border/20' : 'hover:bg-green-border/10'
                }`}
                aria-label={t(`roles.${r.id}`)}
              >
                <span className="text-xl">{r.icon}</span>
                <span className="flex-1 text-sm text-green-primary">{t(`roles.${r.id}`)}</span>
                {r.id === role && (
                  <span className="text-green-primary">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default RoleSwitcher
