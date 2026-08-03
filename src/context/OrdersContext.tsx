import { createContext, useContext, useState, ReactNode, useEffect, useRef } from "react";
import { CartItem } from "@/context/CartContext";
import { useNotifications } from "@/context/NotificationsContext";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

export type OrderStatus = "placed" | "preparing" | "ready" | "completed";

export type Order = {
  id: string;
  token: string;
  vendorId: string;
  vendorName: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  deliveryFee: number;
  total: number;
  address: string;
  paymentMethod: string;
  status: OrderStatus;
  placedAt: number;
};

interface OrdersContextType {
  orders: Order[];
  placeOrder: (data: {
    vendorId: string;
    vendorName: string;
    items: CartItem[];
    subtotal: number;
    gst: number;
    deliveryFee: number;
    total: number;
    address: string;
    paymentMethod: string;
  }) => Promise<Order>;
  getOrder: (id: string) => Order | undefined;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

const STATUS_FLOW: OrderStatus[] = ["placed", "preparing", "ready", "completed"];
// how long (ms) each status stays active before advancing, for demo purposes.
// NOTE: this only animates the status in this browser tab — real status
// changes come from the canteen/admin dashboard, which persists them to MySQL
// via PATCH /api/orders/{id}/status.
const STATUS_DURATIONS = [6000, 8000, 10000];

const STATUS_MESSAGES: Record<OrderStatus, string> = {
  placed: "Your order has been placed successfully.",
  preparing: "The canteen has started preparing your order.",
  ready: "Your order is ready for pickup — head to the counter!",
  completed: "Order completed. Enjoy your meal!",
};

export function normalizeOrder(raw: any): Order {
  return {
    id: raw.id,
    token: raw.token,
    vendorId: raw.vendorId,
    vendorName: raw.vendorName,
    items: (raw.items ?? []).map((it: any) => ({
      id: it.menuItemId,
      name: it.name,
      price: it.price,
      quantity: it.quantity,
      image: it.image ?? undefined,
      veg: !!it.veg,
    })),
    subtotal: raw.subtotal,
    gst: raw.gst,
    deliveryFee: raw.deliveryFee,
    total: raw.total,
    address: raw.address,
    paymentMethod: raw.paymentMethod,
    status: (raw.status ?? "PLACED").toLowerCase(),
    placedAt: raw.placedAt ? new Date(raw.placedAt).getTime() : Date.now(),
  };
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const { addNotification, refresh } = useNotifications();

  // The database is the source of truth for a signed-in customer's orders.
  useEffect(() => {
    if (!isAuthenticated) {
      setOrders([]);
      return;
    }
    api
      .get<any[]>("/api/orders")
      .then((raw) => setOrders(raw.map(normalizeOrder)))
      .catch((err) => {
        console.error("Failed to load customer orders:", err);
      });
  }, [isAuthenticated]);

  function scheduleNext(orderId: string, currentStatus: OrderStatus) {
    const idx = STATUS_FLOW.indexOf(currentStatus);
    if (idx === -1 || idx >= STATUS_FLOW.length - 1) return;
    if (timers.current[orderId]) clearTimeout(timers.current[orderId]);
    timers.current[orderId] = setTimeout(() => {
      const nextStatus = STATUS_FLOW[idx + 1];
      setOrders((prev) => {
        const order = prev.find((o) => o.id === orderId);
        if (order) {
          addNotification({
            title: `Order ${order.token} · ${nextStatus[0].toUpperCase()}${nextStatus.slice(1)}`,
            message: STATUS_MESSAGES[nextStatus],
            link: `/track/${order.id}`,
          });
        }
        return prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o));
      });
      scheduleNext(orderId, nextStatus);
    }, STATUS_DURATIONS[idx]);
  }

  const placeOrder: OrdersContextType["placeOrder"] = async (data) => {
    const raw = await api.post<any>("/api/orders", {
      vendorId: data.vendorId,
      vendorName: data.vendorName,
      items: data.items.map((it) => ({
        id: it.id,
        name: it.name,
        price: it.price,
        quantity: it.quantity,
        image: it.image,
        veg: !!it.veg,
      })),
      subtotal: data.subtotal,
      gst: data.gst,
      deliveryFee: data.deliveryFee,
      total: data.total,
      address: data.address,
      paymentMethod: data.paymentMethod,
    });

    const order = normalizeOrder(raw);
    setOrders((prev) => [order, ...prev]);
    // The backend already created a "placed" notification row when it saved
    // the order, so just pull the fresh list instead of duplicating it locally.
    refresh();
    scheduleNext(order.id, "placed");
    return order;
  };

  const getOrder = (id: string) => orders.find((o) => o.id === id);

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, getOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (context === undefined) throw new Error("useOrders must be used within an OrdersProvider");
  return context;
}
