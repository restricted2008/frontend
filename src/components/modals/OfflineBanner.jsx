import React from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

function OfflineBanner() {
  const { isOnline } = useSelector((state) => state.offline)
  const { t } = useTranslation()

  if (isOnline) return null

  return (
    <div className="fixed top-0 left-0 right-0 bg-red-100 border-b-2 border-red-600 z-50 safe-area-top max-w-mobile mx-auto">
      <div className="flex items-center justify-center gap-2 px-4 py-2">
        <span className="text-sm">📡</span>
        <p className="text-sm font-medium text-red-800">{t('offline.message')}</p>
      </div>
    </div>
  )
}

export default OfflineBanner
