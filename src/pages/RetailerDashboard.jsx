import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import BottomTabBar from '../components/navigation/BottomTabBar'
import FloatingActionButton from '../components/navigation/FloatingActionButton'

function RetailerDashboard() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const inventory = [
    { id: 1, name: 'Organic Tomatoes', quantity: 50, expiry: '2024-01-20', alert: true },
    { id: 2, name: 'Fresh Potatoes', quantity: 100, expiry: '2024-01-25', alert: false },
    { id: 3, name: 'Carrots', quantity: 75, expiry: '2024-01-18', alert: true }
  ]

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <h1 className="text-2xl font-semibold text-green-primary mb-4">{t('retailer.dashboard')}</h1>
      </div>

      {/* Inventory Grid */}
      <div className="px-4 py-6">
        <h2 className="text-xl font-semibold text-green-primary mb-4">{t('retailer.inventory')}</h2>
        <div className="grid grid-cols-2 gap-4">
          {inventory.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/batch/${item.id}`)}
              className={`card cursor-pointer hover:bg-green-border/10 ${
                item.alert ? 'border-red-600' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm text-green-primary">{item.name}</h3>
                {item.alert && <span className="text-lg">⚠️</span>}
              </div>
              <p className="text-xs text-green-primary/70 mb-1">{t('retailer.quantity')}: {item.quantity} kg</p>
              <p className="text-xs text-green-primary/70">{t('retailer.expiry')}: {item.expiry}</p>
            </div>
          ))}
        </div>
      </div>

      <BottomTabBar />
      <FloatingActionButton />
    </div>
  )
}

export default RetailerDashboard
