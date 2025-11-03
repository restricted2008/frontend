/**
 * API Service with offline support
 * 
 * This service handles all API communication between the frontend and backend.
 * It includes automatic offline queueing, error handling, and token management.
 * 
 * @module services/apiService
 */

import { store } from '../store/store'
import { addPendingAction } from '../store/slices/offlineSlice'
import { saveOffline } from './offlineSync'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1'

/**
 * Base request function with offline support and error handling
 * 
 * @param {string} endpoint - API endpoint (e.g., '/auth/login')
 * @param {Object} options - Fetch options (method, body, headers, etc.)
 * @returns {Promise<Object>} - API response data
 * @throws {Error} - Error with message if request fails
 * 
 * @example
 * // GET request
 * const data = await request('/produce/batches')
 * 
 * @example
 * // POST request
 * const result = await request('/auth/login', {
 *   method: 'POST',
 *   body: JSON.stringify({ email: 'user@example.com', password: 'password123' })
 * })
 */
async function request(endpoint, options = {}) {
  const { isOnline } = store.getState().offline
  const url = `${API_BASE_URL}${endpoint}`
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  }

  // Add authentication token if available (backend uses accessToken, but we store as token)
  const { token } = store.getState().auth
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  // Offline handling: Queue action for later sync
  if (!isOnline) {
    const action = {
      type: options.method || 'GET',
      endpoint,
      payload: options.body
    }
    store.dispatch(addPendingAction(action))
    await saveOffline('pendingActions', action)
    throw new Error('Offline - queued for sync')
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()
    
    if (!response.ok) {
      // Backend error format:
      // { success: false, code: "ERROR_CODE", message: "Error message", details: {...} }
      const errorMessage = data.message || data.code || 'Request failed'
      const error = new Error(errorMessage)
      error.code = data.code
      error.details = data.details
      throw error
    }
    
    // Backend success format:
    // { success: true, code: "SUCCESS", message: "...", data: {...} }
    // Return the data field if it exists, otherwise return the whole response
    if (data.success !== undefined && data.data !== undefined) {
      return data.data
    }
    
    // Fallback for non-standard responses
    return data
  } catch (error) {
    if (error.message.includes('Offline')) {
      throw error
    }
    console.error('API Error:', error)
    throw error
  }
}

/**
 * API Service Object
 * 
 * All methods return Promises and automatically handle:
 * - Authentication token injection
 * - Offline queueing
 * - Error formatting
 * - Network failures
 */
export const apiService = {
  /**
   * Authentication: Login
   * 
   * @param {Object} credentials - Login credentials
   * @param {string} credentials.phone - User phone number (format: +91XXXXXXXXXX)
   * @param {string} credentials.password - User password (min 6 chars)
   * @returns {Promise<{user: User, accessToken: string, refreshToken: string}>}
   * Note: accessToken is mapped to token in the auth slice
   * 
   * @example
   * const response = await apiService.login({
   *   phone: '+911234567890',
   *   password: 'password123'
   * })
   * // Returns: { user: { id, name, phone, roles, ... }, accessToken: "eyJhbG...", refreshToken: "..." }
   * 
   * @throws {Error} "Invalid credentials" - 401 error
   * @throws {Error} "Offline - queued for sync" - When offline
   * 
   * Response format from backend:
   * {
   *   user: {
   *     _id: "550e8400-e29b-41d4-a716-446655440000",
   *     name: "Farmer John",
   *     phone: "+911234567890",
   *     roles: ["farmer"],
   *     createdAt: "2024-01-01T10:00:00Z"
   *   },
   *   accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
   *   refreshToken: "..."
   * }
   */
  login: async (credentials) => {
    const response = await request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) })
    // Map accessToken to token for compatibility with auth slice
    return {
      ...response,
      token: response.accessToken
    }
  },

  /**
   * Authentication: Register (Signup)
   * 
   * @param {Object} userData - User registration data
   * @param {string} userData.name - User full name
   * @param {string} userData.phone - User phone number (format: +91XXXXXXXXXX) - REQUIRED
   * @param {string} [userData.email] - User email (optional)
   * @param {string} userData.password - User password (min 6 chars)
   * @param {string} userData.role - User role (farmer|distributor|retailer|consumer|government)
   * @param {string} [userData.language] - Preferred language (default: 'en')
   * @returns {Promise<{user: User, accessToken: string, refreshToken: string}>}
   * Note: accessToken is mapped to token in the auth slice
   * 
   * @example
   * const response = await apiService.register({
   *   name: 'Farmer John',
   *   phone: '+911234567890',
   *   password: 'password123',
   *   role: 'farmer'
   * })
   * 
   * @throws {Error} "Phone number already registered" - 409 error
   * @throws {Error} "Validation failed" - 400 error with details
   * 
   * Response format: Same as login
   */
  register: async (userData) => {
    const response = await request('/auth/register', { method: 'POST', body: JSON.stringify(userData) })
    // Map accessToken to token for compatibility with auth slice
    return {
      ...response,
      token: response.accessToken
    }
  },
  
  /**
   * Alias for register (for backward compatibility)
   */
  signup: async (userData) => apiService.register(userData),

  /**
   * Authentication: Forgot Password
   * Note: Currently not implemented in backend, keeping for future use
   * 
   * @param {string} phone - User phone number
   * @returns {Promise<{message: string}>}
   * 
   * @example
   * await apiService.forgotPassword('+911234567890')
   * // Returns: { message: "Password reset link sent" }
   */
  forgotPassword: (phone) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ phone }) }),

  /**
   * Authentication: Reset Password
   * 
   * @param {string} token - Reset token from email
   * @param {string} password - New password
   * @returns {Promise<{message: string}>}
   * 
   * @example
   * await apiService.resetPassword('reset-token-123', 'newpassword123')
   * 
   * @throws {Error} "Invalid or expired token" - 400 error
   */
  resetPassword: (token, password) => request('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) }),

  /**
   * Produce: Get All Batches
   * 
   * @param {Object} [options] - Query options
   * @param {string} [options.ownerId] - Filter by owner ID
   * @param {string} [options.status] - Filter by status
   * @param {number} [options.page] - Page number (default: 1)
   * @param {number} [options.limit] - Items per page (default: 20)
   * @returns {Promise<{batches: Batch[], total: number, page: number, limit: number}>}
   * 
   * @example
   * const result = await apiService.getBatches({ page: 1, limit: 20 })
   * // Returns: { batches: [...], total: 100, page: 1, limit: 20 }
   * 
   * Response format from backend:
   * {
   *   batches: [{ _id: "...", produceName: "...", ... }],
   *   total: 100,
   *   page: 1,
   *   limit: 20
   * }
   * 
   * Requires: Authentication token
   */
  getBatches: (options = {}) => {
    const queryParams = new URLSearchParams()
    if (options.ownerId) queryParams.append('ownerId', options.ownerId)
    if (options.status) queryParams.append('status', options.status)
    if (options.page) queryParams.append('page', options.page)
    if (options.limit) queryParams.append('limit', options.limit)
    const query = queryParams.toString()
    return request(`/batches${query ? `?${query}` : ''}`)
  },

  /**
   * Produce: Get Batch by ID
   * 
   * @param {string} id - Batch ID
   * @returns {Promise<Batch>}
   * 
   * @example
   * const batch = await apiService.getBatch('batch-001')
   * 
   * @throws {Error} "Batch not found" - 404 error
   * 
   * Response format: Single Batch object
   */
  getBatch: (id) => request(`/batches/${id}`),

  /**
   * Produce: Create New Batch
   * 
   * @param {Object} batchData - Batch creation data
   * @param {string} batchData.produceName - Name of produce
   * @param {number} batchData.quantity - Quantity amount
   * @param {string} batchData.unit - Unit (kg|tons)
   * @param {string} batchData.location - Harvest location
   * @param {string} batchData.harvestDate - Harvest date (YYYY-MM-DD)
   * @param {string[]} [batchData.images] - Array of image URLs
   * @returns {Promise<Batch>}
   * 
   * @example
   * const batch = await apiService.createBatch({
   *   produceName: 'Organic Tomatoes',
   *   quantity: 100,
   *   unit: 'kg',
   *   location: 'Farm A, Maharashtra',
   *   harvestDate: '2024-01-15',
   *   images: []
   * })
   * 
   * @throws {Error} "Validation failed" - 400 error
   * 
   * Response format: Created Batch object
   */
  createBatch: (batchData) => request('/batches', { method: 'POST', body: JSON.stringify(batchData) }),

  /**
   * Produce: Update Batch Status
   * 
   * @param {string} id - Batch ID
   * @param {Object} updateData - Status update data
   * @param {string} updateData.status - New status (pending|verified|in-transit|received|expired)
   * @returns {Promise<Batch>}
   * 
   * @example
   * const updated = await apiService.updateBatchStatus('batch-001', { status: 'verified' })
   * 
   * @throws {Error} "Batch not found" - 404 error
   * @throws {Error} "Unauthorized" - 403 error (not batch owner)
   */
  updateBatchStatus: (id, updateData) => request(`/batches/${id}/status`, { method: 'PATCH', body: JSON.stringify(updateData) }),
  
  /**
   * Alias for backward compatibility
   */
  updateBatch: (id, batchData) => {
    if (batchData.status) {
      return apiService.updateBatchStatus(id, { status: batchData.status })
    }
    // For other updates, might need a different endpoint
    throw new Error('Only status updates are supported via updateBatch. Use updateBatchStatus for status changes.')
  },

  /**
   * Produce: Scan Batch QR Code
   * 
   * @param {string} batchId - Batch ID to scan
   * @returns {Promise<Batch>}
   * 
   * @example
   * const result = await apiService.scanBatch('batch-001')
   * // Returns: Full batch object with provenance data
   * 
   * @throws {Error} "Batch not found" - 404 error
   * 
   * Note: This endpoint allows optional auth (consumers can scan without login)
   */
  scanBatch: (batchId) => request(`/batches/${batchId}/scan`, { method: 'POST' }),
  
  /**
   * Generate QR Code for Batch
   * 
   * @param {string} batchId - Batch ID
   * @returns {Promise<{qrSigningRequestId: string, payload: string, payloadHash: string}>}
   * 
   * @example
   * const qr = await apiService.generateQR('batch-001')
   */
  generateQR: (batchId) => request(`/batches/${batchId}/generate-qr`, { method: 'POST' }),
  
  /**
   * Legacy scanQR - scans by QR code string (needs batchId extracted from QR)
   */
  scanQR: async (qrCode) => {
    // Extract batchId from QR code format: KR-BATCH-{batchId}-{hash}
    const match = qrCode.match(/KR-BATCH-([^-]+)/)
    if (!match) {
      throw new Error('Invalid QR code format')
    }
    const batchId = match[1]
    return apiService.scanBatch(batchId)
  },

  /**
   * Reviews: Create Review
   * 
   * @param {string} batchId - Batch ID to review
   * @param {Object} reviewData - Review data
   * @param {number} reviewData.rating - Rating (1-5)
   * @param {string} [reviewData.comment] - Review comment (max 1000 chars)
   * @param {string} [reviewData.emoji] - Emoji reaction
   * @returns {Promise<Review>}
   * 
   * @example
   * const review = await apiService.createReview('batch-001', {
   *   batchId: 'batch-001',
   *   rating: 5,
   *   comment: 'Excellent quality!',
   *   emoji: '😍'
   * })
   * 
   * @throws {Error} "Batch not found" - 404 error
   * @throws {Error} "Already reviewed" - 400 error
   * 
   * Response format:
   * {
   *   _id: "review-001",
   *   batchId: "batch-001",
   *   userId: "550e8400-...",
   *   rating: 5,
   *   comment: "Excellent quality!",
   *   emoji: "😍",
   *   createdAt: "2024-01-15T09:15:00Z"
   * }
   */
  createReview: (batchId, reviewData) => {
    return request('/reviews', { 
      method: 'POST', 
      body: JSON.stringify({ ...reviewData, batchId }) 
    })
  },
  
  /**
   * Get Reviews for a Batch
   * 
   * @param {string} batchId - Batch ID
   * @returns {Promise<Review[]>}
   */
  getBatchReviews: (batchId) => request(`/reviews/batch/${batchId}`),
  
  /**
   * Delete a Review
   * 
   * @param {string} reviewId - Review ID
   * @returns {Promise<{message: string}>}
   */
  deleteReview: (reviewId) => request(`/reviews/${reviewId}`, { method: 'DELETE' }),

  /**
   * User: Get Profile
   * Note: Backend doesn't have a dedicated user/profile endpoint yet
   * User data is returned in auth responses and can be obtained from the token
   * 
   * @returns {Promise<User>}
   * 
   * @example
   * const profile = await apiService.getProfile()
   * 
   * Requires: Authentication token
   * 
   * Currently returns user from auth state. Backend endpoint can be added if needed.
   */
  getProfile: async () => {
    // For now, return user from auth state since backend doesn't have this endpoint
    const { user } = store.getState().auth
    if (!user) {
      throw new Error('User not authenticated')
    }
    return user
  },

  /**
   * User: Update Profile
   * Note: Backend doesn't have this endpoint yet - placeholder for future implementation
   * 
   * @param {Object} profileData - Partial profile data
   * @returns {Promise<User>}
   * 
   * @example
   * const updated = await apiService.updateProfile({ name: 'New Name' })
   */
  updateProfile: async (profileData) => {
    // Placeholder - implement when backend adds this endpoint
    throw new Error('Update profile endpoint not yet implemented in backend')
  },
  
  /**
   * Refresh Access Token
   * 
   * @param {string} refreshToken - Refresh token
   * @returns {Promise<{accessToken: string}>}
   */
  refreshToken: async (refreshToken) => {
    const response = await request('/auth/token/refresh', { 
      method: 'POST', 
      body: JSON.stringify({ refreshToken }) 
    })
    return {
      ...response,
      token: response.accessToken
    }
  },

  /**
   * Logout
   * 
   * @param {string} refreshToken - Refresh token to invalidate
   * @returns {Promise<{message: string}>}
   */
  logout: (refreshToken) => request('/auth/logout', { 
    method: 'POST', 
    body: JSON.stringify({ refreshToken }) 
  }),

  /**
   * Admin: Get Overview/Analytics
   * 
   * @returns {Promise<Analytics>}
   * 
   * @example
   * const analytics = await apiService.getAnalytics()
   * // Returns: { totalUsers: 1234, totalBatches: 5678, ... }
   * 
   * Requires: Authentication token with 'admin' role
   * 
   * Response format:
   * {
   *   totalUsers: 1234,
   *   totalBatches: 5678,
   *   fraudAlerts: 12,
   *   verifiedPercentage: 98,
   *   recentActivity: [...],
   *   topProducers: [...]
   * }
   */
  getAnalytics: () => request('/admin/overview'),

  /**
   * Admin: Get Fraud Alerts
   * 
   * @returns {Promise<FraudAlert[]>}
   * 
   * @example
   * const alerts = await apiService.getFraudAlerts()
   * 
   * Requires: Authentication token with 'admin' role
   * 
   * Response format:
   * [
   *   {
   *     _id: "alert-001",
   *     producerId: "ABC123",
   *     reason: "Suspicious activity",
   *     severity: "high",
   *     createdAt: "2024-01-15T08:00:00Z"
   *   }
   * ]
   */
  getFraudAlerts: () => request('/admin/fraud-alerts'),

  /**
   * Admin: Get Fraud Flags (detailed)
   * 
   * @returns {Promise<FraudFlag[]>}
   */
  getFraudFlags: () => request('/fraud/flags'),

  /**
   * Admin: Blacklist User
   * 
   * @param {string} id - User ID to blacklist
   * @returns {Promise<{message: string}>}
   * 
   * @example
   * await apiService.blacklistUser('user-id-123')
   * 
   * Requires: Authentication token with 'admin' role
   * 
   * @throws {Error} "User not found" - 404 error
   * @throws {Error} "Unauthorized" - 403 error
   */
  blacklistUser: (id) => request(`/admin/blacklist/user/${id}`, { method: 'POST' }),
  
  /**
   * Admin: Blacklist Batch
   * 
   * @param {string} id - Batch ID to blacklist
   * @returns {Promise<{message: string}>}
   */
  blacklistBatch: (id) => request(`/admin/blacklist/batch/${id}`, { method: 'POST' }),
  
  /**
   * Alias for backward compatibility
   */
  blacklistProducer: (id) => apiService.blacklistUser(id),
  
  /**
   * Offline Sync: Push Operations
   * 
   * @param {Object} syncData - Sync data
   * @param {string} syncData.deviceId - Device ID
   * @param {Array} syncData.operations - Array of operations
   * @returns {Promise<{applied: string[], conflicts: Array}>}
   */
  syncPush: (syncData) => request('/sync/push', { 
    method: 'POST', 
    body: JSON.stringify(syncData) 
  }),
  
  /**
   * Offline Sync: Pull Events
   * 
   * @param {Object} options - Pull options
   * @param {string} options.deviceId - Device ID
   * @param {string} options.since - ISO timestamp
   * @returns {Promise<{events: Array, serverTime: string}>}
   */
  syncPull: (options) => {
    const queryParams = new URLSearchParams()
    if (options.deviceId) queryParams.append('deviceId', options.deviceId)
    if (options.since) queryParams.append('since', options.since)
    const query = queryParams.toString()
    return request(`/sync/pull${query ? `?${query}` : ''}`)
  }
}

export default apiService
