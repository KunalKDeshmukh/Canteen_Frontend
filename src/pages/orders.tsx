import { Link } from "wouter";
import { motion } from "framer-motion";
import { ClipboardList, ChevronRight, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useOrders, OrderStatus } from "@/context/OrdersContext";

const statusStyles: Record<OrderStatus, string> = {
  placed: "bg-muted text-muted-foreground",
  preparing: "bg-primary/10 text-primary",
  ready: "bg-brand-green/15 text-brand-green",
  completed: "bg-secondary text-secondary-foreground",
};

const statusLabels: Record<OrderStatus, string> = {
  placed: "Order Placed",
  preparing: "Preparing",
  ready: "Ready for Pickup",
  completed: "Completed",
};

export function Orders() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center px-4 text-center gap-5">
        <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-muted flex items-center justify-center">
          <ClipboardList className="h-8 w-8 sm:h-10 sm:w-10 text-muted-foreground" />
        </div>
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold">No orders yet</h2>
          <p className="text-muted-foreground mt-2 text-sm">Your order history will show up here.</p>
        </div>
        <Link href="/restaurants">
          <Button data-testid="button-browse-menu">Browse Canteens</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold mb-6">Your Orders</h1>

        <div className="space-y-4">
          {orders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={`/track/${order.id}`} data-testid={`link-order-${order.id}`}>
                <div className="rounded-2xl border bg-card shadow-sm hover:shadow-md transition-all p-4 sm:p-5 cursor-pointer">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Store className="h-4 w-4 text-primary shrink-0" />
                      <span className="font-display font-semibold text-sm sm:text-base truncate">{order.vendorName}</span>
                    </div>
                    <Badge className={`${statusStyles[order.status]} border-none text-[10px] sm:text-xs shrink-0`}>
                      {statusLabels[order.status]}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {new Date(order.placedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · Token {order.token}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {order.items.map((it) => `${it.quantity}× ${it.name}`).join(", ")}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-mono font-bold text-sm" data-testid={`text-order-total-${order.id}`}>₹{order.total}</span>
                    <span className="flex items-center gap-1 text-xs text-primary font-medium">
                      Track order <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
