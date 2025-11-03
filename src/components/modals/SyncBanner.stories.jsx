import React from 'react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import SyncBanner from './SyncBanner'
import offlineReducer from '../../store/slices/offlineSlice'

const mockStore = configureStore({
  reducer: {
    offline: offlineReducer
  },
  preloadedState: {
    offline: {
      isOnline: true,
      syncInProgress: true,
      syncProgress: 45,
      pendingActions: [
        { id: '1', type: 'CREATE_BATCH', data: {} },
        { id: '2', type: 'UPDATE_BATCH', data: {} }
      ]
    }
  }
})

export default {
  title: 'Components/Modals/SyncBanner',
  component: SyncBanner,
  decorators: [
    (Story) => (
      <Provider store={mockStore}>
        <div className="relative min-h-screen bg-cream p-4">
          <Story />
        </div>
      </Provider>
    )
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Banner displayed when syncing offline actions. Shows progress and pending action count.'
      }
    }
  }
}

export const Syncing = {
  render: () => <SyncBanner />,
  parameters: {
    docs: {
      description: {
        story: 'Active sync in progress with 45% completion and 2 pending actions'
      }
    }
  }
}

export const NearCompletion = {
  render: () => (
    <Provider store={configureStore({
      reducer: { offline: offlineReducer },
      preloadedState: {
        offline: {
          isOnline: true,
          syncInProgress: true,
          syncProgress: 90,
          pendingActions: [{ id: '1', type: 'CREATE_BATCH', data: {} }]
        }
      }
    })}>
      <div className="relative min-h-screen bg-cream p-4">
        <SyncBanner />
      </div>
    </Provider>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Sync near completion (90%) with 1 remaining action'
      }
    }
  }
}

export const MultiplePending = {
  render: () => (
    <Provider store={configureStore({
      reducer: { offline: offlineReducer },
      preloadedState: {
        offline: {
          isOnline: true,
          syncInProgress: true,
          syncProgress: 20,
          pendingActions: [
            { id: '1', type: 'CREATE_BATCH', data: {} },
            { id: '2', type: 'UPDATE_BATCH', data: {} },
            { id: '3', type: 'CREATE_REVIEW', data: {} },
            { id: '4', type: 'UPDATE_PROFILE', data: {} },
            { id: '5', type: 'CREATE_BATCH', data: {} }
          ]
        }
      }
    })}>
      <div className="relative min-h-screen bg-cream p-4">
        <SyncBanner />
      </div>
    </Provider>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Sync with many pending actions (5 actions, 20% complete)'
      }
    }
  }
}

