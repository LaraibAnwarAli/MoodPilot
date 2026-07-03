import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize and check token validation
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('moodpilot_token');
      const storedUser = localStorage.getItem('moodpilot_user');

      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          // Verify session integrity with backend
          const response = await api.get('/auth/profile');
          if (response.data && response.data.user) {
            setUser(response.data.user);
            localStorage.setItem('moodpilot_user', JSON.stringify(response.data.user));
          }
        } catch (err) {
          console.error('[Auth Context] Token validation failed:', err.message);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;
      
      localStorage.setItem('moodpilot_token', token);
      localStorage.setItem('moodpilot_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (err) {
      console.error('[Auth Context] Login Error:', err.response?.data?.error || err.message);
      return {
        success: false,
        error: err.response?.data?.error || 'Invalid credentials. Please verify and try again.'
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      const { token, user: userData } = response.data;

      localStorage.setItem('moodpilot_token', token);
      localStorage.setItem('moodpilot_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (err) {
      console.error('[Auth Context] Register Error:', err.response?.data?.error || err.message);
      return {
        success: false,
        error: err.response?.data?.error || 'Failed to register account. Please try again.'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('moodpilot_token');
    localStorage.removeItem('moodpilot_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be wrapped within an AuthProvider');
  }
  return context;
};
