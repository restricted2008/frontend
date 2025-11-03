import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import apiService from '../services/apiService'
import NeonInput from '../components/inputs/NeonInput'
import { validators, validateField } from '../utils/validation'

function ForgotPassword() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const validation = validateField(email, [validators.required, validators.email])
    if (validation !== true) {
      setError(validation)
      return
    }

    setLoading(true)
    try {
      await apiService.forgotPassword(email)
      setSuccess(true)
      setTimeout(() => navigate('/login'), 3000)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="card">
          {success ? (
            <div className="text-center">
              <div className="text-6xl mb-4">✓</div>
              <h2 className="text-2xl font-semibold text-green-primary mb-2">{t('auth.passwordResetSent')}</h2>
              <p className="text-green-primary/70">{t('auth.checkEmail')}</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🔐</div>
                <h1 className="text-2xl font-semibold text-green-primary mb-2">{t('auth.forgotPassword')}</h1>
                <p className="text-green-primary/70">Enter your email to reset password</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <NeonInput
                  label={t('auth.email')}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={error}
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full"
                >
                  {loading ? t('common.loading') : t('auth.sendResetLink')}
                </button>

                <Link
                  to="/login"
                  className="block text-center text-green-primary hover:underline text-sm"
                >
                  {t('auth.backToLogin')}
                </Link>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
