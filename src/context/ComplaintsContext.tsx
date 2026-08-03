import { createContext, useContext, ReactNode } from "react";
import { api } from "@/lib/api";

export type ComplaintStatus = "open" | "in-progress" | "resolved";

export type Complaint = {
  id: string;
  name: string;
  email: string;
  category: string;
  orderId?: string;
  description: string;
  status: ComplaintStatus;
  createdAt: number;
};

interface ComplaintsContextType {
  raiseComplaint: (data: {
    name: string;
    email: string;
    category: string;
    orderId?: string;
    description: string;
  }) => Promise<Complaint>;
  fetchComplaint: (id: string) => Promise<Complaint>;
}

const ComplaintsContext = createContext<ComplaintsContextType | undefined>(undefined);

const BACKEND_TO_UI_STATUS: Record<string, ComplaintStatus> = {
  OPEN: "open",
  IN_PROGRESS: "in-progress",
  RESOLVED: "resolved",
};

function normalize(raw: any): Complaint {
  return {
    id: raw.id,
    name: raw.name,
    email: raw.email,
    category: raw.category,
    orderId: raw.orderId ?? undefined,
    description: raw.description,
    status: BACKEND_TO_UI_STATUS[raw.status] ?? "open",
    createdAt: raw.createdAt ? new Date(raw.createdAt).getTime() : Date.now(),
  };
}

export function ComplaintsProvider({ children }: { children: ReactNode }) {
  const raiseComplaint: ComplaintsContextType["raiseComplaint"] = async (data) => {
    const raw = await api.post<any>("/api/complaints", data, "none");
    return normalize(raw);
  };

  const fetchComplaint: ComplaintsContextType["fetchComplaint"] = async (id) => {
    const raw = await api.get<any>(`/api/complaints/track/${encodeURIComponent(id)}`, "none");
    return normalize(raw);
  };

  return (
    <ComplaintsContext.Provider value={{ raiseComplaint, fetchComplaint }}>
      {children}
    </ComplaintsContext.Provider>
  );
}

export function useComplaints() {
  const context = useContext(ComplaintsContext);
  if (context === undefined) throw new Error("useComplaints must be used within a ComplaintsProvider");
  return context;
}
