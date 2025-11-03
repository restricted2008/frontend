import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { setLoading, setError, loginSuccess } from '../store/slices/authSlice'
import { setLanguage } from '../store/slices/languageSlice'
import apiService from '../services/apiService'
import NeonInput from '../components/inputs/NeonInput'
import { validateForm, validators } from '../utils/validation'
import { authenticateDemo, DEMO_ACCOUNTS } from '../config/demoAccounts'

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

function Login() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const { currentLanguage } = useSelector((state) => state.language)
  const [formData, setFormData] = useState({ phone: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showDemo, setShowDemo] = useState(false)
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const schema = {
      phone: [validators.required, validators.phone],
      password: [validators.required, validators.minLength(6)]
    }

    const validation = validateForm(formData, schema)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    dispatch(setLoading(true))
    
    // Check demo accounts first (for presentation without backend)
    // Note: Demo accounts still use email, but API uses phone
    const demoAuth = authenticateDemo(formData.phone || formData.email, formData.password)
    if (demoAuth.success) {
      setTimeout(() => {
        dispatch(loginSuccess({
          user: demoAuth.user,
          token: demoAuth.token,
          role: demoAuth.role
        }))
        dispatch(setLoading(false))
        navigate(`/${demoAuth.role === 'government' ? 'government-analytics' : `${demoAuth.role}-dashboard`}`)
      }, 300)
      return
    }
    
    // Try API if not a demo account
    try {
      const response = await apiService.login(formData)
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
      setErrors({ submit: error.message || 'Invalid phone number or password' })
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
          <div className="text-6xl mb-4">🌱</div>
          <h1 className="text-3xl font-semibold text-green-primary mb-2">{t('auth.login')}</h1>
          <p className="text-green-primary/70">Welcome back</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-green-primary mb-2">
              {t('auth.phone') || 'Phone Number'}
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="input-field"
              placeholder="+911234567890"
              required
            />
            {errors.phone && (
              <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-green-primary mb-2">
              {t('auth.password')}
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder={t('auth.password')}
              required
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <Link
              to="/forgot-password"
              className="text-green-primary hover:underline"
            >
              {t('auth.forgotPassword')}
            </Link>
          </div>

          {errors.submit && (
            <p className="text-sm text-red-600">{errors.submit}</p>
          )}

          <button
            type="submit"
            className="btn-primary w-full"
          >
            {t('auth.login')}
          </button>

          <p className="text-center text-sm text-green-primary/70">
            {t('auth.dontHaveAccount')}{' '}
            <Link to="/signup" className="text-green-primary font-medium hover:underline">
              {t('auth.signup')}
            </Link>
          </p>
        </form>
        
        {/* Demo Credentials */}
        <div className="card">
          <button
            type="button"
            onClick={() => setShowDemo(!showDemo)}
            className="w-full text-left flex items-center justify-between text-sm font-medium text-green-primary"
          >
            <span>Demo Credentials</span>
            <span>{showDemo ? '−' : '+'}</span>
          </button>
          {showDemo && (
            <div className="mt-4 space-y-3 text-sm">
              {Object.entries(DEMO_ACCOUNTS).map(([role, account]) => (
                <div key={role} className="pb-3 border-b border-green-border/30 last:border-0">
                  <p className="font-medium text-green-primary capitalize mb-1">{role}</p>
                  <p className="text-green-primary/70">Email: {account.email}</p>
                  <p className="text-green-primary/70">Password: {account.password}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
