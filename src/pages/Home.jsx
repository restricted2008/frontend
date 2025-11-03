import React, { useEffect, useState } from 'react'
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

function Home() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const { isAuthenticated, role } = useSelector((state) => state.auth)
  const { currentLanguage } = useSelector((state) => state.language)
  const [showLanguagePicker, setShowLanguagePicker] = useState(false)

  const handleLanguageChange = (langCode) => {
    dispatch(setLanguage(langCode))
    i18n.changeLanguage(langCode)
    setShowLanguagePicker(false)
    console.log('Language changed to:', langCode, '- Backend sync would happen here')
  }

  // If authenticated, redirect to their dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate(role === 'government' ? '/government-analytics' : role === 'consumer' ? '/consumer-home' : `/${role}-dashboard`)
    }
  }, [isAuthenticated, role, navigate])

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 relative">
      {/* Language Selector - Top Right */}
      <div className="absolute top-4 right-4 z-10">
        <div className="relative">
          <button
            onClick={() => setShowLanguagePicker(!showLanguagePicker)}
            className="flex items-center gap-2 px-3 py-2 border-2 border-green-border rounded-lg tap-target bg-cream"
            aria-label="Change language"
          >
            <span className="text-lg">{languages.find(l => l.code === currentLanguage)?.flag}</span>
            <span className="text-sm text-green-primary">{languages.find(l => l.code === currentLanguage)?.code.toUpperCase()}</span>
          </button>

          {showLanguagePicker && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowLanguagePicker(false)}
              />
              <div className="absolute top-full mt-2 right-0 card min-w-[180px] max-h-64 overflow-y-auto z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg tap-target text-left text-sm ${
                      currentLanguage === lang.code ? 'bg-green-border/20' : 'hover:bg-green-border/10'
                    }`}
                  >
                    <span className="text-xl">{lang.flag}</span>
                    <span className="flex-1 text-green-primary">{lang.name}</span>
                    {currentLanguage === lang.code && (
                      <span className="text-green-primary">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="w-full max-w-sm text-center">
        <div className="text-8xl mb-6">🌱</div>
        <h1 className="text-4xl font-semibold text-green-primary mb-2">
          KrishiRaksha
        </h1>
        <p className="text-lg text-green-primary/70 mb-12">
          Agricultural Traceability Platform
        </p>

        <div className="space-y-4">
          <button
            onClick={() => navigate('/login')}
            className="btn-primary w-full"
          >
            {t('auth.login')}
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="btn-secondary w-full"
          >
            {t('auth.signup')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
