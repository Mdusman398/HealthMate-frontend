import { createContext, useContext, useState, useEffect } from "react";
import api from "../API/axiosInstance";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    api.get("/auth/me")
      .then(r => setUser(r.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    try {
      const r = await api.post("/auth/login", { email, password });
      setUser(r.data.user);
      return { success: true };
    } catch(e) { 
      return { success: false, message: e.response?.data?.message || "Login failed" }; 
    }
  };

  const register = async (fullName, email, password) => {
    try {
      await api.post("/auth/register", { fullName, email, password });
      return { success: true };
    } catch(e) { 
      return { success: false, message: e.response?.data?.message || "Registration failed" }; 
    }
  };

  const logout = async () => {
    try { await api.post("/auth/logout"); } catch(_) {}
    setUser(null);
  };


  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-brand-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}