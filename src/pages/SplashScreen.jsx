import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function SplashScreen() {
  const navigate = useNavigate()
  const { isAuthenticated, role } = useSelector((state) => state.auth)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigate(`/${role === 'government' ? 'government-analytics' : `${role}-dashboard`}`)
      } else {
        navigate('/onboarding')
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [navigate, isAuthenticated, role])

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🌱</div>
        <h1 className="text-3xl font-semibold text-green-primary mb-2">
          KrishiRaksha
        </h1>
        <p className="text-lg text-green-primary/80">
          Agricultural Traceability Platform
        </p>
      </div>
    </div>
  )
}

export default SplashScreen
