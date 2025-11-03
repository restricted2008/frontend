import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isOnline: navigator.onLine,
  pendingActions: [],
  lastSyncTime: null,
  syncInProgress: false,
  syncProgress: 0
}

const offlineSlice = createSlice({
  name: 'offline',
  initialState,
  reducers: {
    setOnlineStatus: (state, action) => {
      state.isOnline = action.payload
    },
    addPendingAction: (state, action) => {
      state.pendingActions.push({
        ...action.payload,
        id: Date.now(),
        timestamp: new Date().toISOString()
      })
    },
    removePendingAction: (state, action) => {
      state.pendingActions = state.pendingActions.filter(
        action => action.id !== action.payload
      )
    },
    clearPendingActions: (state) => {
      state.pendingActions = []
    },
    setSyncStatus: (state, action) => {
      state.syncInProgress = action.payload.inProgress
      state.syncProgress = action.payload.progress || 0
      state.lastSyncTime = action.payload.lastSyncTime || state.lastSyncTime
    }
  }
})

export const { setOnlineStatus, addPendingAction, removePendingAction, clearPendingActions, setSyncStatus } = offlineSlice.actions
export default offlineSlice.reducer

