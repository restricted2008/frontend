import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { logout } from '../store/slices/authSlice'
import { setLanguage } from '../store/slices/languageSlice'
import BottomTabBar from '../components/navigation/BottomTabBar'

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

function Profile() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const { user, role, isAuthenticated } = useSelector((state) => state.auth)
  const { currentLanguage } = useSelector((state) => state.language)
  const [showLanguagePicker, setShowLanguagePicker] = useState(false)

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const handleLanguageChange = (langCode) => {
    dispatch(setLanguage(langCode))
    i18n.changeLanguage(langCode)
    setShowLanguagePicker(false)
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-cream pb-24 safe-area-top safe-area-bottom">
      <div className="bg-cream border-b-2 border-green-border p-4 safe-area-top">
        <h1 className="text-2xl font-semibold text-green-primary">{t('profile.title')}</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* User Info Card */}
        <div className="card text-center">
          <div className="text-6xl mb-4">{user?.avatar || '👤'}</div>
          <h2 className="text-xl font-semibold text-green-primary mb-1">{user?.name || 'User'}</h2>
          <p className="text-green-primary/70 text-sm">{t(`roles.${role}`)}</p>
        </div>

        {/* Menu Options */}
        <div className="card space-y-1">

          <button
            onClick={() => navigate('/settings')}
            className="w-full flex items-center justify-between tap-target py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">⚙️</span>
              <span className="text-green-primary">{t('profile.settings')}</span>
            </div>
            <span className="text-green-primary">→</span>
          </button>

          <button
            onClick={() => navigate('/help')}
            className="w-full flex items-center justify-between tap-target py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">ℹ️</span>
              <span className="text-green-primary">{t('profile.help')}</span>
            </div>
            <span className="text-green-primary">→</span>
          </button>

          <div className="border-t border-green-border/30 my-2"></div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between tap-target py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🚪</span>
              <span className="text-red-600">{t('profile.logout')}</span>
            </div>
            <span className="text-red-600">→</span>
          </button>
        </div>
      </div>

      <BottomTabBar />
    </div>
  )
}

export default Profile
