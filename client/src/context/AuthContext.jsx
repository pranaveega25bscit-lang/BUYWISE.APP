import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('buywise_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('buywise_token'));

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('buywise_token', data.token);
    localStorage.setItem('buywise_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('buywise_token', data.token);
    localStorage.setItem('buywise_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = useCallback(() => {
    localStorage.removeItem('buywise_token');
    localStorage.removeItem('buywise_user');
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) return null;
    try {
      const { data } = await api.get('/auth/me');
      localStorage.setItem('buywise_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch {
      return null;
    }
  }, [token]);

  useEffect(() => {
    if (token && user) refreshUser();
  }, []);

  return <AuthContext.Provider value={{ user, token, login, register, logout, refreshUser, setUser }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
