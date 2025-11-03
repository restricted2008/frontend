import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import produceReducer from './slices/produceSlice'
import languageReducer from './slices/languageSlice'
import offlineReducer from './slices/offlineSlice'
import userReducer from './slices/userSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    produce: produceReducer,
    language: languageReducer,
    offline: offlineReducer,
    user: userReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST']
      }
    })
})

