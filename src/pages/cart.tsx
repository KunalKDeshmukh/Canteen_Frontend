import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";

export function Cart() {
  const [, setLocation] = useLocation();
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems, vendorName, vendorId } = useCart();

  function handleCheckout() {
    setLocation("/checkout");
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center px-4 text-center gap-5">
        <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-muted flex items-center justify-center">
          <ShoppingBag className="h-8 w-8 sm:h-10 sm:w-10 text-muted-foreground" />
        </div>
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold">Your cart is empty</h2>
          <p className="text-muted-foreground mt-2 text-sm">Add items from a canteen to place an order.</p>
        </div>
        <Link href="/restaurants">
          <Button className="gap-2" data-testid="button-browse-menu">
            <ArrowLeft className="h-4 w-4" />
            Browse Canteens
          </Button>
        </Link>
      </div>
    );
  }

  const gst = Math.round(totalPrice * 0.05);
  const deliveryFee = 0;
  const grandTotal = totalPrice + gst + deliveryFee;

  return (
    <div className="min-h-screen bg-background py-6 px-4">
      <div className="container mx-auto max-w-lg">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>

          {/* Header */}
          <div className="flex items-center gap-2 mb-5">
            <Link href={vendorId ? `/restaurant/${vendorId}` : "/restaurants"}>
              <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-semibold leading-tight">Your Cart</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {totalItems} item{totalItems !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {vendorName && (
            <div className="flex items-center gap-2 rounded-xl bg-primary/8 border border-primary/20 px-4 py-2.5 mb-4 text-sm">
              <Store className="h-4 w-4 text-primary shrink-0" />
              <span className="text-muted-foreground">Ordering from</span>
              <Link href={`/restaurant/${vendorId}`} className="font-semibold text-primary hover:underline" data-testid="link-cart-vendor">
                {vendorName}
              </Link>
            </div>
          )}

          {/* Cart items */}
          <div className="rounded-2xl border bg-card shadow-sm overflow-hidden mb-5">
            <AnimatePresence>
              {cart.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2, delay: i * 0.04 }}
                >
                  <div className="px-4 py-3 sm:px-5 sm:py-4" data-testid={`row-cart-${item.id}`}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0 flex items-start gap-2">
                        {item.veg !== undefined && (
                          <span className={`mt-1 h-3.5 w-3.5 rounded-sm border-2 flex items-center justify-center shrink-0 ${item.veg ? "border-brand-green" : "border-destructive"}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${item.veg ? "bg-brand-green" : "bg-destructive"}`} />
                          </span>
                        )}
                        <div>
                          <p className="font-semibold text-sm leading-snug" data-testid={`text-item-name-${item.id}`}>
                            {item.name}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground mt-0.5">₹{item.price} each</p>
                        </div>
                      </div>
                      <button
                        className="text-muted-foreground hover:text-destructive transition-colors shrink-0 mt-0.5"
                        onClick={() => removeFromCart(item.id)}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)} data-testid={`button-decrease-${item.id}`}>
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-7 text-center text-sm font-semibold" data-testid={`text-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <Button size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)} data-testid={`button-increase-${item.id}`}>
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="font-mono font-bold text-sm" data-testid={`text-subtotal-${item.id}`}>
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                  {i < cart.length - 1 && <Separator />}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order summary */}
          <div className="rounded-2xl border bg-card shadow-sm p-4 sm:p-5 mb-5">
            <h2 className="font-display font-semibold mb-3 text-sm sm:text-base">Bill Details</h2>
            <div className="space-y-2 text-sm font-mono">
              <div className="flex justify-between">
                <span className="font-sans text-muted-foreground">Item Total ({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
                <span data-testid="text-subtotal">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-muted-foreground">GST (5%)</span>
                <span data-testid="text-gst">₹{gst}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-muted-foreground">Delivery Fee</span>
                <span className="text-brand-green" data-testid="text-delivery-fee">FREE</span>
              </div>
              <div className="border-t border-dashed border-border my-2" />
              <div className="flex justify-between font-sans font-bold text-sm sm:text-base">
                <span>To Pay</span>
                <span className="font-mono text-primary" data-testid="text-total">₹{grandTotal}</span>
              </div>
            </div>
          </div>

          {/* Note */}
          <div className="rounded-xl bg-brand-green/8 border border-brand-green/20 px-4 py-3 text-sm text-brand-green mb-5">
            Payment is collected at the counter when you pick up your order.
          </div>

          {/* Checkout */}
          <Button className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold" onClick={handleCheckout} data-testid="button-place-order">
            Proceed to Checkout — <span className="font-mono">₹{grandTotal}</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
