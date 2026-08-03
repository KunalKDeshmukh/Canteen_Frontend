import type { Order } from "@/context/OrdersContext";

/** Returns true if the given timestamp falls on the same calendar day as `dateStr` (YYYY-MM-DD). */
export function isSameDay(timestamp: number, dateStr: string): boolean {
  const d = new Date(timestamp);
  const local = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return local === dateStr;
}

export function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function filterOrdersForReport(orders: Order[], dateStr: string, vendorId?: string): Order[] {
  return orders.filter((o) => isSameDay(o.placedAt, dateStr) && (!vendorId || o.vendorId === vendorId));
}

export type ItemSalesRow = {
  name: string;
  vendorName: string;
  qty: number;
  revenue: number;
};

export function summarizeItemSales(orders: Order[]): ItemSalesRow[] {
  const map = new Map<string, ItemSalesRow>();
  for (const order of orders) {
    for (const item of order.items) {
      const key = `${order.vendorId}::${item.name}`;
      const existing = map.get(key);
      const lineRevenue = item.price * item.quantity;
      if (existing) {
        existing.qty += item.quantity;
        existing.revenue += lineRevenue;
      } else {
        map.set(key, {
          name: item.name,
          vendorName: order.vendorName,
          qty: item.quantity,
          revenue: lineRevenue,
        });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue);
}

function csvEscape(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Downloads a daily sell report as CSV: one row per order, plus an item-wise summary section. */
export function downloadDailySalesReport(orders: Order[], dateStr: string, scopeLabel: string) {
  const rows: (string | number)[][] = [];
  rows.push([`Daily Sales Report - ${scopeLabel}`]);
  rows.push([`Date: ${dateStr}`]);
  rows.push([]);

  rows.push(["Order ID", "Token", "Canteen", "Items", "Payment Method", "Subtotal", "GST", "Delivery Fee", "Total", "Status", "Time"]);
  let totalRevenue = 0;
  for (const o of orders) {
    totalRevenue += o.total;
    const itemsStr = o.items.map((i) => `${i.name} x${i.quantity}`).join("; ");
    rows.push([
      o.id,
      o.token,
      o.vendorName,
      itemsStr,
      o.paymentMethod,
      o.subtotal.toFixed(2),
      o.gst.toFixed(2),
      o.deliveryFee.toFixed(2),
      o.total.toFixed(2),
      o.status,
      new Date(o.placedAt).toLocaleTimeString(),
    ]);
  }

  rows.push([]);
  rows.push(["Total Orders", orders.length]);
  rows.push(["Total Revenue", totalRevenue.toFixed(2)]);
  rows.push([]);

  rows.push(["Item-wise Summary"]);
  rows.push(["Item", "Canteen", "Qty Sold", "Revenue"]);
  for (const row of summarizeItemSales(orders)) {
    rows.push([row.name, row.vendorName, row.qty, row.revenue.toFixed(2)]);
  }

  const safeScope = scopeLabel.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  downloadCsv(`daily-sales-report_${safeScope}_${dateStr}.csv`, rows);
}
