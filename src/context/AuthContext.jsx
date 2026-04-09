/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const normalizeRole = (value) => {
  if (!value) return null;

  const normalizedValue = value.toString().trim().toUpperCase();

  if (normalizedValue === "ADMIN") return "admin";
  if (normalizedValue === "ARTIST") return "artist";
  if (normalizedValue === "VISITOR") return "visitor";

  return value.toString().trim().toLowerCase();
};

const getInitialAuthState = () => ({
  token: localStorage.getItem("token"),
  role: normalizeRole(localStorage.getItem("role")),
  user: JSON.parse(localStorage.getItem("user") || "null"),
});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(getInitialAuthState);

  const login = ({ token, role: nextRole, user }) => {
    const normalizedRole = normalizeRole(nextRole);

    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (nextRole) {
      localStorage.setItem("role", nextRole);
    } else {
      localStorage.removeItem("role");
    }

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }

    setAuth({
      token: token || null,
      role: normalizedRole,
      user: user || null,
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    setAuth({
      token: null,
      role: null,
      user: null,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        token: auth.token,
        role: auth.role,
        user: auth.user,
        isAuthenticated: Boolean(auth.token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};