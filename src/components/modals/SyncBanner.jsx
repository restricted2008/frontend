import React from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

function SyncBanner() {
  const { isOnline, syncInProgress, syncProgress, pendingActions } = useSelector((state) => state.offline)
  const { t } = useTranslation()

  if (!isOnline || !syncInProgress || pendingActions.length === 0) return null

  return (
    <div className="fixed bottom-24 left-4 right-4 card z-40 max-w-mobile mx-auto">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">🔄</span>
          <p className="text-sm font-medium text-green-primary">{t('sync.syncing')}</p>
        </div>
        <span className="text-xs text-green-primary/60">{pendingActions.length} {t('sync.pending')}</span>
      </div>
      <div className="w-full bg-green-border/30 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full bg-green-border transition-all duration-300"
          style={{ width: `${syncProgress}%` }}
        />
      </div>
    </div>
  )
}

export default SyncBanner
