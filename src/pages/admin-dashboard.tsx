import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  LogOut,
  Users,
  Download,
  Store,
  IndianRupee,
  ClipboardList,
  Trash2,
  UserPlus,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { useStaffAuth } from "@/context/StaffAuthContext";
import { useEmployees } from "@/context/EmployeesContext";
import { normalizeOrder, type Order } from "@/context/OrdersContext";
import { api } from "@/lib/api";
import { vendors } from "@/data/vendors";
import { downloadDailySalesReport, filterOrdersForReport, todayStr } from "@/lib/report";
import { useToast } from "@/hooks/use-toast";
import { ProtectedStaffRoute } from "@/components/auth/ProtectedStaffRoute";
import { InventoryPanel } from "@/components/dashboard/InventoryPanel";
import { AnalyticsPanel } from "@/components/dashboard/AnalyticsPanel";
import { StaffProfilePanel } from "@/components/dashboard/StaffProfilePanel";

function AdminDashboardContent() {
  const { staff, staffLogout } = useStaffAuth();
  const [, setLocation] = useLocation();
  const { employees, addEmployee, removeEmployee } = useEmployees();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const { toast } = useToast();

  function loadOrders() {
    setOrdersLoading(true);
    setOrdersError(null);
    api
      .get<any[]>("/api/orders/admin/all", "staff")
      .then((raw) => setOrders(raw.map(normalizeOrder)))
      .catch((err) => {
        const message = err instanceof Error ? err.message : "Please try again.";
        console.error("Failed to load admin orders:", err);
        setOrdersError(message);
        toast({
          title: "Couldn't load orders",
          description: message,
          variant: "destructive",
        });
      })
      .finally(() => setOrdersLoading(false));
  }

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [empName, setEmpName] = useState("");
  const [empEmail, setEmpEmail] = useState("");
  const [empPhone, setEmpPhone] = useState("");
  const [empDesignation, setEmpDesignation] = useState("");
  const [empVendorId, setEmpVendorId] = useState(vendors[0]?.id ?? "");
  const [dialogOpen, setDialogOpen] = useState(false);

  const [reportDate, setReportDate] = useState(todayStr());
  const [reportVendorId, setReportVendorId] = useState<string>("all");

  function handleLogout() {
    staffLogout();
    setLocation("/staff-login");
  }

  async function handleAddEmployee(e: React.FormEvent) {
    e.preventDefault();
    const vendor = vendors.find((v) => v.id === empVendorId);
    if (!vendor || !staff) return;
    try {
      await addEmployee({
        name: empName,
        email: empEmail,
        phone: empPhone,
        designation: empDesignation || "Staff",
        vendorId: vendor.id,
        vendorName: vendor.name,
        addedBy: staff.email,
      });
      toast({ title: "Employee added", description: `${empName} added to ${vendor.name}.` });
      setEmpName("");
      setEmpEmail("");
      setEmpPhone("");
      setEmpDesignation("");
      setDialogOpen(false);
    } catch (err) {
      toast({
        title: "Couldn't add employee",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  const reportOrders = useMemo(
    () => filterOrdersForReport(orders, reportDate, reportVendorId === "all" ? undefined : reportVendorId),
    [orders, reportDate, reportVendorId]
  );
  const reportRevenue = reportOrders.reduce((sum, o) => sum + o.total, 0);

  function handleDownloadReport() {
    const scopeLabel = reportVendorId === "all" ? "All Canteens" : vendors.find((v) => v.id === reportVendorId)?.name ?? "Canteen";
    downloadDailySalesReport(reportOrders, reportDate, scopeLabel);
    toast({ title: "Report downloaded", description: `Daily sales report for ${reportDate} saved.` });
  }

  const todaysOrders = useMemo(() => filterOrdersForReport(orders, todayStr()), [orders]);
  const todaysRevenue = todaysOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="container px-4 md:px-6 py-8 sm:py-10">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-semibold">Admin Dashboard</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">Signed in as {staff?.name} ({staff?.email})</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 w-fit" data-testid="button-admin-logout">
            <LogOut className="h-4 w-4" /> Log Out
          </Button>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Store className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-none">{vendors.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Canteens</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-none">{employees.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Employees</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <ClipboardList className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-none">{todaysOrders.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Orders Today</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <IndianRupee className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-none">₹{todaysRevenue.toFixed(0)}</p>
                <p className="text-xs text-muted-foreground mt-1">Revenue Today</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="employees">
          <TabsList className="mb-4">
            <TabsTrigger value="employees" data-testid="tab-employees">Employees</TabsTrigger>
            <TabsTrigger value="report" data-testid="tab-report">Sales Report</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
            <TabsTrigger value="inventory" data-testid="tab-inventory">Inventory</TabsTrigger>
            <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
          </TabsList>

          {/* Employees tab */}
          <TabsContent value="employees">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-base sm:text-lg">All Employees</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Manage staff across every campus canteen</CardDescription>
                </div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-2" data-testid="button-open-add-employee">
                      <UserPlus className="h-4 w-4" /> Add Employee
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Employee</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddEmployee} className="space-y-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="admin-emp-name">Full Name</Label>
                        <Input id="admin-emp-name" value={empName} onChange={(e) => setEmpName(e.target.value)} required data-testid="input-admin-emp-name" />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="admin-emp-email">Email</Label>
                        <Input id="admin-emp-email" type="email" value={empEmail} onChange={(e) => setEmpEmail(e.target.value)} required data-testid="input-admin-emp-email" />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="admin-emp-phone">Phone</Label>
                        <Input id="admin-emp-phone" value={empPhone} onChange={(e) => setEmpPhone(e.target.value)} required data-testid="input-admin-emp-phone" />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="admin-emp-designation">Designation</Label>
                        <Input id="admin-emp-designation" placeholder="e.g. Cook, Cashier, Helper" value={empDesignation} onChange={(e) => setEmpDesignation(e.target.value)} data-testid="input-admin-emp-designation" />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="admin-emp-vendor">Canteen</Label>
                        <Select value={empVendorId} onValueChange={setEmpVendorId}>
                          <SelectTrigger id="admin-emp-vendor" data-testid="select-admin-emp-vendor">
                            <SelectValue placeholder="Select canteen" />
                          </SelectTrigger>
                          <SelectContent>
                            {vendors.map((v) => (
                              <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <DialogFooter>
                        <Button type="submit" className="w-full" data-testid="button-submit-admin-add-employee">Add Employee</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {employees.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-6 text-center">No employees added yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Designation</TableHead>
                          <TableHead>Canteen</TableHead>
                          <TableHead>Joined</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {employees.map((emp) => (
                          <TableRow key={emp.id} data-testid={`row-employee-${emp.id}`}>
                            <TableCell className="font-medium">{emp.name}</TableCell>
                            <TableCell className="text-xs text-muted-foreground">{emp.email}<br />{emp.phone}</TableCell>
                            <TableCell>{emp.designation}</TableCell>
                            <TableCell><Badge variant="secondary">{emp.vendorName}</Badge></TableCell>
                            <TableCell className="text-xs text-muted-foreground">{new Date(emp.joinedAt).toLocaleDateString()}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive"
                                onClick={() => removeEmployee(emp.id)}
                                data-testid={`button-remove-employee-${emp.id}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Report tab */}
          <TabsContent value="report">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-base sm:text-lg">Daily Sell Report</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Pick a date and canteen, then download the sales report as CSV</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={loadOrders} disabled={ordersLoading} data-testid="button-refresh-admin-orders">
                  <RefreshCw className={`h-3.5 w-3.5 ${ordersLoading ? "animate-spin" : ""}`} /> Refresh
                </Button>
              </CardHeader>
              <CardContent className="space-y-5">
                {ordersError && (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
                    Couldn't load orders: {ordersError}. Make sure the backend is running and try Refresh.
                  </div>
                )}
                <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
                  <div className="space-y-1.5 flex-1">
                    <Label htmlFor="report-date">Date</Label>
                    <Input id="report-date" type="date" value={reportDate} onChange={(e) => setReportDate(e.target.value)} data-testid="input-report-date" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <Label htmlFor="report-vendor">Canteen</Label>
                    <Select value={reportVendorId} onValueChange={setReportVendorId}>
                      <SelectTrigger id="report-vendor" data-testid="select-report-vendor">
                        <SelectValue placeholder="All canteens" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Canteens</SelectItem>
                        {vendors.map((v) => (
                          <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    onClick={handleDownloadReport}
                    className="gap-2"
                    disabled={reportOrders.length === 0}
                    data-testid="button-download-admin-report"
                  >
                    <Download className="h-4 w-4" /> Download CSV
                  </Button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Orders</p>
                    <p className="text-lg font-semibold">{reportOrders.length}</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Revenue</p>
                    <p className="text-lg font-semibold">₹{reportRevenue.toFixed(0)}</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">Avg. Order Value</p>
                    <p className="text-lg font-semibold">
                      ₹{reportOrders.length ? (reportRevenue / reportOrders.length).toFixed(0) : "0"}
                    </p>
                  </div>
                </div>

                {ordersLoading ? (
                  <p className="text-sm text-muted-foreground py-6 text-center">Loading orders…</p>
                ) : reportOrders.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-6 text-center">
                    {ordersError ? "Couldn't load orders — click Refresh to try again." : "No orders found for this selection."}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order ID</TableHead>
                          <TableHead>Canteen</TableHead>
                          <TableHead>Items</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {reportOrders.map((o) => (
                          <TableRow key={o.id}>
                            <TableCell className="font-mono text-xs">{o.id}</TableCell>
                            <TableCell>{o.vendorName}</TableCell>
                            <TableCell className="text-xs">{o.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}</TableCell>
                            <TableCell><Badge variant="outline" className="capitalize">{o.status}</Badge></TableCell>
                            <TableCell className="text-right">₹{o.total.toFixed(0)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics tab */}
          <TabsContent value="analytics">
            <AnalyticsPanel />
          </TabsContent>

          {/* Inventory tab */}
          <TabsContent value="inventory">
            <InventoryPanel />
          </TabsContent>

          {/* Profile tab */}
          <TabsContent value="profile">
            <StaffProfilePanel />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}

export function AdminDashboard() {
  return (
    <ProtectedStaffRoute role="admin">
      <AdminDashboardContent />
    </ProtectedStaffRoute>
  );
}
