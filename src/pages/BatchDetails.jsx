import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setSelectedBatch } from '../store/slices/produceSlice'
import apiService from '../services/apiService'

function BatchDetails() {
  const navigate = useNavigate()
  const { id } = useParams()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { selectedBatch } = useSelector((state) => state.produce)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBatch()
  }, [id])

  const loadBatch = async () => {
    try {
      const data = await apiService.getBatch(id)
      dispatch(setSelectedBatch(data))
    } catch (error) {
      console.error('Failed to load batch:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-6xl">🌱</div>
      </div>
    )
  }

  const batch = selectedBatch || {
    id,
    produceName: 'Organic Tomatoes',
    quantity: 100,
    location: 'Farm A, Maharashtra',
    harvestDate: '2024-01-15',
    verified: true
  }

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl mb-4 tap-target text-green-primary"
          aria-label="Go back"
        >
          ←
        </button>
        <h1 className="text-2xl font-semibold text-green-primary">{t('batch.details')}</h1>
      </div>

      <div className="p-4 space-y-4">
        <div className="card">
          <h2 className="text-2xl font-semibold text-green-primary mb-4">{batch.produceName}</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-green-primary/70">{t('batch.quantity')}</span>
              <span className="font-semibold text-green-primary">{batch.quantity} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-primary/70">{t('batch.location')}</span>
              <span className="font-semibold text-green-primary">{batch.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-primary/70">{t('batch.harvestDate')}</span>
              <span className="font-semibold text-green-primary">{batch.harvestDate}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-green-primary/70">{t('batch.status')}</span>
              <span className="bg-green-border/20 text-green-primary px-3 py-1 rounded text-sm">
                ✓ {t('batch.verified')}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-green-primary mb-4">{t('batch.blockchain')}</h3>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">⛓️</span>
            <span className="text-sm font-mono text-green-primary/70 break-all">
              0x1234567890abcdef...
            </span>
          </div>
          <p className="text-xs text-green-primary/60 mt-2">{t('batch.blockchainDesc')}</p>
        </div>

        <button
          onClick={() => navigate(`/review/${id}`)}
          className="btn-primary w-full"
        >
          {t('batch.addReview')}
        </button>
      </div>
    </div>
  )
}

export default BatchDetails
