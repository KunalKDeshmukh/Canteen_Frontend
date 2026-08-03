import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Wallet, Banknote, CreditCard, Plus, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrdersContext";
import { api, ApiError } from "@/lib/api";
import { loadRazorpay } from "@/lib/razorpay";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  { id: "cod", label: "Pay at Counter", desc: "Cash or UPI when you collect your food", icon: Banknote },
  { id: "upi", label: "UPI", desc: "Pay now via Google Pay, PhonePe, Paytm", icon: Wallet },
  { id: "card", label: "Credit / Debit Card", desc: "Pay now with your card", icon: CreditCard },
];

export function Checkout() {
  const [, setLocation] = useLocation();
  const { cart, totalPrice, totalItems, vendorId, vendorName, clearCart } = useCart();
  const { user, isAuthenticated, addAddress } = useAuth();
  const { placeOrder } = useOrders();
  const { toast } = useToast();

  const [selectedAddressId, setSelectedAddressId] = useState(user?.addresses[0]?.id || "");
  const [payment, setPayment] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [payStage, setPayStage] = useState<"idle" | "processing" | "verifying" | "done">("idle");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: "", details: "" });

  if (cart.length === 0) {
    setLocation("/cart");
    return null;
  }

  const gst = Math.round(totalPrice * 0.05);
  const grandTotal = totalPrice + gst;

  const addresses = user?.addresses || [];
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);

  function handleAddAddress() {
    if (!newAddress.label || !newAddress.details) return;
    addAddress(newAddress);
    setNewAddress({ label: "", details: "" });
    setShowAddForm(false);
  }

  async function handlePlaceOrder() {
    if (!isAuthenticated) {
      setLocation("/login");
      return;
    }
    const addressText = selectedAddress
      ? `${selectedAddress.label} — ${selectedAddress.details}`
      : "Campus Pickup Counter";

    setPlacing(true);

    try {
      // Online methods go through the real Razorpay Checkout widget first.
      if (payment !== "cod") {
        setPayStage("processing");
        const order = await api.post<{
          paymentId: string;
          gatewayOrderId: string;
          amount: number;
          currency: string;
          keyId: string;
        }>("/api/payments/create-order", { amount: grandTotal, method: payment.toUpperCase() });

        const Razorpay = await loadRazorpay();

        await new Promise<void>((resolve, reject) => {
          const rzp = new Razorpay({
            key: order.keyId,
            amount: Math.round(order.amount * 100),
            currency: order.currency || "INR",
            name: "CanteenHub",
            description: `Order from ${vendorName}`,
            order_id: order.gatewayOrderId,
            prefill: {
              name: user?.name,
              email: user?.email,
              contact: user?.phone,
            },
            theme: { color: "#f97316" },
            handler: (response) => {
              setPayStage("verifying");
              api
                .post("/api/payments/verify", {
                  gatewayOrderId: response.razorpay_order_id,
                  gatewayPaymentId: response.razorpay_payment_id,
                  signature: response.razorpay_signature,
                })
                .then(() => {
                  setPayStage("done");
                  resolve();
                })
                .catch(reject);
            },
            modal: {
              ondismiss: () => reject(new ApiError("Payment was cancelled.", 0)),
            },
          });
          rzp.open();
        });
      }

      const placed = await placeOrder({
        vendorId: vendorId!,
        vendorName: vendorName!,
        items: cart,
        subtotal: totalPrice,
        gst,
        deliveryFee: 0,
        total: grandTotal,
        address: addressText,
        paymentMethod: paymentMethods.find((p) => p.id === payment)?.label || "Pay at Counter",
      });
      clearCart();
      setLocation(`/track/${placed.id}`);
    } catch (err) {
      toast({
        title: "Payment failed",
        description: err instanceof ApiError ? err.message : "Something went wrong while processing payment.",
        variant: "destructive",
      });
      setPayStage("idle");
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="min-h-screen bg-background py-6 px-4">
      <div className="container mx-auto max-w-lg">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 mb-5">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="font-display text-xl sm:text-2xl font-semibold">Checkout</h1>
          </div>

          {!isAuthenticated && (
            <div className="rounded-xl bg-primary/8 border border-primary/20 px-4 py-3 text-sm mb-5">
              Please{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                sign in
              </Link>{" "}
              to save your address and place the order.
            </div>
          )}

          {/* Delivery address */}
          <div className="rounded-2xl border bg-card shadow-sm p-4 sm:p-5 mb-5">
            <h2 className="font-display font-semibold mb-3 text-sm sm:text-base flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Delivery Address
            </h2>
            <div className="space-y-2">
              {addresses.map((addr) => (
                <button
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`w-full text-left rounded-xl border px-3.5 py-3 transition-colors ${
                    selectedAddressId === addr.id ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  data-testid={`button-address-${addr.id}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm">{addr.label}</span>
                    {selectedAddressId === addr.id && <Check className="h-4 w-4 text-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{addr.details}</p>
                </button>
              ))}
              {addresses.length === 0 && !showAddForm && (
                <p className="text-sm text-muted-foreground">No saved addresses yet — you can collect at the counter or add one below.</p>
              )}
            </div>

            {showAddForm ? (
              <div className="mt-3 space-y-2 rounded-xl border p-3">
                <input
                  className="w-full rounded-md border px-3 py-2 text-sm bg-background"
                  placeholder="Label (e.g. Hostel Room)"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress((a) => ({ ...a, label: e.target.value }))}
                  data-testid="input-address-label"
                />
                <input
                  className="w-full rounded-md border px-3 py-2 text-sm bg-background"
                  placeholder="Full details"
                  value={newAddress.details}
                  onChange={(e) => setNewAddress((a) => ({ ...a, details: e.target.value }))}
                  data-testid="input-address-details"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleAddAddress} data-testid="button-save-address">Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setShowAddForm(false)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <Button variant="outline" size="sm" className="mt-3 gap-1.5" onClick={() => setShowAddForm(true)} data-testid="button-add-address">
                <Plus className="h-3.5 w-3.5" /> Add New Address
              </Button>
            )}
          </div>

          {/* Payment method */}
          <div className="rounded-2xl border bg-card shadow-sm p-4 sm:p-5 mb-5">
            <h2 className="font-display font-semibold mb-3 text-sm sm:text-base">Payment Method</h2>
            <div className="space-y-2">
              {paymentMethods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPayment(m.id)}
                  className={`w-full flex items-center gap-3 text-left rounded-xl border px-3.5 py-3 transition-colors ${
                    payment === m.id ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  data-testid={`button-payment-${m.id}`}
                >
                  <m.icon className="h-4 w-4 text-primary shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{m.label}</p>
                    <p className="text-xs text-muted-foreground">{m.desc}</p>
                  </div>
                  {payment === m.id && <Check className="h-4 w-4 text-primary shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Order summary */}
          <div className="rounded-2xl border bg-card shadow-sm p-4 sm:p-5 mb-5">
            <h2 className="font-display font-semibold mb-3 text-sm sm:text-base">
              Order from {vendorName}
            </h2>
            <div className="space-y-1.5 text-sm mb-3">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-muted-foreground">
                  <span>{item.quantity} × {item.name}</span>
                  <span className="font-mono">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <Separator className="mb-3" />
            <div className="space-y-2 text-sm font-mono">
              <div className="flex justify-between">
                <span className="font-sans text-muted-foreground">Item Total</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-muted-foreground">GST (5%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="border-t border-dashed border-border my-2" />
              <div className="flex justify-between font-sans font-bold text-sm sm:text-base">
                <span>Total</span>
                <span className="font-mono text-primary" data-testid="text-checkout-total">₹{grandTotal}</span>
              </div>
            </div>
          </div>

          <Button
            className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold"
            onClick={handlePlaceOrder}
            disabled={placing}
            data-testid="button-confirm-order"
          >
            {placing ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                {payStage === "processing" && "Contacting payment gateway..."}
                {payStage === "verifying" && "Verifying payment..."}
                {(payStage === "done" || payStage === "idle") && "Placing order..."}
              </span>
            ) : (
              <>Place Order — <span className="font-mono ml-1">₹{grandTotal}</span></>
            )}
          </Button>
          {payment !== "cod" && (
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-2">
              <ShieldCheck className="h-3.5 w-3.5" /> Secured by Razorpay
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
