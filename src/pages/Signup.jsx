import React, { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setLoading, setError, loginSuccess } from '../store/slices/authSlice'
import { setLanguage } from '../store/slices/languageSlice'
import apiService from '../services/apiService'
import NeonInput from '../components/inputs/NeonInput'
import { validateForm, validators } from '../utils/validation'
import { DEMO_ACCOUNTS } from '../config/demoAccounts'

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

const avatars = {
  farmer: ['👨‍🌾', '👩‍🌾', '🧑‍🌾'],
  distributor: ['🚚', '👨‍💼', '👩‍💼'],
  retailer: ['🏪', '👨‍💼', '👩‍💼'],
  consumer: ['🛒', '👤', '👥'],
  government: ['🏛️', '👔', '👨‍⚖️']
}

function Signup() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const { currentLanguage } = useSelector((state) => state.language)
  const preSelectedRole = location.state?.role || 'farmer'
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: preSelectedRole,
    avatar: '👨‍🌾'
  })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(1)
  const [showLanguagePicker, setShowLanguagePicker] = useState(false)

  const handleLanguageChange = (langCode) => {
    dispatch(setLanguage(langCode))
    i18n.changeLanguage(langCode)
    setShowLanguagePicker(false)
    console.log('Language changed to:', langCode, '- Backend sync would happen here')
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: null })
    }
  }

  const handleNext = () => {
    if (step === 1) {
      const schema = {
        name: [validators.required],
        email: [validators.required, validators.email],
        phone: [validators.required, validators.phone]
      }
      const validation = validateForm(formData, schema)
      if (!validation.isValid) {
        setErrors(validation.errors)
        return
      }
      setStep(2)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: t('auth.passwordsDoNotMatch') })
      return
    }

    const schema = {
      password: [validators.required, validators.minLength(6)],
      confirmPassword: [validators.required]
    }
    const validation = validateForm(formData, schema)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    dispatch(setLoading(true))
    try {
      const { confirmPassword, avatar, ...signupData } = formData
      // Backend expects phone (required) and optionally email
      const registrationData = {
        name: signupData.name,
        phone: signupData.phone,
        email: signupData.email || undefined, // Optional
        password: signupData.password,
        role: signupData.role,
        language: currentLanguage
      }
      const response = await apiService.register(registrationData)
      // Backend returns user with roles array, frontend expects single role
      const userRole = Array.isArray(response.user?.roles) ? response.user.roles[0] : response.user?.role || response.user?.roles
      dispatch(loginSuccess({
        user: response.user,
        token: response.token,
        role: userRole
      }))
      navigate(`/${userRole === 'government' ? 'government-analytics' : `${userRole}-dashboard`}`)
    } catch (error) {
      dispatch(setError(error.message))
      setErrors({ submit: error.message })
    } finally {
      dispatch(setLoading(false))
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-8 safe-area-top safe-area-bottom relative">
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

      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{formData.avatar}</div>
          <h1 className="text-2xl font-semibold text-green-primary mb-2">{t('auth.signup')}</h1>
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2].map((s) => (
              <div
                key={s}
                className={`h-1 w-12 rounded-full ${
                  step >= s ? 'bg-green-primary' : 'bg-green-border/30'
                }`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
          {step === 1 ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-green-primary">
                  {t('auth.selectAvatar')}
                </label>
                <div className="flex gap-3 justify-center">
                  {avatars[formData.role]?.map((avatar) => (
                    <button
                      key={avatar}
                      type="button"
                      onClick={() => setFormData({ ...formData, avatar })}
                      className={`text-5xl p-3 rounded-lg tap-target ${
                        formData.avatar === avatar
                          ? 'border-2 border-green-primary bg-green-border/20'
                          : 'border-2 border-green-border'
                      }`}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>

              <NeonInput
                label={t('auth.name')}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
              />

              <NeonInput
                label={t('auth.email')}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required
              />

              <NeonInput
                label={t('auth.phone')}
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                required
              />
            </div>
          ) : (
            <div className="space-y-4">
              <NeonInput
                label={t('auth.password')}
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                required
              />

              <NeonInput
                label={t('auth.confirmPassword')}
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                required
              />
            </div>
          )}

          {errors.submit && (
            <p className="text-sm text-red-600 mb-4">{errors.submit}</p>
          )}

          <div className="flex gap-3 mt-6">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary flex-1"
              >
                {t('common.back')}
              </button>
            )}
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              {step === 1 ? t('common.next') : t('auth.signup')}
            </button>
          </div>

          <p className="text-center text-sm text-green-primary/70 mt-4">
            {t('auth.alreadyHaveAccount')}{' '}
            <Link to="/login" className="text-green-primary font-medium hover:underline">
              {t('auth.login')}
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup
