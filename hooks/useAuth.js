import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { authService } from '../services/authService';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const result = await authService.login(email, password);
      setLoading(false);
      if (!result.success) {
        setError(result.error || 'Login failed');
      }
      return result;
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Login error occurred');
      return { success: false, error: err.message };
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const result = await authService.register(name, email, password);
      setLoading(false);
      if (!result.success) {
        setError(result.error || 'Registration failed');
      }
      return result;
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Registration error occurred');
      return { success: false, error: err.message };
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
  };
}
