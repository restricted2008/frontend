import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import BottomTabBar from '../components/navigation/BottomTabBar'
import FloatingActionButton from '../components/navigation/FloatingActionButton'

function ConsumerHome() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <h1 className="text-2xl font-semibold text-green-primary mb-4">{t('consumer.home')}</h1>
      </div>

      {/* Scan QR Card */}
      <div className="px-4 py-6">
        <button
          onClick={() => navigate('/scan-qr')}
          className="card w-full text-center"
        >
          <div className="text-6xl mb-4">📷</div>
          <h2 className="text-xl font-semibold text-green-primary mb-2">{t('consumer.scanQR')}</h2>
          <p className="text-sm text-green-primary/70">{t('consumer.scanDesc')}</p>
        </button>
      </div>

      {/* Recent Scans */}
      <div className="px-4">
        <h2 className="text-xl font-semibold text-green-primary mb-4">{t('consumer.recentScans')}</h2>
        <div className="text-center py-12">
          <span className="text-6xl block mb-4">🔍</span>
          <p className="text-green-primary/70">{t('consumer.noScans')}</p>
        </div>
      </div>

      <BottomTabBar />
      <FloatingActionButton />
    </div>
  )
}

export default ConsumerHome
