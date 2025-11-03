import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  profile: null,
  preferences: {
    theme: 'dark',
    notifications: true,
    language: 'en'
  },
  stats: {
    totalBatches: 0,
    totalScans: 0,
    totalReviews: 0
  }
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload
    },
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload }
    },
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload }
    }
  }
})

export const { setProfile, updatePreferences, updateStats } = userSlice.actions
export default userSlice.reducer

