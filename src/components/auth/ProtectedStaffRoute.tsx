import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import { useStaffAuth, StaffRole } from "@/context/StaffAuthContext";

export function ProtectedStaffRoute({ role, children }: { role: StaffRole; children: ReactNode }) {
  const { staff } = useStaffAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!staff || staff.role !== role) {
      setLocation("/staff-login");
    }
  }, [staff, role, setLocation]);

  if (!staff || staff.role !== role) return null;

  return <>{children}</>;
}
