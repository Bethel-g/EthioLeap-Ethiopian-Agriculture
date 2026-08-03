"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  getToken,
  setToken as storeToken,
  setUser as storeUser,
  removeToken,
  getUser,
} from "@/lib/auth";
import api from "@/lib/api";
import { AuthResponseDto } from "@/lib/types";

interface UserData {
  username: string;
  fullName?: string;
  role?: string;
}

interface AuthContextType {
  user: UserData | null;
  isLoading: boolean;
  isAdmin: boolean;
  isLoggedIn: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = getUser();
    const token = getToken();
    if (storedUser && token) {
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const res = await api.post<AuthResponseDto>("/api/Auth/login", {
      username,
      password,
    });

    if (!res.success) {
      throw new Error(res.message || "Invalid username or password");
    }

    if (!res.token) {
      throw new Error("No token received");
    }

    storeToken(res.token);
    const userData: UserData = {
      username: res.username || username,
      fullName: res.fullName,
      role: res.role,
    };
    storeUser(userData);
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    window.location.href = "/";
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAdmin: user?.role === "Admin",
        isLoggedIn: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    return {
      user: null,
      isLoading: false,
      isAdmin: false,
      isLoggedIn: false,
      login: async () => {},
      logout: () => {},
    };
  }
  return context;
}
