import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />
    }

    return this.props.children
  }
}

function ErrorFallback({ error }) {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="card max-w-sm w-full text-center">
        <div className="text-6xl mb-4">🌱</div>
        <h1 className="text-2xl font-semibold text-green-primary mb-2">Something went wrong</h1>
        <p className="text-green-primary/70 mb-6">We're sorry for the inconvenience</p>
        <button
          onClick={() => window.location.href = '/'}
          className="btn-primary w-full"
          aria-label="Return to home"
        >
          Return Home
        </button>
      </div>
    </div>
  )
}

export default ErrorBoundary
