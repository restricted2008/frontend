import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function ErrorScreen() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="text-center max-w-sm">
        <div className="text-8xl mb-6">🌱</div>
        <h1 className="text-3xl font-semibold text-green-primary mb-2">{t('error.title')}</h1>
        <p className="text-green-primary/70 mb-8">{t('error.message')}</p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          {t('error.goHome')}
        </button>
      </div>
    </div>
  )
}

export default ErrorScreen
