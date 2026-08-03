import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="border-b bg-gradient-to-r from-primary/10 to-brand-green/10 py-8 sm:py-10 px-4">
        <div className="container mx-auto max-w-4xl">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2 flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 fill-primary" /> Saved for later
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold">My Wishlist</h1>
          <p className="text-muted-foreground mt-1.5 text-sm sm:text-base">
            Dishes you've favorited across every canteen — one tap to add to cart.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-8">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">💔</p>
            <p className="font-medium">Your wishlist is empty</p>
            <p className="text-sm text-muted-foreground mt-1 mb-5">
              Tap the heart icon on any dish to save it here.
            </p>
            <Link href="/menu">
              <Button data-testid="button-browse-dishes-wishlist">Browse Dishes</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="rounded-2xl border bg-card shadow-sm overflow-hidden flex flex-col"
                data-testid={`card-wishlist-${item.id}`}
              >
                <div className="relative h-28 sm:h-32 shrink-0 overflow-hidden bg-muted">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  )}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-card/90 flex items-center justify-center text-destructive shadow"
                    data-testid={`button-remove-wishlist-${item.id}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="p-3 flex flex-col gap-1.5 flex-1">
                  <h3 className="font-display font-semibold text-xs sm:text-sm leading-snug line-clamp-1">
                    {item.name}
                  </h3>
                  <Link href={`/restaurant/${item.vendorId}`} className="text-[10px] sm:text-xs text-primary hover:underline w-fit">
                    {item.vendorName}
                  </Link>
                  <div className="flex items-center justify-between mt-auto gap-1">
                    <span className="font-mono text-sm font-bold text-primary">₹{item.price}</span>
                    <Button
                      size="sm"
                      className="h-7 px-2 text-[11px] gap-1"
                      onClick={() => addToCart(item, { id: item.vendorId, name: item.vendorName })}
                      data-testid={`button-add-wishlist-${item.id}`}
                    >
                      <ShoppingCart className="h-3 w-3" /> Add
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
