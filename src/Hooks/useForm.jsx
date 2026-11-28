import { useState, useCallback } from 'react';

export const useForm = (initialValues = {}, validationRules = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setValues(prev => ({ ...prev, [name]: fieldValue }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Validate field on blur if it has a validation rule
    if (validationRules[name]) {
      validateField(name, values[name]);
    }
  }, [values, validationRules]);

  const validateField = useCallback((name, value) => {
    const rule = validationRules[name];
    if (!rule) return '';

    let error = '';
    
    if (rule.required && (!value || (typeof value === 'string' && !value.trim()))) {
      error = rule.requiredMessage || `${name} is required`;
    } else if (rule.pattern && !rule.pattern.test(value)) {
      error = rule.patternMessage || `${name} format is invalid`;
    } else if (rule.minLength && value.length < rule.minLength) {
      error = rule.minLengthMessage || `${name} must be at least ${rule.minLength} characters`;
    } else if (rule.maxLength && value.length > rule.maxLength) {
      error = rule.maxLengthMessage || `${name} must be less than ${rule.maxLength} characters`;
    } else if (rule.custom && typeof rule.custom === 'function') {
      error = rule.custom(value, values) || '';
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    return error;
  }, [validationRules, values]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach(name => {
      const error = validateField(name, values[name]);
      if (error) {
        newErrors[name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [values, validationRules, validateField]);

  const handleSubmit = useCallback((onSubmit) => {
    return async (e) => {
      e.preventDefault();
      setIsSubmitting(true);
      
      // Mark all fields as touched
      const touchedFields = {};
      Object.keys(validationRules).forEach(name => {
        touchedFields[name] = true;
      });
      setTouched(touchedFields);

      if (validateAll()) {
        try {
          await onSubmit(values);
        } catch (error) {
          console.error('Form submission error:', error);
        }
      }
      
      setIsSubmitting(false);
    };
  }, [values, validateAll, validationRules]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const setFieldValue = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
  }, []);

  const setFieldError = useCallback((name, error) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setFieldError,
    validateField,
    validateAll,
    reset,
    isValid: Object.keys(errors).length === 0
  };
};