import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("shopease_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("shopease_token");
    if (!token) return setLoading(false);

    api.get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => logout())
      .finally(() => setLoading(false));
  }, []);

  async function login(values) {
    const { data } = await api.post("/auth/login", values);
    localStorage.setItem("shopease_token", data.token);
    localStorage.setItem("shopease_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  async function register(values) {
    const { data } = await api.post("/auth/register", values);
    localStorage.setItem("shopease_token", data.token);
    localStorage.setItem("shopease_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("shopease_token");
    localStorage.removeItem("shopease_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
