import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("solecraft_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  const login = (email, password) => {
    if (!email || !password) {
      throw new Error("Please enter both email and password.");
    }

    // Frontend-only demo auth: accept any non-empty credentials
    const newUser = { email };
    setUser(newUser);
    try {
      localStorage.setItem("solecraft_user", JSON.stringify(newUser));
    } catch {
      // ignore storage errors
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("solecraft_user");
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    // keep localStorage in sync if user changes some other way
    try {
      if (user) {
        localStorage.setItem("solecraft_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("solecraft_user");
      }
    } catch {
      // ignore
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};


