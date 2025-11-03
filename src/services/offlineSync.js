import { openDB } from 'idb'
import { store } from '../store/store'
import { setSyncStatus, removePendingAction } from '../store/slices/offlineSlice'

const DB_NAME = 'KrishiRakshaDB'
const DB_VERSION = 1

const STORES = {
  PENDING_ACTIONS: 'pendingActions',
  BATCHES: 'batches',
  PROFILE: 'profile'
}

// Initialize IndexedDB
export async function initDB() {
  const db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      Object.values(STORES).forEach(storeName => {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: 'id', autoIncrement: true })
        }
      })
    }
  })
  return db
}

// Save data offline
export async function saveOffline(key, data) {
  try {
    const db = await initDB()
    await db.put(STORES[key], { ...data, id: data.id || Date.now(), timestamp: new Date().toISOString() })
    return true
  } catch (error) {
    console.error('Failed to save offline:', error)
    return false
  }
}

// Get offline data
export async function getOffline(key, id) {
  try {
    const db = await initDB()
    return await db.get(STORES[key], id)
  } catch (error) {
    console.error('Failed to get offline data:', error)
    return null
  }
}

// Get all offline data
export async function getAllOffline(key) {
  try {
    const db = await initDB()
    return await db.getAll(STORES[key])
  } catch (error) {
    console.error('Failed to get all offline data:', error)
    return []
  }
}

// Sync pending actions
export async function syncPendingActions() {
  const state = store.getState()
  const { pendingActions, isOnline } = state.offline

  if (!isOnline || pendingActions.length === 0) return

  store.dispatch(setSyncStatus({ inProgress: true, progress: 0 }))

  try {
    let synced = 0
    const total = pendingActions.length

    for (const action of pendingActions) {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // In real app, call actual API
        // await apiService[action.type](action.payload)
        
        synced++
        const progress = (synced / total) * 100
        store.dispatch(setSyncStatus({ inProgress: true, progress }))
        store.dispatch(removePendingAction(action.id))
      } catch (error) {
        console.error('Failed to sync action:', error)
      }
    }

    store.dispatch(setSyncStatus({ 
      inProgress: false, 
      progress: 100,
      lastSyncTime: new Date().toISOString()
    }))
  } catch (error) {
    console.error('Sync failed:', error)
    store.dispatch(setSyncStatus({ inProgress: false, progress: 0 }))
  }
}

// Auto-sync when online
export function setupAutoSync() {
  window.addEventListener('online', () => {
    syncPendingActions()
  })
}

