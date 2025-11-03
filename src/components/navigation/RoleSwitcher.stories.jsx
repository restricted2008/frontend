import React from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import RoleSwitcher from './RoleSwitcher'
import authReducer from '../../store/slices/authSlice'

const createMockStore = (role, isAuthenticated = true) => configureStore({
  reducer: {
    auth: authReducer
  },
  preloadedState: {
    auth: {
      user: isAuthenticated ? { id: '1', name: 'Test User', email: 'test@example.com', role } : null,
      role,
      isAuthenticated,
      token: isAuthenticated ? 'mock-token' : null
    }
  }
})

export default {
  title: 'Components/Navigation/RoleSwitcher',
  component: RoleSwitcher,
  decorators: [
    (Story, context) => {
      const store = createMockStore(context.args.role || 'farmer', context.args.isAuthenticated !== false)
      return (
        <Provider store={store}>
          <BrowserRouter>
            <div className="relative min-h-screen bg-cream p-4">
              <div className="flex justify-end">
                <Story />
              </div>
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
        component: 'Dropdown component for switching between user roles. Only visible when authenticated.'
      }
    }
  },
  argTypes: {
    role: {
      control: 'select',
      options: ['farmer', 'distributor', 'retailer', 'consumer', 'government'],
      description: 'Current user role'
    },
    isAuthenticated: {
      control: 'boolean',
      description: 'Whether user is authenticated (component only shows when true)'
    }
  }
}

export const Default = {
  args: { role: 'farmer' },
  parameters: {
    docs: {
      description: {
        story: 'Default closed state - shows current role with dropdown indicator'
      }
    }
  }
}

export const Opened = {
  args: { role: 'farmer' },
  render: (args) => {
    const store = createMockStore(args.role, args.isAuthenticated !== false)
    return (
      <Provider store={store}>
        <BrowserRouter>
          <div className="relative min-h-screen bg-cream p-4">
            <div className="flex justify-end">
              <RoleSwitcher />
            </div>
          </div>
        </BrowserRouter>
      </Provider>
    )
  },
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button')
    if (button) {
      button.click()
      await new Promise(resolve => setTimeout(resolve, 100))
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Opened dropdown showing all available roles with current role highlighted'
      }
    }
  }
}

export const FarmerRole = {
  args: { role: 'farmer' },
  parameters: {
    docs: {
      description: {
        story: 'Current role: Farmer (👨‍🌾)'
      }
    }
  }
}

export const DistributorRole = {
  args: { role: 'distributor' },
  parameters: {
    docs: {
      description: {
        story: 'Current role: Distributor (🚚)'
      }
    }
  }
}

export const RetailerRole = {
  args: { role: 'retailer' },
  parameters: {
    docs: {
      description: {
        story: 'Current role: Retailer (🏪)'
      }
    }
  }
}

export const ConsumerRole = {
  args: { role: 'consumer' },
  parameters: {
    docs: {
      description: {
        story: 'Current role: Consumer (🛒)'
      }
    }
  }
}

export const GovernmentRole = {
  args: { role: 'government' },
  parameters: {
    docs: {
      description: {
        story: 'Current role: Government/Admin (🏛️)'
      }
    }
  }
}

export const NotAuthenticated = {
  args: { role: 'farmer', isAuthenticated: false },
  parameters: {
    docs: {
      description: {
        story: 'Component is hidden when user is not authenticated'
      }
    }
  }
}

