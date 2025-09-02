import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { AuthUser, AuthResponse } from "@shared/schema";

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const queryClient = useQueryClient();

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    
    if (storedToken) {
      setToken(storedToken);
    }
    
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // Verify token with server when component mounts or token changes
  const { data: verifyData, isLoading } = useQuery({
    queryKey: ['/api/auth/verify'],
    queryFn: async () => {
      if (!token) throw new Error("No token");
      
      const response = await fetch("/api/auth/verify", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error("Token verification failed");
      }
      
      return response.json();
    },
    enabled: !!token,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    onError: () => {
      // Token is invalid, clear auth state
      logout();
    },
    onSuccess: (data) => {
      if (data.user) {
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
    }
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      if (!token) return;
      
      await apiRequest("POST", "/api/auth/logout", {}, {
        Authorization: `Bearer ${token}`
      });
    },
    onSettled: () => {
      // Clear auth state regardless of success/failure
      setToken(null);
      setUser(null);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      queryClient.clear();
    }
  });

  const login = (newToken: string, newUser: AuthUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const logout = () => {
    logoutMutation.mutate();
  };

  const refreshUser = () => {
    if (token) {
      queryClient.invalidateQueries({ queryKey: ['/api/auth/verify'] });
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading: isLoading && !!token,
    isAuthenticated: !!user && !!token,
    login,
    logout,
    refreshUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Hook to get authorization headers for API requests
export function useAuthHeaders() {
  const { token } = useAuth();
  
  return token 
    ? { Authorization: `Bearer ${token}` }
    : {};
}