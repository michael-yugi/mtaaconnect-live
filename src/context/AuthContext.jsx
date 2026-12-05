import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mtaaconnect_user')) || null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = Boolean(user);

  function login(userData) {
    setUser(userData);
    localStorage.setItem('mtaaconnect_user', JSON.stringify(userData));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('mtaaconnect_user');
    localStorage.removeItem('mtaaconnect_token');
  }

  // Used by the Profile page to save edits (name, bio, location, phone)
  function updateUser(updates) {
    setUser((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem('mtaaconnect_user', JSON.stringify(next));
      return next;
    });
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
