import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setLanguage } from '../store/slices/languageSlice'

const roles = [
  { id: 'farmer', icon: '👨‍🌾', label: 'farmer' },
  { id: 'distributor', icon: '🚚', label: 'distributor' },
  { id: 'retailer', icon: '🏪', label: 'retailer' },
  { id: 'consumer', icon: '🛒', label: 'consumer' },
  { id: 'government', icon: '🏛️', label: 'government' }
]

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
]

function Onboarding() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { currentLanguage } = useSelector((state) => state.language)
  const { i18n, t } = useTranslation()
  const [selectedRole, setSelectedRole] = useState(null)
  const [showLanguagePicker, setShowLanguagePicker] = useState(false)

  const handleLanguageChange = (langCode) => {
    dispatch(setLanguage(langCode))
    i18n.changeLanguage(langCode)
    setShowLanguagePicker(false)
  }

  const handleContinue = () => {
    if (selectedRole) {
      navigate('/signup', { state: { role: selectedRole } })
    }
  }

  return (
    <div className="min-h-screen bg-cream safe-area-top safe-area-bottom px-4 py-8">
      <div className="max-w-sm mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🌱</div>
          <h1 className="text-2xl font-semibold text-green-primary mb-2">
            {t('onboarding.welcome')}
          </h1>
          <p className="text-green-primary/70">
            {t('onboarding.selectRole')}
          </p>
        </div>

        {/* Language Picker */}
        <div className="mb-6 flex justify-center">
          <button
            onClick={() => setShowLanguagePicker(!showLanguagePicker)}
            className="card tap-target"
          >
            <div className="flex items-center gap-2 text-sm">
              <span>{languages.find(l => l.code === currentLanguage)?.flag}</span>
              <span className="text-green-primary">{languages.find(l => l.code === currentLanguage)?.name}</span>
              <span className="text-green-primary">▼</span>
            </div>
          </button>
        </div>

        {showLanguagePicker && (
          <div className="card mb-6 max-h-64 overflow-y-auto">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg tap-target mb-2 ${
                  currentLanguage === lang.code ? 'bg-green-border/20' : 'hover:bg-green-border/10'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="flex-1 text-left text-sm text-green-primary">{lang.name}</span>
                {currentLanguage === lang.code && <span className="text-green-primary">✓</span>}
              </button>
            ))}
          </div>
        )}

        {/* Role Cards */}
        <div className="space-y-3 mb-8">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`w-full card text-left ${
                selectedRole === role.id
                  ? 'border-green-primary bg-green-border/10'
                  : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{role.icon}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-green-primary mb-1">{t(`roles.${role.id}`)}</h3>
                  <p className="text-sm text-green-primary/70">{t(`onboarding.${role.id}Desc`)}</p>
                </div>
                {selectedRole === role.id && (
                  <span className="text-2xl text-green-primary">✓</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!selectedRole}
          className={`btn-primary w-full ${!selectedRole ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {t('common.continue')}
        </button>
      </div>
    </div>
  )
}

export default Onboarding
