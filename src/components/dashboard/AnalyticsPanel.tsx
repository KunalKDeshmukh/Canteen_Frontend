import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { IndianRupee, ShoppingBag, TrendingUp, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api, ApiError } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type DailyPoint = { date: string; revenue: number; orders: number };
type TopItem = { name: string; quantitySold: number; revenue: number };

type Summary = {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  ordersByStatus: Record<string, number>;
  revenueByDay: DailyPoint[];
  topItems: TopItem[];
  revenueByVendor: Record<string, number>;
  vegVsNonVeg: Record<string, number>;
};

const STATUS_COLORS: Record<string, string> = {
  PLACED: "#f59e0b",
  PREPARING: "#3b82f6",
  READY: "#8b5cf6",
  COMPLETED: "#22c55e",
};
const VEG_COLORS = ["#22c55e", "#ef4444"];

/** Pass a vendorId to scope this to a single canteen; omit it for the admin's platform-wide view. */
export function AnalyticsPanel({ vendorId }: { vendorId?: string }) {
  const { toast } = useToast();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const path = vendorId ? `/api/analytics/vendor/${vendorId}` : "/api/analytics/summary";
      const data = await api.get<Summary>(path, "staff");
      setSummary(data);
    } catch (err) {
      toast({
        title: "Couldn't load analytics",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vendorId]);

  if (loading && !summary) {
    return <p className="text-sm text-muted-foreground py-10 text-center">Loading analytics…</p>;
  }
  if (!summary) return null;

  const statusData = Object.entries(summary.ordersByStatus).map(([status, count]) => ({ status, count }));
  const vegData = Object.entries(summary.vegVsNonVeg).map(([key, value]) => ({
    name: key === "veg" ? "Veg" : "Non-Veg",
    value,
  }));

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <Button size="sm" variant="outline" className="gap-1.5" onClick={load} data-testid="button-refresh-analytics">
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card>
          <CardContent className="pt-5 flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <IndianRupee className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold leading-none" data-testid="text-analytics-revenue">
                ₹{summary.totalRevenue.toFixed(0)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Total Revenue</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5 flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <ShoppingBag className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold leading-none" data-testid="text-analytics-orders">
                {summary.totalOrders}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Total Orders</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5 flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold leading-none" data-testid="text-analytics-aov">
                ₹{summary.averageOrderValue.toFixed(0)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Avg Order Value</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Revenue — last 14 days</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Daily revenue and order volume</CardDescription>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={summary.revenueByDay}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(d) => d.slice(5)} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} dot={false} name="Revenue (₹)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Top Selling Items</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            {summary.topItems.length === 0 ? (
              <p className="text-sm text-muted-foreground py-10 text-center">No orders yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.topItems} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis type="number" tick={{ fontSize: 10 }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={110} />
                  <Tooltip />
                  <Bar dataKey="quantitySold" fill="#3b82f6" name="Qty Sold" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Orders by Status</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            {statusData.length === 0 ? (
              <p className="text-sm text-muted-foreground py-10 text-center">No orders yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="status" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" name="Orders" radius={[4, 4, 0, 0]}>
                    {statusData.map((entry, i) => (
                      <Cell key={i} fill={STATUS_COLORS[entry.status] || "#94a3b8"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Veg vs Non-Veg Sales</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Items sold by dietary type (all-time)</CardDescription>
        </CardHeader>
        <CardContent className="h-64">
          {vegData.every((d) => d.value === 0) ? (
            <p className="text-sm text-muted-foreground py-10 text-center">No orders yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={vegData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {vegData.map((_, i) => (
                    <Cell key={i} fill={VEG_COLORS[i % VEG_COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
