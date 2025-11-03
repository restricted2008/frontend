import React from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import FloatingActionButton from './FloatingActionButton'
import authReducer from '../../store/slices/authSlice'

const createMockStore = (role) => configureStore({
  reducer: {
    auth: authReducer
  },
  preloadedState: {
    auth: {
      user: { id: '1', name: 'Test User', email: 'test@example.com', role },
      role,
      isAuthenticated: true,
      token: 'mock-token'
    }
  }
})

export default {
  title: 'Components/Navigation/FloatingActionButton',
  component: FloatingActionButton,
  decorators: [
    (Story, context) => {
      const store = createMockStore(context.args.role || 'farmer')
      return (
        <Provider store={store}>
          <BrowserRouter>
            <div className="relative min-h-screen bg-cream p-4">
              <Story />
            </div>
          </BrowserRouter>
        </Provider>
      )
    }
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Floating action button that displays role-specific primary actions. Positioned fixed at bottom-right.'
      }
    }
  },
  argTypes: {
    role: {
      control: 'select',
      options: ['farmer', 'distributor', 'retailer', 'consumer', 'government'],
      description: 'User role determines which action is shown'
    }
  }
}

export const Farmer = {
  args: { role: 'farmer' },
  parameters: {
    docs: {
      description: {
        story: 'Farmer role shows "Register Produce" action (➕ icon)'
      }
    }
  }
}

export const Distributor = {
  args: { role: 'distributor' },
  parameters: {
    docs: {
      description: {
        story: 'Distributor role shows "Scan QR" action (📷 icon)'
      }
    }
  }
}

export const Retailer = {
  args: { role: 'retailer' },
  parameters: {
    docs: {
      description: {
        story: 'Retailer role shows "Scan QR" action (📷 icon)'
      }
    }
  }
}

export const Consumer = {
  args: { role: 'consumer' },
  parameters: {
    docs: {
      description: {
        story: 'Consumer role shows "Scan QR" action (📷 icon)'
      }
    }
  }
}

export const Government = {
  args: { role: 'government' },
  parameters: {
    docs: {
      description: {
        story: 'Government/Admin role has no FAB (returns null)'
      }
    }
  }
}

