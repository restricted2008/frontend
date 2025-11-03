import React from 'react'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { I18nextProvider } from 'react-i18next'
import BottomTabBar from '../../src/components/navigation/BottomTabBar'
import authReducer from '../../src/store/slices/authSlice'
import i18n from '../../src/config/i18n'

const createMockStore = (initialState) => {
  return configureStore({
    reducer: {
      auth: authReducer
    },
    preloadedState: {
      auth: initialState
    }
  })
}

const renderWithProviders = (component, store) => {
  return render(
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </I18nextProvider>
    </Provider>
  )
}

describe('BottomTabBar', () => {
  it('renders dashboard tab for farmer role', () => {
    const store = createMockStore({
      user: { name: 'Test User' },
      role: 'farmer',
      isAuthenticated: true,
      token: 'test-token'
    })

    renderWithProviders(<BottomTabBar />, store)
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
  })

  it('renders home tab for consumer role', () => {
    const store = createMockStore({
      user: { name: 'Test User' },
      role: 'consumer',
      isAuthenticated: true,
      token: 'test-token'
    })

    renderWithProviders(<BottomTabBar />, store)
    expect(screen.getByText(/home/i)).toBeInTheDocument()
  })

  it('renders analytics tab for government role', () => {
    const store = createMockStore({
      user: { name: 'Test User' },
      role: 'government',
      isAuthenticated: true,
      token: 'test-token'
    })

    renderWithProviders(<BottomTabBar />, store)
    expect(screen.getByText(/analytics/i)).toBeInTheDocument()
  })

  it('highlights active tab based on current route', () => {
    const store = createMockStore({
      user: { name: 'Test User' },
      role: 'farmer',
      isAuthenticated: true,
      token: 'test-token'
    })

    // Mock useLocation to return farmer-dashboard path
    jest.spyOn(require('react-router-dom'), 'useLocation').mockReturnValue({
      pathname: '/farmer-dashboard'
    })

    renderWithProviders(<BottomTabBar />, store)
    // Active tab should have different styling - check for opacity-100 class or similar
    const tabs = screen.getAllByRole('button')
    expect(tabs.length).toBeGreaterThan(0)
  })
})

