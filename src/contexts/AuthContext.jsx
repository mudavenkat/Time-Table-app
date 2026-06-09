import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Don't automatically restore session - user must login intentionally
  // Restore session from localStorage if present
  useEffect(() => {
    try {
      const raw = localStorage.getItem('timetable_admin_user');
      if (raw) {
        const stored = JSON.parse(raw);
        // Only restore if explicitly persisted by a prior login
        if (stored && stored.token && stored.username && stored.persist === true) {
          setUser(stored);
        }
      }
    } catch (err) {
      console.warn('Failed to restore auth from localStorage', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (username, password) => {
    try {
      const response = await authAPI.login(username, password);
      const user = {
        id: response.user.id,
        username: response.user.username,
        role: response.user.role,
        token: response.token,
        persist: true, // mark as persisted so session will be restored on reload
      };
      setUser(user);
      localStorage.setItem('timetable_admin_user', JSON.stringify(user));
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('timetable_admin_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}