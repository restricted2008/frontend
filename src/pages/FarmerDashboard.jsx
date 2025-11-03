import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setBatches } from '../store/slices/produceSlice'
import BottomTabBar from '../components/navigation/BottomTabBar'
import FloatingActionButton from '../components/navigation/FloatingActionButton'
import apiService from '../services/apiService'

function FarmerDashboard() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { batches, loading } = useSelector((state) => state.produce)

  useEffect(() => {
    // Mock data for demo
    const mockBatches = [
      { id: '1', produceName: 'Organic Tomatoes', quantity: 100, date: '2024-01-15', status: 'verified' },
      { id: '2', produceName: 'Wheat', quantity: 500, date: '2024-01-14', status: 'verified' },
      { id: '3', produceName: 'Rice', quantity: 300, date: '2024-01-13', status: 'pending' }
    ]
    dispatch(setBatches(mockBatches))
  }, [dispatch])

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      {/* Header */}
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <h1 className="text-2xl font-semibold text-green-primary mb-4">{t('farmer.dashboard')}</h1>
        
        {/* Info Card */}
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-primary/70 mb-1">{t('farmer.weather')}</p>
              <p className="text-lg font-medium text-green-primary">28°C ☀️</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-primary/70 mb-1">{t('farmer.today')}</p>
              <p className="text-lg font-medium text-green-primary">{batches.length} Batches</p>
            </div>
          </div>
        </div>
      </div>

      {/* Register Produce CTA */}
      <div className="p-4">
        <button
          onClick={() => navigate('/produce-registration')}
          className="btn-primary w-full"
        >
          <div className="flex items-center justify-center gap-2">
            <span>➕</span>
            <span>{t('actions.register')}</span>
          </div>
        </button>
      </div>

      {/* Batches List */}
      <div className="px-4">
        <h2 className="text-xl font-semibold text-green-primary mb-4">{t('farmer.myBatches')}</h2>
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-20 bg-green-border/20 rounded" />
              </div>
            ))}
          </div>
        ) : batches.length === 0 ? (
          <div className="text-center py-12">
            <span className="text-6xl block mb-4">🌱</span>
            <p className="text-green-primary/70">{t('farmer.noBatches')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {batches.map((batch) => (
              <div
                key={batch.id}
                onClick={() => navigate(`/batch/${batch.id}`)}
                className="card cursor-pointer hover:bg-green-border/10"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-green-primary">{batch.produceName}</h3>
                  <span className="text-xs bg-green-border/20 text-green-primary px-2 py-1 rounded">
                    ✓ Verified
                  </span>
                </div>
                <p className="text-sm text-green-primary/70 mb-1">Batch ID: {batch.id}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-primary/70">{batch.date}</span>
                  <span className="text-sm font-medium text-green-primary">{batch.quantity} kg</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomTabBar />
      <FloatingActionButton />
    </div>
  )
}

export default FarmerDashboard
