
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import authService from "../services/authService";

export const AuthContext = createContext(null);

const TOKEN_KEY = "access_token";
const USER_KEY = "auth_user";

function readStoredUser() {
  try {
    const storedUser = localStorage.getItem(USER_KEY);

    if (!storedUser) return null;

    const parsedUser = JSON.parse(storedUser);

    if (!parsedUser || typeof parsedUser !== "object") {
      localStorage.removeItem(USER_KEY);
      return null;
    }

    return {
      ...parsedUser,
      role: String(parsedUser.role || "").trim().toLowerCase(),
    };
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

function readStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function normalizeUser(userData) {
  if (!userData || !userData.id || !userData.role) {
    throw new Error("Invalid user information received from server.");
  }

  return {
    ...userData,
    role: String(userData.role).trim().toLowerCase(),
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(readStoredToken);
  const [loading, setLoading] = useState(
    () => Boolean(readStoredToken())
  );

  const saveSession = useCallback((accessToken, userData) => {
    if (!accessToken) {
      throw new Error("Access token was not returned by the server.");
    }

    const normalizedUser = normalizeUser(userData);

    localStorage.setItem(TOKEN_KEY, accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));

    setToken(accessToken);
    setUser(normalizedUser);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    setToken(null);
    setUser(null);
  }, []);

  // Login
  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);

    saveSession(data.access_token, data.user);

    return {
      ...data,
      user: normalizeUser(data.user),
    };
  }, [saveSession]);

  // Register
  const register = useCallback(async (userData) => {
    return authService.register(userData);
  }, []);

  // Logout
  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  // Refresh authenticated user
  const refreshUser = useCallback(async () => {
    const currentUser = await authService.getCurrentUser();
    const normalizedUser = normalizeUser(currentUser);

    localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));
    setUser(normalizedUser);

    return normalizedUser;
  }, []);

  // Verify stored session when the application starts
  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const currentUser = await authService.getCurrentUser();

        if (!active) return;

        const normalizedUser = normalizeUser(currentUser);

        localStorage.setItem(
          USER_KEY,
          JSON.stringify(normalizedUser)
        );

        setUser(normalizedUser);
      } catch {
        if (!active) return;

        clearSession();
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initializeAuth();

    return () => {
      active = false;
    };
  }, [token, clearSession]);

  const value = useMemo(() => ({
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
    refreshUser,
  }), [
    user,
    token,
    loading,
    login,
    register,
    logout,
    refreshUser,
  ]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
