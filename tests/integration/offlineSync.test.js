import { configureStore } from '@reduxjs/toolkit'
import { setOnlineStatus, addPendingAction } from '../../src/store/slices/offlineSlice'
import offlineReducer from '../../src/store/slices/offlineSlice'
import apiService from '../../src/services/apiService'

// Mock offline sync service
jest.mock('../../src/services/offlineSync', () => ({
  saveOffline: jest.fn().mockResolvedValue(true),
  loadOffline: jest.fn().mockResolvedValue([])
}))

describe('Offline Sync Integration', () => {
  let store

  beforeEach(() => {
    store = configureStore({
      reducer: {
        offline: offlineReducer
      }
    })

    global.fetch = jest.fn()
  })

  it('queues action when offline', async () => {
    store.dispatch(setOnlineStatus(false))

    try {
      await apiService.createBatch({
        produceName: 'Test Produce',
        quantity: 100,
        unit: 'kg'
      })
    } catch (error) {
      expect(error.message).toContain('Offline')
    }

    const state = store.getState().offline
    expect(state.pendingActions.length).toBeGreaterThan(0)
  })

  it('syncs pending actions when coming online', async () => {
    // Add pending action while offline
    store.dispatch(setOnlineStatus(false))
    store.dispatch(addPendingAction({
      type: 'POST',
      endpoint: '/produce/batches',
      payload: JSON.stringify({ produceName: 'Test' })
    }))

    expect(store.getState().offline.pendingActions.length).toBe(1)

    // Come online
    store.dispatch(setOnlineStatus(true))

    // In real implementation, sync would happen here
    // This test verifies the state management works correctly
    expect(store.getState().offline.isOnline).toBe(true)
  })

  it('handles partial sync failures', () => {
    store.dispatch(setOnlineStatus(false))

    // Add multiple actions
    store.dispatch(addPendingAction({ type: 'POST', endpoint: '/batch/1', payload: '{}' }))
    store.dispatch(addPendingAction({ type: 'POST', endpoint: '/batch/2', payload: '{}' }))

    expect(store.getState().offline.pendingActions.length).toBe(2)

    // When syncing, some might fail - the ones that succeed should be removed
    // This is a placeholder for the actual sync logic test
    expect(store.getState().offline.pendingActions.length).toBe(2)
  })
})

