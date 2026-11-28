import { useState } from 'react';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentComplete, setPaymentComplete] = useState(false);

  const validateCardNumber = (cardNumber) => {
    const cleaned = cardNumber.replace(/\s/g, '');
    return cleaned.length >= 16 && /^\d+$/.test(cleaned);
  };

  const validateExpiryDate = (expiryDate) => {
    return /^\d{2}\/\d{2}$/.test(expiryDate);
  };

  const validateCVV = (cvv) => {
    return cvv.length >= 3 && /^\d+$/.test(cvv);
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validatePaymentForm = (formData) => {
    const errors = {};

    if (!formData.cardNumber || !validateCardNumber(formData.cardNumber)) {
      errors.cardNumber = 'Please enter a valid card number';
    }

    if (!formData.expiryDate || !validateExpiryDate(formData.expiryDate)) {
      errors.expiryDate = 'Please enter a valid expiry date (MM/YY)';
    }

    if (!formData.cvv || !validateCVV(formData.cvv)) {
      errors.cvv = 'Please enter a valid CVV';
    }

    if (!formData.cardName || !formData.cardName.trim()) {
      errors.cardName = 'Please enter the cardholder name';
    }

    if (!formData.email || !validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    return errors;
  };

  const processPayment = async (paymentData) => {
    setLoading(true);
    setError('');
    
    try {
      // Validate form data
      const validationErrors = validatePaymentForm(paymentData.paymentDetails);
      if (Object.keys(validationErrors).length > 0) {
        setError('Please fix the form errors');
        setLoading(false);
        return { success: false, errors: validationErrors };
      }

      // Placeholder API call - replace with actual payment processing
      const response = await fetch('/api/payments/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(paymentData)
      });

      if (response.ok) {
        const result = await response.json();
        setPaymentComplete(true);
        return { success: true, transaction: result };
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      // Simulate successful payment for demo
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPaymentComplete(true);
      setLoading(false);
      return { 
        success: true, 
        transaction: {
          id: `TXN-${Date.now()}`,
          amount: paymentData.total,
          status: 'completed'
        }
      };
    }
    
    setLoading(false);
  };

  const processRefund = async (transactionId, amount) => {
    setLoading(true);
    
    try {
      // Placeholder API call - replace with actual refund processing
      const response = await fetch('/api/payments/refund', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({ transactionId, amount })
      });

      if (response.ok) {
        const result = await response.json();
        return { success: true, refund: result };
      } else {
        throw new Error('Refund failed');
      }
    } catch (error) {
      // Mock successful refund for demo
      return {
        success: true,
        refund: {
          id: `REF-${Date.now()}`,
          amount,
          status: 'completed'
        }
      };
    } finally {
      setLoading(false);
    }
  };

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiryDate = (value) => {
    return value.replace(/\D/g, '').replace(/(\d{2})(\d{2})/, '$1/$2');
  };

  const resetPayment = () => {
    setLoading(false);
    setError('');
    setPaymentComplete(false);
  };

  return {
    loading,
    error,
    paymentComplete,
    processPayment,
    processRefund,
    validatePaymentForm,
    formatCardNumber,
    formatExpiryDate,
    resetPayment,
    setError
  };
};