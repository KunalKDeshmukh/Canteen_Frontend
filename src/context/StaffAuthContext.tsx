import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api, setStaffToken, getStaffToken } from "@/lib/api";

export type StaffRole = "admin" | "canteen";

export type StaffUser = {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  phone?: string;
  photoUrl?: string;
  /** Only present for role === "canteen" — which canteen this manager runs */
  vendorId?: string;
  vendorName?: string;
};

interface StaffAuthContextType {
  staff: StaffUser | null;
  isStaffAuthenticated: boolean;
  staffLogin: (email: string, password: string, role: StaffRole) => Promise<StaffUser>;
  staffLogout: () => void;
  updateStaffProfile: (data: { name?: string; phone?: string; photoUrl?: string }) => Promise<void>;
  deleteStaffAccount: () => Promise<void>;
}

const StaffAuthContext = createContext<StaffAuthContextType | undefined>(undefined);
const STORAGE_KEY = "canteenhub_staff_session";

function normalizeStaff(raw: any): StaffUser {
  return {
    id: String(raw.id),
    name: raw.name,
    email: raw.email,
    role: raw.role,
    phone: raw.phone ?? undefined,
    photoUrl: raw.photoUrl ?? undefined,
    vendorId: raw.vendorId != null ? String(raw.vendorId) : undefined,
    vendorName: raw.vendorName ?? undefined,
  };
}

export function StaffAuthProvider({ children }: { children: ReactNode }) {
  const [staff, setStaff] = useState<StaffUser | null>(null);

  // Restore the last logged-in staff user from localStorage so a page
  // refresh doesn't sign them out. The JWT is sent on every request via
  // lib/api.ts, so the backend still rejects it once it actually expires;
  // /api/staff/me is used by updateStaffProfile/deleteStaffAccount to keep
  // this local copy in sync with the database.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const token = getStaffToken();
      if (raw && token) setStaff(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (staff) localStorage.setItem(STORAGE_KEY, JSON.stringify(staff));
    else localStorage.removeItem(STORAGE_KEY);
  }, [staff]);

  const staffLogin: StaffAuthContextType["staffLogin"] = async (email, password, role) => {
    const res = await api.post<{ token: string; user: any }>(
      "/api/staff/login",
      { email, password, role },
      "none"
    );
    setStaffToken(res.token);
    const user = normalizeStaff(res.user);
    setStaff(user);
    return user;
  };

  const staffLogout = () => {
    setStaffToken(null);
    setStaff(null);
  };

  const updateStaffProfile: StaffAuthContextType["updateStaffProfile"] = async (data) => {
    const raw = await api.put<any>("/api/staff/profile", data, "staff");
    setStaff(normalizeStaff(raw));
  };

  const deleteStaffAccount = async () => {
    await api.delete<void>("/api/staff/account", "staff");
    setStaffToken(null);
    setStaff(null);
  };

  return (
    <StaffAuthContext.Provider
      value={{
        staff,
        isStaffAuthenticated: !!staff,
        staffLogin,
        staffLogout,
        updateStaffProfile,
        deleteStaffAccount,
      }}
    >
      {children}
    </StaffAuthContext.Provider>
  );
}

export function useStaffAuth() {
  const context = useContext(StaffAuthContext);
  if (context === undefined) throw new Error("useStaffAuth must be used within a StaffAuthProvider");
  return context;
}
