import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setLanguage } from '../store/slices/languageSlice'

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'or', name: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'as', name: 'অসমীয়া', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'ur', name: 'اردو', flag: '🇮🇳' }
]

function Settings() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const { currentLanguage } = useSelector((state) => state.language)
  const [notifications, setNotifications] = useState(true)
  const [offlineMode, setOfflineMode] = useState(true)
  const [autoSync, setAutoSync] = useState(true)
  const [showLanguagePicker, setShowLanguagePicker] = useState(false)

  const handleLanguageChange = (langCode) => {
    dispatch(setLanguage(langCode))
    i18n.changeLanguage(langCode)
    setShowLanguagePicker(false)
    // In a real app, this would sync with backend
    console.log('Language changed to:', langCode, '- Backend sync would happen here')
  }

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom overflow-y-auto">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl mb-4 tap-target text-green-primary"
          aria-label="Go back"
        >
          ←
        </button>
        <h1 className="text-2xl font-semibold text-green-primary">{t('settings.title')}</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Language Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-green-primary mb-4">{t('settings.language')}</h2>
          <button
            onClick={() => setShowLanguagePicker(!showLanguagePicker)}
            className="w-full flex items-center justify-between tap-target py-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{languages.find(l => l.code === currentLanguage)?.flag}</span>
              <span className="text-green-primary">{languages.find(l => l.code === currentLanguage)?.name}</span>
            </div>
            <span className="text-green-primary">{showLanguagePicker ? '−' : '+'}</span>
          </button>

          {showLanguagePicker && (
            <div className="mt-4 space-y-2 max-h-64 overflow-y-auto">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg tap-target text-left ${
                    currentLanguage === lang.code ? 'bg-green-border/20' : 'hover:bg-green-border/10'
                  }`}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span className="flex-1 text-sm text-green-primary">{lang.name}</span>
                  {currentLanguage === lang.code && (
                    <span className="text-green-primary">✓</span>
                  )}
                </button>
              ))}
            </div>
          )}
          <p className="text-xs text-green-primary/60 mt-2">
            {t('settings.languageNote')}
          </p>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-green-primary mb-4">{t('settings.notifications')}</h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between tap-target">
              <span className="text-green-primary">{t('settings.enableNotifications')}</span>
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-5 h-5 text-green-primary border-green-border rounded focus:ring-green-primary"
              />
            </label>
          </div>
        </div>

        {/* Offline Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-green-primary mb-4">{t('settings.offline')}</h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between tap-target">
              <span className="text-green-primary">{t('settings.offlineMode')}</span>
              <input
                type="checkbox"
                checked={offlineMode}
                onChange={(e) => setOfflineMode(e.target.checked)}
                className="w-5 h-5 text-green-primary border-green-border rounded focus:ring-green-primary"
              />
            </label>
            <label className="flex items-center justify-between tap-target">
              <span className="text-green-primary">{t('settings.autoSync')}</span>
              <input
                type="checkbox"
                checked={autoSync}
                onChange={(e) => setAutoSync(e.target.checked)}
                className="w-5 h-5 text-green-primary border-green-border rounded focus:ring-green-primary"
              />
            </label>
          </div>
        </div>

        {/* Account Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-green-primary mb-4">{t('settings.account')}</h2>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/profile')}
              className="w-full flex items-center justify-between tap-target py-3 text-left"
            >
              <span className="text-green-primary">{t('settings.viewProfile')}</span>
              <span className="text-green-primary">→</span>
            </button>
            <button
              onClick={() => navigate('/help')}
              className="w-full flex items-center justify-between tap-target py-3 text-left"
            >
              <span className="text-green-primary">{t('settings.privacyPolicy')}</span>
              <span className="text-green-primary">→</span>
            </button>
            <button
              onClick={() => navigate('/help')}
              className="w-full flex items-center justify-between tap-target py-3 text-left"
            >
              <span className="text-green-primary">{t('settings.termsOfService')}</span>
              <span className="text-green-primary">→</span>
            </button>
          </div>
        </div>

        {/* App Version */}
        <div className="card">
          <p className="text-sm text-green-primary/60 text-center">
            {t('settings.version')}: 1.0.0
          </p>
        </div>
      </div>
    </div>
  )
}

export default Settings

