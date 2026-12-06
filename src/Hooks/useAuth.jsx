import { useState, useEffect } from 'react';
import { API_URL, readApiResponse } from '../lib/api';

function dispatchAuthChange(reason) {
  window.dispatchEvent(new CustomEvent('velorian-auth-change', { detail: { reason } }));
}

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const syncUser = () => {
      try {
        const userData = localStorage.getItem('user');
        const token = localStorage.getItem('authToken');
        setUser(userData && token ? JSON.parse(userData) : null);
      } catch (readError) {
        console.error('Auth check failed:', readError);
        setError('Stored sign-in data is invalid. Please sign in again.');
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    syncUser();
    window.addEventListener('velorian-auth-change', syncUser);
    return () => window.removeEventListener('velorian-auth-change', syncUser);
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      const data = await readApiResponse(response, 'sign-in');
      if (!response.ok) throw new Error(data.message || 'Invalid credentials.');

      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      dispatchAuthChange('login');
      return { success: true };
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Sign-in failed.';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ name, email, password }) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await readApiResponse(response, 'account registration');
      if (!response.ok) throw new Error(data.message || 'Account registration failed.');

      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      dispatchAuthChange('login');
      return { success: true };
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Account registration failed.';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('guestCartItems');
    localStorage.removeItem('guestFavorites');
    localStorage.removeItem('cartItems');
    localStorage.removeItem('favorites');
    setUser(null);
    dispatchAuthChange('logout');
  };

  const updateProfile = async () => {
    const message = 'Profile updates are not available through the configured API.';
    setError(message);
    return { success: false, error: message };
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };
};
