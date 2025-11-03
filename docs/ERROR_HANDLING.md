# Error Boundaries, Toasts, and 404 Pages

This document describes the error handling strategy, toast notification system, and 404 error page implementation in KrishiRaksha.

## Error Boundary Component

### Implementation

**Location**: `src/components/ErrorBoundary.jsx`

```jsx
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
    // Could log to error tracking service (e.g., Sentry)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />
    }
    return this.props.children
  }
}
```

### Features

1. **Catches React Rendering Errors**: Prevents app crash
2. **User-Friendly Fallback UI**: Shows helpful message instead of blank screen
3. **Error Logging**: Logs errors for debugging
4. **Recovery Option**: "Return Home" button to reset app state

### Usage

Wraps the entire app in `App.jsx`:

```jsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Error Fallback UI

```jsx
<div className="min-h-screen bg-cream flex items-center justify-center p-4">
  <div className="card rounded-xl p-8 max-w-md w-full text-center">
    <div className="text-6xl mb-4">🌱</div>
    <h1 className="text-2xl font-heading text-green-primary mb-2">
      Oops! Something went wrong
    </h1>
    <p className="text-green-primary/70 mb-6">
      We're sorry for the inconvenience
    </p>
    {process.env.NODE_ENV === 'development' && error && (
      <pre className="text-xs text-red-600 mb-4 overflow-auto max-h-32">
        {error.toString()}
      </pre>
    )}
    <button
      onClick={() => window.location.href = '/'}
      className="btn-primary w-full"
      aria-label="Return to home"
    >
      Return Home
    </button>
  </div>
</div>
```

---

## Toast Notification System

### Overview

KrishiRaksha uses a custom toast notification system for user feedback. Toasts appear at the bottom of the screen and automatically dismiss after a few seconds.

### Toast Types

1. **Success** (Green): ✅ Successful actions
2. **Error** (Red): ❌ Errors and failures
3. **Warning** (Yellow): ⚠️ Warnings and cautions
4. **Info** (Blue): ℹ️ Informational messages

### Implementation

**Note**: Currently, toast notifications are implemented inline in components. A centralized toast system can be added.

### Toast Component Structure

```jsx
// Toast component (to be created: src/components/modals/Toast.jsx)
const Toast = ({ type, message, onClose }) => {
  const colors = {
    success: 'bg-green-border text-cream',
    error: 'bg-red-600 text-cream',
    warning: 'bg-yellow-600 text-cream',
    info: 'bg-blue-600 text-cream'
  }

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className={`fixed bottom-20 left-4 right-4 z-50 ${colors[type]} rounded-lg p-4 shadow-lg`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center justify-between">
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-4 text-cream hover:text-green-light"
          aria-label="Close notification"
        >
          ✕
        </button>
      </div>
    </motion.div>
  )
}
```

### Toast Examples

#### Success Toast
```jsx
// After successful batch creation
showToast({
  type: 'success',
  message: 'Batch created successfully!'
})
```

**Visual**: Green background, white text, checkmark icon
**Duration**: 3 seconds
**Position**: Bottom center, above tab bar

#### Error Toast
```jsx
// After API error
showToast({
  type: 'error',
  message: 'Failed to sync batch. Please try again.'
})
```

**Visual**: Red background, white text, X icon
**Duration**: 5 seconds (longer for errors)
**Position**: Bottom center

#### Warning Toast
```jsx
// Low inventory warning
showToast({
  type: 'warning',
  message: 'Batch expiring soon: Tomatoes (2 days)'
})
```

**Visual**: Yellow background, dark text, warning icon
**Duration**: 4 seconds
**Position**: Bottom center

#### Info Toast
```jsx
// General information
showToast({
  type: 'info',
  message: 'Your language preference has been saved'
})
```

**Visual**: Blue background, white text, info icon
**Duration**: 3 seconds
**Position**: Bottom center

### Toast Usage Examples

#### In API Service
```jsx
try {
  const batch = await apiService.createBatch(batchData)
  showToast({
    type: 'success',
    message: `Batch ${batch.id} created successfully!`
  })
} catch (error) {
  showToast({
    type: 'error',
    message: error.message || 'Failed to create batch'
  })
}
```

#### In Form Submission
```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  
  const validation = validateForm(formData, schema)
  if (!validation.isValid) {
    showToast({
      type: 'error',
      message: 'Please fix validation errors'
    })
    return
  }

  try {
    await submitForm(formData)
    showToast({
      type: 'success',
      message: 'Form submitted successfully!'
    })
  } catch (error) {
    showToast({
      type: 'error',
      message: error.message
    })
  }
}
```

### Toast Queue

If multiple toasts trigger simultaneously:
- **Stack vertically** (newest on top)
- **Auto-dismiss oldest** when queue full (>3 toasts)
- **Manual dismiss** via close button

---

## 404 Error Page

### Implementation

**Location**: `src/pages/ErrorScreen.jsx`

### Features

1. **User-Friendly Message**: Clear explanation of error
2. **Recovery Options**: "Go Home" button
3. **Consistent Design**: Matches app theme
4. **Accessibility**: Proper ARIA labels

### UI Design

```jsx
<div className="min-h-screen bg-cream flex items-center justify-center p-4">
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="text-center max-w-md"
  >
    <motion.div
      animate={{ rotate: [0, 10, -10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="text-8xl mb-6"
      aria-hidden="true"
    >
      🌱
    </motion.div>
    <h1 className="text-3xl font-heading text-green-primary mb-2">
      Page Not Found
    </h1>
    <p className="text-green-primary/70 mb-8">
      The page you're looking for doesn't exist
    </p>
    <button
      onClick={() => navigate('/')}
      className="btn-primary"
      aria-label="Go to home page"
    >
      Go Home
    </button>
  </motion.div>
</div>
```

### Routing

Configured in `App.jsx`:

```jsx
<Route path="*" element={<Navigate to="/error" replace />} />
<Route path="/error" element={<ErrorScreen />} />
```

### Alternative Routes

Users can also be redirected to:
- `/home` - Landing page
- Role-specific dashboard based on authentication
- Previous page (if available in history)

---

## Error Handling Best Practices

### 1. API Errors

```jsx
try {
  const data = await apiService.getBatches()
  // Handle success
} catch (error) {
  if (error.message.includes('Offline')) {
    showToast({
      type: 'warning',
      message: 'You\'re offline. Action queued for sync.'
    })
  } else if (error.message.includes('401')) {
    // Unauthorized - redirect to login
    navigate('/login')
  } else if (error.message.includes('404')) {
    showToast({
      type: 'error',
      message: 'Resource not found'
    })
  } else {
    showToast({
      type: 'error',
      message: error.message || 'An error occurred'
    })
  }
}
```

### 2. Form Validation Errors

```jsx
const [errors, setErrors] = useState({})

const validateAndSubmit = async () => {
  const validation = validateForm(formData, schema)
  
  if (!validation.isValid) {
    setErrors(validation.errors)
    
    // Focus first error field
    const firstErrorField = Object.keys(validation.errors)[0]
    document.getElementById(firstErrorField)?.focus()
    
    showToast({
      type: 'error',
      message: 'Please fix validation errors'
    })
    return
  }

  // Proceed with submission
}
```

### 3. Network Errors

```jsx
if (!navigator.onLine) {
  showToast({
    type: 'warning',
    message: 'No internet connection. You\'re in offline mode.'
  })
}
```

### 4. Component Errors

All components wrapped in ErrorBoundary to prevent app crash.

---

## Error Logging

### Development Mode

Errors logged to console with full stack trace:

```jsx
if (process.env.NODE_ENV === 'development') {
  console.error('Error:', error, errorInfo)
}
```

### Production Mode

```jsx
// Future: Integrate error tracking service
if (process.env.NODE_ENV === 'production') {
  // Sentry.captureException(error)
  // LogRocket.captureException(error)
}
```

---

## Testing Error Scenarios

### Test Cases

1. ✅ Render error boundary on component error
2. ✅ Show appropriate toast for API errors
3. ✅ Navigate to 404 page for invalid routes
4. ✅ Handle offline errors gracefully
5. ✅ Display validation errors in forms
6. ✅ Recovery options work correctly

---

## Future Enhancements

- [ ] Centralized toast management system
- [ ] Error tracking integration (Sentry, LogRocket)
- [ ] Error reporting from users
- [ ] Retry mechanisms for failed requests
- [ ] More detailed error messages
- [ ] Error analytics dashboard

