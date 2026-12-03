import { createContext, useContext, useEffect, useState } from "react";

import { refreshSession } from "../services/auth.service";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  function setSession(session) {
    setAccessToken(session.accessToken);
    setUser(session.user);
  }

  function clearSession() {
    setAccessToken(null);
    setUser(null);
  }

  function updateUser(updatedUser) {
    setUser(updatedUser);
  }

  useEffect(() => {
    async function restoreSession() {
      try {
        const result = await refreshSession();

        // Assumes refreshSession returns:
        // { accessToken, user }
        setSession(result);
      } catch (error) {
        clearSession();
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  const value = {
    accessToken,
    user,
    loading,
    isAuthenticated: Boolean(accessToken && user),
    setSession,
    clearSession,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
