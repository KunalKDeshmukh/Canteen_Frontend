import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, ChefHat, Bell, PartyPopper, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrders, OrderStatus } from "@/context/OrdersContext";
import NotFound from "@/pages/not-found";

const steps: { key: OrderStatus; label: string; desc: string; icon: typeof ChefHat }[] = [
  { key: "placed", label: "Order Placed", desc: "Your order has been sent to the canteen", icon: CheckCircle2 },
  { key: "preparing", label: "Preparing", desc: "The chefs are cooking up your order", icon: ChefHat },
  { key: "ready", label: "Ready for Pickup", desc: "Head to the counter to collect it", icon: Bell },
  { key: "completed", label: "Collected", desc: "Enjoy your meal!", icon: PartyPopper },
];

export function TrackOrder() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrders();
  const order = id ? getOrder(id) : undefined;

  if (!order) return <NotFound />;

  const currentIndex = steps.findIndex((s) => s.key === order.status);

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-lg">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/orders">
            <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-semibold">Track Order</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">{order.vendorName}</p>
          </div>
        </div>

        {/* Token */}
        <motion.div
          className="mx-auto mb-8 w-44 sm:w-52"
          initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: "spring", stiffness: 150, damping: 16 }}
        >
          <div className="token-ring aspect-square w-full p-3 shadow-xl">
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-full border border-dashed border-primary/30 bg-card text-center">
              <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground uppercase">Your Token</span>
              <span className="font-display text-4xl sm:text-5xl font-bold text-primary" data-testid="text-token-number">
                {order.token}
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground uppercase">
                {order.status === "completed" ? "Collected" : "In progress"}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Status stepper */}
        <div className="rounded-2xl border bg-card shadow-sm p-5 sm:p-6 mb-5">
          <div className="space-y-0">
            {steps.map((step, i) => {
              const done = i <= currentIndex;
              const isCurrent = i === currentIndex;
              return (
                <div key={step.key} className="flex gap-4" data-testid={`step-${step.key}`}>
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                      transition={{ repeat: isCurrent ? Infinity : 0, duration: 1.4 }}
                      className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${
                        done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {done ? <step.icon className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                    </motion.div>
                    {i < steps.length - 1 && (
                      <div className={`w-0.5 flex-1 min-h-8 ${i < currentIndex ? "bg-primary" : "bg-border"}`} />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className={`font-semibold text-sm ${done ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order details */}
        <div className="rounded-2xl border bg-card shadow-sm p-4 sm:p-5 mb-5">
          <h2 className="font-display font-semibold mb-3 text-sm sm:text-base">Order Details</h2>
          <div className="space-y-1.5 text-sm mb-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-muted-foreground">
                <span>{item.quantity} × {item.name}</span>
                <span className="font-mono">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-semibold text-sm border-t border-dashed pt-2.5">
            <span>Total Paid</span>
            <span className="font-mono text-primary" data-testid="text-track-total">₹{order.total}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">{order.paymentMethod} · {order.address}</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/restaurants">
            <Button className="w-full" data-testid="button-order-more">Order More Food</Button>
          </Link>
          <Link href="/orders">
            <Button variant="outline" className="w-full" data-testid="button-view-orders">View All Orders</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
