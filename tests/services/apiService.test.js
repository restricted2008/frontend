import apiService from '../../src/services/apiService'
import { store } from '../../src/store/store'
import { setOnlineStatus } from '../../src/store/slices/offlineSlice'
import { loginSuccess } from '../../src/store/slices/authSlice'

// Mock fetch
global.fetch = jest.fn()

describe('apiService', () => {
  beforeEach(() => {
    fetch.mockClear()
    store.dispatch(setOnlineStatus(true))
    store.dispatch(loginSuccess({
      user: { id: 'test-user' },
      token: 'test-token',
      role: 'farmer'
    }))
  })

  describe('login', () => {
    it('sends correct request to login endpoint', async () => {
      const mockResponse = {
        user: { id: 'user-1', name: 'Test User', role: 'farmer' },
        token: 'auth-token-123'
      }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      })

      const result = await apiService.login({
        email: 'test@example.com',
        password: 'password123'
      })

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/login'),
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer test-token'
          }),
          body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
        })
      )

      expect(result).toEqual(mockResponse)
    })

    it('handles login error', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Invalid credentials' })
      })

      await expect(apiService.login({
        email: 'test@example.com',
        password: 'wrong'
      })).rejects.toThrow('Invalid credentials')
    })
  })

  describe('offline handling', () => {
    it('queues request when offline', async () => {
      store.dispatch(setOnlineStatus(false))

      await expect(apiService.login({
        email: 'test@example.com',
        password: 'password123'
      })).rejects.toThrow('Offline - queued for sync')

      expect(fetch).not.toHaveBeenCalled()
    })
  })

  describe('getBatches', () => {
    it('fetches batches successfully', async () => {
      const mockBatches = [
        { id: 'batch-1', produceName: 'Tomatoes' },
        { id: 'batch-2', produceName: 'Wheat' }
      ]

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockBatches
      })

      const result = await apiService.getBatches()

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/produce/batches'),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Authorization': 'Bearer test-token'
          })
        })
      )

      expect(result).toEqual(mockBatches)
    })
  })

  describe('error handling', () => {
    it('handles network errors', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(apiService.getBatches()).rejects.toThrow()
    })

    it('handles API errors with custom message', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: 'Not found', code: 'NOT_FOUND' })
      })

      await expect(apiService.getBatch('invalid-id')).rejects.toThrow('Not found')
    })
  })
})

