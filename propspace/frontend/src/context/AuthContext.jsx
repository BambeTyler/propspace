import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { loginRequest, registerRequest, getMeRequest } from '../services/authService';

const AuthContext = createContext(null);

const TOKEN_KEY = 'propspace_token';
const USER_KEY = 'propspace_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  // isInitializing distinguishes "haven't checked yet" from "checked, logged out"
  // so route guards don't briefly redirect a still-valid session to /login.
  const [isInitializing, setIsInitializing] = useState(true);

  const persistSession = useCallback((nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  // On mount, verify any stored token is still valid by fetching the
  // current profile. This runs exactly once (lifecycle init on mount).
  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      if (!storedToken) {
        if (isMounted) setIsInitializing(false);
        return;
      }

      try {
        const { data } = await getMeRequest();
        if (isMounted) {
          setUser(data.data.user);
          setToken(storedToken);
        }
      } catch (err) {
        if (isMounted) clearSession();
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    };

    verifySession();

    // Cleanup guards against setting state after unmount (e.g. fast nav away)
    return () => {
      isMounted = false;
    };
  }, [clearSession]);

  const login = useCallback(
    async (credentials) => {
      const { data } = await loginRequest(credentials);
      persistSession(data.data.user, data.data.token);
      return data.data.user;
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      const { data } = await registerRequest(payload);
      persistSession(data.data.user, data.data.token);
      return data.data.user;
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const updateUserInContext = useCallback((updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
  }, []);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isInitializing,
    login,
    register,
    logout,
    updateUserInContext,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
