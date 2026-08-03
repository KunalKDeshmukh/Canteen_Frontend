import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api } from "@/lib/api";
import { useStaffAuth } from "@/context/StaffAuthContext";

export type Employee = {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  vendorId: string;
  vendorName: string;
  joinedAt: number;
  addedBy: string; // email of admin/canteen manager who added this employee
};

export type NewEmployeeInput = {
  name: string;
  email: string;
  phone: string;
  designation: string;
  vendorId: string;
  vendorName: string;
  addedBy: string;
};

interface EmployeesContextType {
  employees: Employee[];
  addEmployee: (data: NewEmployeeInput) => Promise<Employee>;
  removeEmployee: (id: string) => void;
  getEmployeesByVendor: (vendorId: string) => Employee[];
}

const EmployeesContext = createContext<EmployeesContextType | undefined>(undefined);

function normalize(raw: any): Employee {
  return {
    id: raw.id,
    name: raw.name,
    email: raw.email,
    phone: raw.phone ?? "",
    designation: raw.designation ?? "",
    vendorId: raw.vendorId,
    vendorName: raw.vendorName,
    joinedAt: raw.joinedAt ? new Date(raw.joinedAt).getTime() : Date.now(),
    addedBy: raw.addedBy ?? "",
  };
}

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const { isStaffAuthenticated } = useStaffAuth();
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Staff dashboards are the only place this data is used, so we load the
  // whole set once a manager/admin is signed in and keep it in the database.
  useEffect(() => {
    if (!isStaffAuthenticated) {
      setEmployees([]);
      return;
    }
    api
      .get<any[]>("/api/employees", "staff")
      .then((raw) => setEmployees(raw.map(normalize)))
      .catch(() => {
        // keep whatever was already shown
      });
  }, [isStaffAuthenticated]);

  const addEmployee: EmployeesContextType["addEmployee"] = async (data) => {
    const raw = await api.post<any>("/api/employees", data, "staff");
    const employee = normalize(raw);
    setEmployees((prev) => [employee, ...prev]);
    return employee;
  };

  const removeEmployee = (id: string) => {
    const removed = employees.find((e) => e.id === id);
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    api.delete(`/api/employees/${id}`, "staff").catch(() => {
      if (removed) setEmployees((prev) => [removed, ...prev]);
    });
  };

  const getEmployeesByVendor = (vendorId: string) => employees.filter((e) => e.vendorId === vendorId);

  return (
    <EmployeesContext.Provider value={{ employees, addEmployee, removeEmployee, getEmployeesByVendor }}>
      {children}
    </EmployeesContext.Provider>
  );
}

export function useEmployees() {
  const context = useContext(EmployeesContext);
  if (context === undefined) throw new Error("useEmployees must be used within an EmployeesProvider");
  return context;
}
