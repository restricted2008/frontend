import '@testing-library/jest-dom'
import { configure } from '@testing-library/react'

// Configure testing library
configure({ testIdAttribute: 'data-testid' })

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }))
})

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return []
  }
  unobserve() {}
}

// Mock window.scrollTo
window.scrollTo = jest.fn()

// Mock navigator.onLine
Object.defineProperty(navigator, 'onLine', {
  writable: true,
  value: true
})

// Mock import.meta.env for Vite
global.import = global.import || {}
global.import.meta = global.import.meta || {}
global.import.meta.env = {
  VITE_API_BASE_URL: 'https://api-test.krishiraksha.com'
}

// Babel transform for import.meta - handled via babel-plugin-transform-import-meta
// But for Jest, we also need to handle it at runtime
Object.defineProperty(globalThis, 'import', {
  value: { meta: { env: global.import.meta.env } },
  writable: true
})

