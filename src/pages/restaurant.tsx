import { useState, useEffect } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, MapPin, ShoppingCart, Plus, Minus, Check, Leaf, Heart, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useReviews, Review } from "@/context/ReviewsContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { getVendorById, MenuItem } from "@/data/vendors";
import NotFound from "@/pages/not-found";

function ItemCard({
  item,
  vendorId,
  vendorName,
}: {
  item: MenuItem;
  vendorId: string;
  vendorName: string;
}) {
  const { addToCart, cart, updateQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const cartItem = cart.find((c) => c.id === item.id);
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isWishlisted(item.id);

  function handleAdd() {
    addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, veg: item.veg }, { id: vendorId, name: vendorName });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  function handleWishlist() {
    toggleWishlist({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      veg: item.veg,
      vendorId,
      vendorName,
    });
  }

  return (
    <div className="flex gap-3 sm:gap-4 py-4 border-b last:border-b-0" data-testid={`card-item-${item.id}`}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          <span className={`h-3.5 w-3.5 rounded-sm border-2 flex items-center justify-center shrink-0 ${item.veg ? "border-brand-green" : "border-destructive"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${item.veg ? "bg-brand-green" : "bg-destructive"}`} />
          </span>
          {item.bestseller && (
            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 border-primary/30 text-primary">
              Bestseller
            </Badge>
          )}
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-sm sm:text-base">{item.name}</h3>
          <button
            onClick={handleWishlist}
            className="shrink-0 mt-0.5"
            data-testid={`button-wishlist-item-${item.id}`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
          </button>
        </div>
        <p className="font-mono text-sm font-bold text-foreground mt-0.5">₹{item.price}</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
          <Star className="h-3 w-3 fill-brand-green text-brand-green" />
          {item.rating}
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">{item.desc}</p>
      </div>

      <div className="relative shrink-0 w-24 sm:w-32">
        <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-xl overflow-hidden bg-muted">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[90%]">
          {cartItem && cartItem.quantity > 0 ? (
            <div className="flex items-center justify-between bg-primary text-primary-foreground rounded-lg shadow-md h-8 px-1">
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity - 1)}
                className="h-6 w-6 flex items-center justify-center"
                data-testid={`button-decrease-${item.id}`}
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="text-xs font-bold" data-testid={`text-quantity-${item.id}`}>{cartItem.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity + 1)}
                className="h-6 w-6 flex items-center justify-center"
                data-testid={`button-increase-${item.id}`}
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="w-full h-8 bg-card shadow-md text-xs font-semibold gap-1"
              onClick={handleAdd}
              data-testid={`button-add-${item.id}`}
            >
              {justAdded ? (
                <><Check className="h-3 w-3" /> Added</>
              ) : (
                "ADD"
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewsSection({ vendorId, vendorName }: { vendorId: string; vendorName: string }) {
  const { fetchReviewsForVendor, fetchAverageRating, addReview } = useReviews();
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avg, setAvg] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  function reload() {
    fetchReviewsForVendor(vendorId).then(setReviews).catch(() => setReviews([]));
    fetchAverageRating(vendorId).then(setAvg).catch(() => setAvg(null));
  }

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vendorId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      await addReview({
        vendorId,
        userName: isAuthenticated && user ? user.name : "Anonymous Student",
        rating,
        comment: comment.trim(),
      });
      setComment("");
      setRating(5);
      setShowForm(false);
      setSubmitted(true);
      reload();
      setTimeout(() => setSubmitted(false), 2500);
    } catch (err) {
      toast({
        title: "Couldn't post review",
        description: err instanceof Error ? err.message : "Please sign in and try again.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="mt-8" data-testid="section-reviews">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-primary" /> Ratings &amp; Reviews
          </h2>
          {avg !== null && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Star className="h-3 w-3 fill-brand-green text-brand-green" />
              {avg} average · {reviews.length} review{reviews.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
        <Button size="sm" variant="outline" onClick={() => setShowForm((s) => !s)} data-testid="button-write-review">
          Write a Review
        </Button>
      </div>

      {submitted && (
        <div className="mb-4 rounded-lg bg-brand-green/10 border border-brand-green/30 px-3 py-2 text-xs text-brand-green font-medium">
          Thanks! Your review for {vendorName} has been posted.
        </div>
      )}

      {showForm && (
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-5 rounded-2xl border bg-card p-4 overflow-hidden"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Your Rating</p>
          <div className="flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRating(r)}
                data-testid={`button-rate-${r}`}
              >
                <Star className={`h-5 w-5 ${r <= rating ? "fill-brand-green text-brand-green" : "text-muted-foreground"}`} />
              </button>
            ))}
          </div>
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={`Share your experience with ${vendorName}...`}
            className="mb-3"
            rows={3}
            data-testid="textarea-review-comment"
          />
          <Button type="submit" size="sm" data-testid="button-submit-review">
            Submit Review
          </Button>
        </motion.form>
      )}

      {reviews.length === 0 ? (
        <p className="text-sm text-muted-foreground">No reviews yet — be the first to share your thoughts!</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-xl border bg-card p-3.5" data-testid={`review-${r.id}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">{r.userName}</p>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className={`h-3 w-3 ${i <= r.rating ? "fill-brand-green text-brand-green" : "text-muted"}`} />
                  ))}
                </div>
              </div>
              {r.itemName && <p className="text-[11px] text-primary mt-0.5">on {r.itemName}</p>}
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Restaurant() {
  const { id } = useParams<{ id: string }>();
  const vendor = id ? getVendorById(id) : undefined;
  const { totalItems, totalPrice, vendorId: cartVendorId } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");

  if (!vendor) return <NotFound />;

  const categories = ["All", ...Array.from(new Set(vendor.items.map((i) => i.category)))];
  const filteredItems =
    activeCategory === "All" ? vendor.items : vendor.items.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Banner */}
      <div className="relative h-44 sm:h-56 overflow-hidden">
        <img src={vendor.banner} alt={vendor.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <Link href="/restaurants">
          <Button size="icon" variant="secondary" className="absolute top-4 left-4 h-9 w-9 shadow-md" data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2" data-testid="text-vendor-name">
            <span>{vendor.logo}</span> {vendor.name}
          </h1>
          <p className="text-sm text-white/85 mt-1">{vendor.tagline}</p>
        </div>
      </div>

      <div className="container mx-auto max-w-2xl px-4">
        {/* Info strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border bg-card shadow-sm -mt-6 relative z-10 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="flex items-center gap-1 font-semibold bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-md">
              <Star className="h-3.5 w-3.5 fill-brand-green text-brand-green" />
              {vendor.rating} ({vendor.ratingCount}+)
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" /> {vendor.deliveryTime} mins
            </span>
            <span className="text-muted-foreground">₹{vendor.costForTwo} for two</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
            <MapPin className="h-3.5 w-3.5 shrink-0" /> {vendor.location}
          </div>
          {vendor.offer && (
            <div className="mt-3 rounded-lg bg-primary/8 border border-primary/20 px-3 py-2 text-xs sm:text-sm text-primary font-medium">
              🎉 {vendor.offer}
            </div>
          )}
          {cartVendorId && cartVendorId !== vendor.id && (
            <div className="mt-3 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
              Note: adding items here will replace your current cart from another canteen.
            </div>
          )}
        </motion.div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 my-5 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all shrink-0 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50"
              }`}
              data-testid={`button-category-${cat.toLowerCase().replace(/\s/g, "-")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu list */}
        <div className="rounded-2xl border bg-card shadow-sm px-4 sm:px-5 divide-y">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} vendorId={vendor.id} vendorName={vendor.name} />
          ))}
        </div>

        <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground mt-6">
          <Leaf className="h-3.5 w-3.5 text-brand-green" /> Prepared fresh daily on campus
        </div>

        <ReviewsSection vendorId={vendor.id} vendorName={vendor.name} />
      </div>

      {/* Sticky cart bar */}
      {totalItems > 0 && cartVendorId === vendor.id && (
        <motion.div
          className="fixed bottom-4 left-0 right-0 flex justify-center px-4 z-50"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link href="/cart" className="w-full max-w-sm sm:max-w-xs">
            <Button size="lg" className="w-full shadow-xl gap-3 font-semibold" data-testid="button-view-cart">
              <ShoppingCart className="h-5 w-5" />
              View Cart · ₹{totalPrice}
              <span className="bg-primary-foreground/20 text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold">
                {totalItems}
              </span>
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
