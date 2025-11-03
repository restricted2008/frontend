import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

function FloatingActionButton() {
  const navigate = useNavigate()
  const { role } = useSelector((state) => state.auth)
  const { t } = useTranslation()

  const actions = {
    farmer: [
      { icon: '➕', label: 'register', action: () => navigate('/produce-registration') }
    ],
    distributor: [
      { icon: '📷', label: 'scan', action: () => navigate('/scan-qr') }
    ],
    retailer: [
      { icon: '📷', label: 'scan', action: () => navigate('/scan-qr') }
    ],
    consumer: [
      { icon: '📷', label: 'scan', action: () => navigate('/scan-qr') }
    ]
  }

  const roleActions = actions[role] || []

  if (roleActions.length === 0) return null

  const primaryAction = roleActions[0]

  return (
    <button
      onClick={primaryAction.action}
      className="fixed bottom-20 right-4 w-14 h-14 bg-cream border-2 border-green-border rounded-full shadow-lg tap-target flex items-center justify-center z-40 max-w-mobile mx-auto"
      aria-label={t(`actions.${primaryAction.label}`)}
    >
      <span className="text-2xl">{primaryAction.icon}</span>
    </button>
  )
}

export default FloatingActionButton
