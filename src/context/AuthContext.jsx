import { createContext, useContext, useState } from "react";
import api from "../API/axiosInstance";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("hm_user")); } catch { return null; }
  });

  const login = async (email, password) => {
    try {
      const r = await api.post("/auth/login", { email, password });
      setUser(r.data.user);
      localStorage.setItem("hm_user", JSON.stringify(r.data.user));
      return { success: true };
    } catch(e) { return { success:false, message: e.response?.data?.message || "Login failed" }; }
  };

  const register = async (fullName, email, password) => {
    try {
      await api.post("/auth/register", { fullName, email, password });
      return { success: true };
    } catch(e) { return { success:false, message: e.response?.data?.message || "Registration failed" }; }
  };

  const logout = async () => {
    try { await api.post("/auth/logout"); } catch(_) {}
    setUser(null);
    localStorage.removeItem("hm_user");
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}