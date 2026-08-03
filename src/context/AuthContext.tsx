import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api, setUserToken, getUserToken } from "@/lib/api";

export type Address = {
  id: string;
  label: string;
  details: string;
};

export type User = {
  name: string;
  email: string;
  collegeId?: string;
  phone?: string;
  photoUrl?: string;
  addresses: Address[];
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: { name: string; email: string; password: string; collegeId?: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  deleteAccount: () => Promise<void>;
  addAddress: (address: Omit<Address, "id">) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Backend returns ids as numbers (Long). We normalize everything to strings
// so the rest of the app doesn't have to care about the difference.
function normalizeUser(raw: any): User {
  return {
    name: raw.name,
    email: raw.email,
    collegeId: raw.collegeId ?? undefined,
    phone: raw.phone ?? undefined,
    photoUrl: raw.photoUrl ?? undefined,
    addresses: (raw.addresses ?? []).map((a: any) => ({
      id: String(a.id),
      label: a.label,
      details: a.details,
    })),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On first load, if we have a saved token, fetch the current user from /api/auth/me
  useEffect(() => {
    const token = getUserToken();
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get<any>("/api/auth/me")
      .then((raw) => setUser(normalizeUser(raw)))
      .catch(() => {
        // token expired/invalid
        setUserToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post<{ token: string; user: any }>("/api/auth/login", { email, password }, "none");
    setUserToken(res.token);
    setUser(normalizeUser(res.user));
  };

  const signup = async (data: { name: string; email: string; password: string; collegeId?: string }) => {
    const res = await api.post<{ token: string; user: any }>("/api/auth/signup", data, "none");
    setUserToken(res.token);
    setUser(normalizeUser(res.user));
  };

  const logout = () => {
    setUserToken(null);
    setUser(null);
  };

  const updateProfile = async (data: Partial<User>) => {
    const raw = await api.put<any>("/api/auth/profile", {
      name: data.name,
      phone: data.phone,
      collegeId: data.collegeId,
      photoUrl: data.photoUrl,
    });
    setUser(normalizeUser(raw));
  };

  const deleteAccount = async () => {
    await api.delete<void>("/api/auth/account");
    setUserToken(null);
    setUser(null);
  };

  const addAddress = async (address: Omit<Address, "id">) => {
    const raw = await api.post<any>("/api/auth/addresses", address);
    setUser(normalizeUser(raw));
  };

  const removeAddress = async (id: string) => {
    const raw = await api.delete<any>(`/api/auth/addresses/${id}`);
    setUser(normalizeUser(raw));
  };

  // Avoid flashing "logged out" UI while we're still checking the saved token
  if (loading) return null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
        deleteAccount,
        addAddress,
        removeAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
