// Validation utilities
export const validators = {
  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value) || 'Invalid email address'
  },
  
  required: (value) => {
    return (value && value.toString().trim().length > 0) || 'This field is required'
  },
  
  minLength: (min) => (value) => {
    return (value && value.length >= min) || `Minimum ${min} characters required`
  },
  
  maxLength: (max) => (value) => {
    return (value && value.length <= max) || `Maximum ${max} characters allowed`
  },
  
  phone: (value) => {
    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/
    return phoneRegex.test(value) || 'Invalid phone number'
  },
  
  numeric: (value) => {
    return (!isNaN(value) && !isNaN(parseFloat(value))) || 'Must be a number'
  },
  
  positive: (value) => {
    return (parseFloat(value) > 0) || 'Must be a positive number'
  }
}

export function validateField(value, rules) {
  for (const rule of rules) {
    if (typeof rule === 'function') {
      const result = rule(value)
      if (result !== true) return result
    } else if (typeof rule === 'object' && rule.type) {
      const validator = validators[rule.type]
      if (validator) {
        const result = typeof validator === 'function' 
          ? validator(value)
          : validator(rule.value)(value)
        if (result !== true) return result
      }
    }
  }
  return true
}

export function validateForm(formData, schema) {
  const errors = {}
  for (const [field, rules] of Object.entries(schema)) {
    const error = validateField(formData[field], rules)
    if (error !== true) {
      errors[field] = error
    }
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

