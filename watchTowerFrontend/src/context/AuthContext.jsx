import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

const storedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('watchtower_user'));
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(storedUser);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('watchtower_token')));

  useEffect(() => {
    const token = localStorage.getItem('watchtower_token');
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get('/auth/me')
      .then(({ data }) => {
        setUser(data.user);
        localStorage.setItem('watchtower_user', JSON.stringify(data.user));
      })
      .catch(() => {
        localStorage.removeItem('watchtower_token');
        localStorage.removeItem('watchtower_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    localStorage.setItem('watchtower_token', data.token);
    localStorage.setItem('watchtower_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const signup = async (payload) => {
    const { data } = await api.post('/auth/signup', payload);
    localStorage.setItem('watchtower_token', data.token);
    localStorage.setItem('watchtower_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const updateProfile = async (payload) => {
    const { data } = await api.patch('/auth/me', payload);
    localStorage.setItem('watchtower_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('watchtower_token');
    localStorage.removeItem('watchtower_user');
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, login, signup, logout, updateProfile }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
