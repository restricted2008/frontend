import React from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { I18nextProvider } from 'react-i18next'
import OfflineBanner from './OfflineBanner'
import offlineReducer from '../../store/slices/offlineSlice'
import i18n from '../../config/i18n'

const createStore = (isOnline) => configureStore({
  reducer: {
    offline: offlineReducer
  },
  preloadedState: {
    offline: {
      isOnline,
      pendingActions: []
    }
  }
})

export default {
  title: 'Modals/OfflineBanner',
  component: OfflineBanner
}

export const Offline = {
  decorators: [
    (Story) => {
      const store = createStore(false)
      return (
        <Provider store={store}>
          <I18nextProvider i18n={i18n}>
            <BrowserRouter>
              <Story />
            </BrowserRouter>
          </I18nextProvider>
        </Provider>
      )
    }
  ]
}

