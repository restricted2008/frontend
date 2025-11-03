import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import apiService from '../services/apiService'

function ScanQR() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [scanning, setScanning] = useState(true)
  const [scannedData, setScannedData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Simulate QR scanning
    const timer = setTimeout(() => {
      handleScan('BATCH123')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleScan = async (qrCode) => {
    try {
      const data = await apiService.scanQR(qrCode)
      setScannedData(data)
      setScanning(false)
    } catch (error) {
      setError(error.message)
      setScanning(false)
    }
  }

  const handleRetry = () => {
    setScanning(true)
    setError(null)
    setScannedData(null)
  }

  return (
    <div className="min-h-screen bg-cream safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl mb-4 tap-target text-green-primary"
          aria-label="Go back"
        >
          ←
        </button>
        <h1 className="text-2xl font-semibold text-green-primary">{t('scan.title')}</h1>
      </div>

      <div className="flex items-center justify-center min-h-[60vh] p-4">
        {scanning ? (
          <div className="text-center">
            <div className="text-8xl mb-4">📷</div>
            <p className="text-lg font-semibold text-green-primary mb-2">{t('scan.scanning')}</p>
            <p className="text-sm text-green-primary/70">{t('scan.pointCamera')}</p>
            <div className="mt-8 w-64 h-64 mx-auto border-2 border-green-border rounded-lg relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-green-border animate-pulse" />
            </div>
          </div>
        ) : error ? (
          <div className="text-center">
            <span className="text-6xl block mb-4">❌</span>
            <p className="text-lg font-semibold text-green-primary mb-2">{t('scan.error')}</p>
            <p className="text-sm text-green-primary/70 mb-6">{error}</p>
            <button
              onClick={handleRetry}
              className="btn-primary"
            >
              {t('common.retry')}
            </button>
          </div>
        ) : (
          <div className="text-center w-full max-w-md">
            <span className="text-6xl block mb-4">✓</span>
            <h2 className="text-2xl font-semibold text-green-primary mb-2">{t('scan.success')}</h2>
            {scannedData && (
              <div className="card mb-6 text-left">
                <p className="text-sm text-green-primary/70 mb-1">{t('scan.batchId')}</p>
                <p className="text-lg font-semibold text-green-primary mb-4">{scannedData.batchId}</p>
                <p className="text-sm text-green-primary/70 mb-1">{t('scan.produce')}</p>
                <p className="text-lg font-semibold text-green-primary">{scannedData.produceName}</p>
              </div>
            )}
            <button
              onClick={() => navigate(`/batch/${scannedData?.batchId || '123'}`)}
              className="btn-primary w-full mb-4"
            >
              {t('scan.viewDetails')}
            </button>
            <button
              onClick={handleRetry}
              className="btn-secondary w-full"
            >
              {t('scan.scanAgain')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ScanQR
