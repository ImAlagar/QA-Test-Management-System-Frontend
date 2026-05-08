// src/utils/validators.js
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePassword = (password) => {
  return password && password.length >= 6
}

export const validateRequired = (value) => {
  return value && value.trim().length > 0
}

export const validateMinLength = (value, min) => {
  return value && value.length >= min
}

export const validateMaxLength = (value, max) => {
  return value && value.length <= max
}

export const getValidationErrors = (data, rules) => {
  const errors = {}
  
  for (const [field, rule] of Object.entries(rules)) {
    const value = data[field]
    
    if (rule.required && !validateRequired(value)) {
      errors[field] = `${field} is required`
    } else if (rule.minLength && !validateMinLength(value, rule.minLength)) {
      errors[field] = `${field} must be at least ${rule.minLength} characters`
    } else if (rule.maxLength && !validateMaxLength(value, rule.maxLength)) {
      errors[field] = `${field} must be less than ${rule.maxLength} characters`
    } else if (rule.email && !validateEmail(value)) {
      errors[field] = `Invalid email address`
    }
  }
  
  return errors
}