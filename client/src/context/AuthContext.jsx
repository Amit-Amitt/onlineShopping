import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = 'microflip-auth';

export function AuthProvider({ children }) {
  const [token, setToken] = useState('');
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!storedAuth) {
      setIsLoading(false);
      return;
    }

    try {
      const parsedAuth = JSON.parse(storedAuth);
      if (parsedAuth?.token) {
        setToken(parsedAuth.token);
      }
      if (parsedAuth?.user) {
        setUser(parsedAuth.user);
      }
    } catch (error) {
      console.error('Failed to parse auth state:', error);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return;
    }

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, user }));
  }, [token, user]);

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    let isMounted = true;

    async function loadProfile() {
      try {
        const response = await apiRequest('/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (isMounted) {
          setUser(response.user);
        }
      } catch (error) {
        console.error('Failed to restore session:', error);
        if (isMounted) {
          setToken('');
          setUser(null);
        }
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [token]);

  const syncAuth = ({ token: nextToken, user: nextUser }) => {
    setToken(nextToken);
    setUser(nextUser);
  };

  const signup = async (payload) => {
    const response = await apiRequest('/auth/signup', {
      method: 'POST',
      body: payload,
    });

    syncAuth(response);
    return response;
  };

  const login = async (payload) => {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: payload,
    });

    syncAuth(response);
    return response;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        authHeaders: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
        isAuthenticated: Boolean(token && user),
        isAdmin: Boolean(user?.isAdmin),
        isLoading,
        login,
        logout,
        signup,
        token,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
}
