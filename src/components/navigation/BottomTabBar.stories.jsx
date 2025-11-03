import React from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { I18nextProvider } from 'react-i18next'
import BottomTabBar from './BottomTabBar'
import authReducer from '../../store/slices/authSlice'
import languageReducer from '../../store/slices/languageSlice'
import i18n from '../../config/i18n'

const createStore = (role) => configureStore({
  reducer: {
    auth: authReducer,
    language: languageReducer
  },
  preloadedState: {
    auth: {
      user: { name: 'Test User', avatar: '👤' },
      role,
      isAuthenticated: true,
      token: 'test-token'
    },
    language: {
      currentLanguage: 'en'
    }
  }
})

export default {
  title: 'Navigation/BottomTabBar',
  component: BottomTabBar,
  decorators: [
    (Story, context) => {
      const role = context.args.role || 'farmer'
      const store = createStore(role)
      return (
        <Provider store={store}>
          <I18nextProvider i18n={i18n}>
            <BrowserRouter>
              <div className="min-h-screen bg-cream pb-24">
                <Story />
              </div>
            </BrowserRouter>
          </I18nextProvider>
        </Provider>
      )
    }
  ]
}

export const Farmer = {
  args: { role: 'farmer' }
}

export const Consumer = {
  args: { role: 'consumer' }
}

export const Government = {
  args: { role: 'government' }
}

export const Distributor = {
  args: { role: 'distributor' }
}

export const Retailer = {
  args: { role: 'retailer' }
}

