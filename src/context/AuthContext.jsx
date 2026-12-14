import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import api from '../lib/api';

const AuthContext = createContext(null);

const getRequestError = (error, fallback) => {
  if (!axios.isAxiosError(error)) return fallback;
  if (!error.response) return 'Unable to reach the server. Make sure the backend is running.';
  return error.response.data?.error || fallback;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    api.get('/api/auth/me')
      .then((response) => setUser(response.data))
      .catch((error) => {
        console.error('Failed to fetch user:', error);
        if (error.response && [401, 403].includes(error.response.status)) {
          localStorage.removeItem('token');
          delete api.defaults.headers.common.Authorization;
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const fetchUser = async () => {
    const response = await api.get('/api/auth/me');
    setUser(response.data);
    return response.data;
  };

  const login = async (email, password) => {
    try {
      const response = await api.post('/api/auth/login', {
        email: email.trim().toLowerCase(),
        password,
      });
      const { token } = response.data;
      localStorage.setItem('token', token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      try {
        await fetchUser();
      } catch (error) {
        localStorage.removeItem('token');
        delete api.defaults.headers.common.Authorization;
        setUser(null);
        throw error;
      }

      return { success: true };
    } catch (error) {
      throw getRequestError(error, 'Login failed');
    }
  };

  const signup = async (userData) => {
    try {
      await api.post('/api/auth/register', {
        username: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        password: userData.password
      });
      return await login(userData.email.trim(), userData.password);
    } catch (error) {
      throw getRequestError(error, 'Signup failed');
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await api.put('/api/auth/me', profileData);
      setUser(response.data);
      return { success: true };
    } catch (error) {
      throw getRequestError(error, 'Update failed');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    delete api.defaults.headers.common.Authorization;
  };

  const value = {
    user,
    login,
    signup,
    updateProfile,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
