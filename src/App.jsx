import React, { useEffect, Suspense, lazy } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import { setOnlineStatus } from './store/slices/offlineSlice'
import OfflineBanner from './components/modals/OfflineBanner'
import SyncBanner from './components/modals/SyncBanner'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingScreen from './components/LoadingScreen'

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'))
const SplashScreen = lazy(() => import('./pages/SplashScreen'))
const Onboarding = lazy(() => import('./pages/Onboarding'))
const Login = lazy(() => import('./pages/Login'))
const Signup = lazy(() => import('./pages/Signup'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const FarmerDashboard = lazy(() => import('./pages/FarmerDashboard'))
const DistributorDashboard = lazy(() => import('./pages/DistributorDashboard'))
const RetailerDashboard = lazy(() => import('./pages/RetailerDashboard'))
const ConsumerHome = lazy(() => import('./pages/ConsumerHome'))
const GovernmentAnalytics = lazy(() => import('./pages/GovernmentAnalytics'))
const ProduceRegistration = lazy(() => import('./pages/ProduceRegistration'))
const BatchDetails = lazy(() => import('./pages/BatchDetails'))
const ScanQR = lazy(() => import('./pages/ScanQR'))
const ReviewPage = lazy(() => import('./pages/ReviewPage'))
const Profile = lazy(() => import('./pages/Profile'))
const Settings = lazy(() => import('./pages/Settings'))
const ErrorScreen = lazy(() => import('./pages/ErrorScreen'))

// Route transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    x: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    x: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    x: -20,
    scale: 0.98
  }
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.3
}

function App() {
  const dispatch = useDispatch()
  const location = useLocation()
  const { isAuthenticated, role } = useSelector((state) => state.auth)
  const { isOnline } = useSelector((state) => state.offline)

  useEffect(() => {
    const handleOnline = () => dispatch(setOnlineStatus(true))
    const handleOffline = () => dispatch(setOnlineStatus(false))

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [dispatch])

  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }
    return children
  }

  // Role-based Route Component
  const RoleRoute = ({ allowedRoles, children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }
    if (!allowedRoles.includes(role)) {
      return <Navigate to={`/${role}-dashboard`} replace />
    }
    return children
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-cream text-green-primary max-w-mobile mx-auto">
        <AnimatePresence mode="wait">
          <Suspense fallback={<LoadingScreen />}>
            <Routes location={location} key={location.pathname}>
              {/* Public Routes */}
              <Route path="/home" element={<Home />} />
              <Route path="/splash" element={<SplashScreen />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/login" element={isAuthenticated ? <Navigate to={role === 'government' ? '/government-analytics' : role === 'consumer' ? '/consumer-home' : `/${role}-dashboard`} replace /> : <Login />} />
              <Route path="/signup" element={isAuthenticated ? <Navigate to={role === 'government' ? '/government-analytics' : role === 'consumer' ? '/consumer-home' : `/${role}-dashboard`} replace /> : <Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Protected Dashboard Routes */}
              <Route
                path="/farmer-dashboard"
                element={
                  <ProtectedRoute>
                    <RoleRoute allowedRoles={['farmer']}>
                      <FarmerDashboard />
                    </RoleRoute>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/distributor-dashboard"
                element={
                  <ProtectedRoute>
                    <RoleRoute allowedRoles={['distributor']}>
                      <DistributorDashboard />
                    </RoleRoute>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/retailer-dashboard"
                element={
                  <ProtectedRoute>
                    <RoleRoute allowedRoles={['retailer']}>
                      <RetailerDashboard />
                    </RoleRoute>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/consumer-home"
                element={
                  <ProtectedRoute>
                    <RoleRoute allowedRoles={['consumer']}>
                      <ConsumerHome />
                    </RoleRoute>
                  </ProtectedRoute>
                }
              />
              {/* Alias for consumer route */}
              <Route
                path="/consumer-dashboard"
                element={
                  <ProtectedRoute>
                    <RoleRoute allowedRoles={['consumer']}>
                      <ConsumerHome />
                    </RoleRoute>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/government-analytics"
                element={
                  <ProtectedRoute>
                    <RoleRoute allowedRoles={['government', 'admin']}>
                      <GovernmentAnalytics />
                    </RoleRoute>
                  </ProtectedRoute>
                }
              />

              {/* Feature Pages */}
              <Route
                path="/produce-registration"
                element={
                  <ProtectedRoute>
                    <ProduceRegistration />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/batch/:id"
                element={
                  <ProtectedRoute>
                    <BatchDetails />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/scan-qr"
                element={
                  <ProtectedRoute>
                    <ScanQR />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/review/:batchId"
                element={
                  <ProtectedRoute>
                    <ReviewPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />

              {/* Error Routes */}
              <Route path="/error" element={<ErrorScreen />} />

              {/* Default Route */}
              <Route path="/" element={<Home />} />
              <Route path="*" element={<Navigate to="/error" replace />} />
            </Routes>
          </Suspense>
        </AnimatePresence>

        {/* Global UI Components */}
        {!isOnline && <OfflineBanner />}
        <SyncBanner />
      </div>
    </ErrorBoundary>
  )
}

export default App

