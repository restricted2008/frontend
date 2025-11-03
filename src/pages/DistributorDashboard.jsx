import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import BottomTabBar from '../components/navigation/BottomTabBar'
import FloatingActionButton from '../components/navigation/FloatingActionButton'

function DistributorDashboard() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const batches = [
    { id: 1, from: 'Farmer A', to: 'Retailer X', status: 'in-transit', date: '2024-01-15' },
    { id: 2, from: 'Farmer B', to: 'Retailer Y', status: 'received', date: '2024-01-14' }
  ]

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <h1 className="text-2xl font-semibold text-green-primary mb-4">{t('distributor.dashboard')}</h1>
      </div>

      {/* Timeline */}
      <div className="px-4 py-6">
        <h2 className="text-xl font-semibold text-green-primary mb-4">{t('distributor.batchTimeline')}</h2>
        <div className="space-y-4">
          {batches.map((batch, index) => (
            <div
              key={batch.id}
              className="card"
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-green-primary rounded-full" />
                  {index < batches.length - 1 && (
                    <div className="w-0.5 h-full bg-green-border/30 mt-2" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-green-primary mb-1">{batch.from} → {batch.to}</h3>
                  <p className="text-sm text-green-primary/70 mb-2">{batch.date}</p>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      batch.status === 'in-transit' 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-border/20 text-green-primary'
                    }`}>
                      {batch.status}
                    </span>
                    <button
                      onClick={() => navigate('/scan-qr')}
                      className="text-sm text-green-primary hover:underline"
                    >
                      {t('actions.scan')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomTabBar />
      <FloatingActionButton />
    </div>
  )
}

export default DistributorDashboard
