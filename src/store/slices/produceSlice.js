import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  batches: [],
  selectedBatch: null,
  loading: false,
  error: null,
  filters: {
    status: 'all',
    dateRange: null,
    search: ''
  }
}

const produceSlice = createSlice({
  name: 'produce',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setBatches: (state, action) => {
      state.batches = action.payload
      state.loading = false
    },
    addBatch: (state, action) => {
      state.batches.unshift(action.payload)
    },
    updateBatch: (state, action) => {
      const index = state.batches.findIndex(b => b.id === action.payload.id)
      if (index !== -1) {
        state.batches[index] = { ...state.batches[index], ...action.payload }
      }
    },
    setSelectedBatch: (state, action) => {
      state.selectedBatch = action.payload
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    }
  }
})

export const { setLoading, setError, setBatches, addBatch, updateBatch, setSelectedBatch, setFilters } = produceSlice.actions
export default produceSlice.reducer

