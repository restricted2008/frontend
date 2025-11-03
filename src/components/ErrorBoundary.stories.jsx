import React from 'react'
import ErrorBoundary from './ErrorBoundary'

// Component that throws an error for testing
function ThrowError({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error('Test error for ErrorBoundary')
  }
  return <div>No error</div>
}

export default {
  title: 'Components/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Global error boundary that catches React component errors and displays a user-friendly fallback UI.'
      }
    }
  }
}

export const Default = {
  render: () => (
    <ErrorBoundary>
      <ThrowError shouldThrow={false} />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Normal state - no error thrown'
      }
    }
  }
}

export const ErrorState = {
  render: () => (
    <ErrorBoundary>
      <ThrowError shouldThrow={true} />
    </ErrorBoundary>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Error state - component throws error, boundary catches and displays fallback UI'
      }
    }
  }
}

