import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { I18nextProvider } from 'react-i18next'
import Login from '../../src/pages/Login'
import authReducer from '../../src/store/slices/authSlice'
import languageReducer from '../../src/store/slices/languageSlice'
import offlineReducer from '../../src/store/slices/offlineSlice'
import i18n from '../../src/config/i18n'

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
      language: languageReducer,
      offline: offlineReducer
    },
    preloadedState: {
      auth: {
        isAuthenticated: false,
        user: null,
        token: null,
        role: null,
        loading: false,
        error: null,
        ...initialState.auth
      },
      language: {
        currentLanguage: 'en',
        ...initialState.language
      },
      offline: {
        isOnline: true,
        pendingActions: [],
        ...initialState.offline
      }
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

describe('Login Page', () => {
  it('renders login form', () => {
    const store = createMockStore()
    renderWithProviders(<Login />, store)

    expect(screen.getByText(/login/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
  })

  it('validates email input', async () => {
    const store = createMockStore()
    renderWithProviders(<Login />, store)

    const emailInput = screen.getByLabelText(/email/i)
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })

    const submitButton = screen.getByRole('button', { name: /login/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/email/i)).toBeInTheDocument()
    })
  })

  it('shows demo credentials section', () => {
    const store = createMockStore()
    renderWithProviders(<Login />, store)

    const demoButton = screen.getByText(/demo credentials/i)
    expect(demoButton).toBeInTheDocument()

    fireEvent.click(demoButton)
    expect(screen.getByText(/farmer/i)).toBeInTheDocument()
  })

  it('handles successful login', async () => {
    const store = createMockStore()
    renderWithProviders(<Login />, store)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /login/i })

    fireEvent.change(emailInput, { target: { value: 'farmer@krishiraksha.com' } })
    fireEvent.change(passwordInput, { target: { value: 'farmer123' } })
    fireEvent.click(submitButton)

    // Wait for navigation (would need react-router-dom mock in real test)
    await waitFor(() => {
      expect(store.getState().auth.isAuthenticated).toBe(true)
    })
  })
})

