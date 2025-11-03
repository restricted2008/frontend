import React from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import BottomTabBar from '../components/navigation/BottomTabBar'

function GovernmentAnalytics() {
  const { t } = useTranslation()

  const stats = [
    { label: t('government.totalProducers'), value: '1,234', icon: '👨‍🌾' },
    { label: t('government.totalBatches'), value: '5,678', icon: '📦' },
    { label: t('government.fraudAlerts'), value: '12', icon: '⚠️', alert: true },
    { label: t('government.verified'), value: '98%', icon: '✓' }
  ]

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <h1 className="text-2xl font-semibold text-green-primary mb-4">{t('government.analytics')}</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 p-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`card ${stat.alert ? 'border-red-600' : ''}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">{stat.icon}</span>
              {stat.alert && <span className="text-red-600">⚠️</span>}
            </div>
            <p className="text-2xl font-semibold text-green-primary mb-1">{stat.value}</p>
            <p className="text-xs text-green-primary/70">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Fraud Alerts */}
      <div className="px-4 py-6">
        <h2 className="text-xl font-semibold text-green-primary mb-4">{t('government.fraudAlerts')}</h2>
        <div className="space-y-3">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="card border-l-4 border-red-600"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-green-primary mb-1">{t('government.alert')} #{item}</h3>
                  <p className="text-sm text-green-primary/70">Producer ID: ABC123</p>
                </div>
                <button className="text-red-600 text-sm font-semibold hover:underline">
                  {t('government.blacklist')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomTabBar />
    </div>
  )
}

export default GovernmentAnalytics
