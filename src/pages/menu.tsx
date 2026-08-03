import { useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import { motion } from "framer-motion";
import { ShoppingCart, Plus, Minus, Check, Star, SlidersHorizontal, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { getAllItems } from "@/data/vendors";
import { SearchAutocomplete } from "@/components/search/SearchAutocomplete";

const allItems = getAllItems();
const categories = ["All", ...Array.from(new Set(allItems.map((i) => i.category)))];
type FoodFilter = "all" | "veg" | "non-veg";

function DishCard({ item }: { item: (typeof allItems)[0] }) {
  const { addToCart, cart, updateQuantity, vendorId } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const cartItem = cart.find((c) => c.id === item.id);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const lockedToOther = vendorId && vendorId !== item.vendorId && cart.length > 0;
  const wishlisted = isWishlisted(item.id);

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      veg: item.veg,
      vendorId: item.vendorId,
      vendorName: item.vendorName,
    });
  }

  function handleAdd() {
    addToCart(
      { id: item.id, name: item.name, price: item.price, image: item.image, veg: item.veg },
      { id: item.vendorId, name: item.vendorName }
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div
      className="flex flex-col rounded-2xl border bg-card shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden h-full"
      data-testid={`card-dish-${item.id}`}
    >
      <div className="relative h-28 sm:h-32 shrink-0 overflow-hidden bg-gradient-to-br from-primary/10 to-brand-green/10">
        {!imgError ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={() => setImgError(true)} loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        <span className={`absolute top-1.5 left-1.5 h-4 w-4 sm:h-4.5 sm:w-4.5 rounded-sm border-2 bg-card/90 flex items-center justify-center ${item.veg ? "border-brand-green" : "border-destructive"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${item.veg ? "bg-brand-green" : "bg-destructive"}`} />
        </span>
        {item.bestseller && (
          <span className="absolute top-1.5 right-1.5 bg-primary text-primary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">
            BESTSELLER
          </span>
        )}
        <button
          onClick={handleWishlist}
          className="absolute bottom-1.5 right-1.5 h-6 w-6 rounded-full bg-card/90 flex items-center justify-center shadow"
          data-testid={`button-wishlist-${item.id}`}
        >
          <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-3 sm:p-4 gap-1.5">
        <h3 className="font-display font-semibold text-xs sm:text-sm leading-snug">{item.name}</h3>
        <Link href={`/restaurant/${item.vendorId}`} className="text-[10px] sm:text-xs text-primary hover:underline w-fit">
          {item.vendorName}
        </Link>
        <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-2">{item.desc}</p>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Star className="h-2.5 w-2.5 fill-brand-green text-brand-green" /> {item.rating}
        </div>

        <div className="flex items-center justify-between mt-1 gap-1">
          <span className="font-mono text-sm sm:text-base font-bold text-primary">₹{item.price}</span>

          {cartItem && cartItem.quantity > 0 ? (
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Button size="icon" variant="outline" className="h-6 w-6 sm:h-7 sm:w-7" onClick={() => updateQuantity(item.id, cartItem.quantity - 1)} data-testid={`button-decrease-${item.id}`}>
                <Minus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              </Button>
              <span className="w-5 sm:w-6 text-center text-xs sm:text-sm font-semibold" data-testid={`text-quantity-${item.id}`}>
                {cartItem.quantity}
              </span>
              <Button size="icon" className="h-6 w-6 sm:h-7 sm:w-7" onClick={() => updateQuantity(item.id, cartItem.quantity + 1)} data-testid={`button-increase-${item.id}`}>
                <Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              </Button>
            </div>
          ) : (
            <Button size="sm" className="h-7 sm:h-8 px-2 sm:px-3 text-[11px] sm:text-xs gap-1" onClick={handleAdd} data-testid={`button-add-${item.id}`}>
              {justAdded ? (
                <><Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Added</>
              ) : (
                <><Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Add</>
              )}
            </Button>
          )}
        </div>
        {lockedToOther && !cartItem && (
          <p className="text-[10px] text-muted-foreground">Starts a new cart from {item.vendorName}</p>
        )}
      </div>
    </div>
  );
}

const maxItemPrice = Math.max(...allItems.map((i) => i.price));

export function Menu() {
  const search = useSearch();
  const initialQuery = new URLSearchParams(search).get("q") || "";
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState(initialQuery);
  const { totalItems, totalPrice } = useCart();

  const [showFilters, setShowFilters] = useState(false);
  const [foodFilter, setFoodFilter] = useState<FoodFilter>("all");
  const [maxPrice, setMaxPrice] = useState(maxItemPrice);
  const [minRating, setMinRating] = useState(0);

  const activeFilterCount =
    (foodFilter !== "all" ? 1 : 0) + (maxPrice < maxItemPrice ? 1 : 0) + (minRating > 0 ? 1 : 0);

  function resetFilters() {
    setFoodFilter("all");
    setMaxPrice(maxItemPrice);
    setMinRating(0);
  }

  const filtered = useMemo(() => {
    return allItems.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.vendorName.toLowerCase().includes(query.toLowerCase());
      const matchesFood = foodFilter === "all" || (foodFilter === "veg" ? item.veg : !item.veg);
      const matchesPrice = item.price <= maxPrice;
      const matchesRating = item.rating >= minRating;
      return matchesCategory && matchesQuery && matchesFood && matchesPrice && matchesRating;
    });
  }, [activeCategory, query, foodFilter, maxPrice, minRating]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Page header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary/10 to-brand-green/10 border-b py-8 sm:py-10 px-4">
        <div className="container mx-auto max-w-5xl">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2">All Canteens · Today</p>
          <motion.h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            All Dishes
          </motion.h1>
          <p className="text-muted-foreground mt-1.5 text-sm sm:text-base mb-4">
            Every dish, from every canteen on campus — search and add in one tap.
          </p>
          <SearchAutocomplete
            value={query}
            onChange={setQuery}
            placeholder="Search dishes or canteens..."
            className="max-w-md"
            inputClassName="h-10 bg-card"
            testId="input-search-dishes"
          />
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-dashed border-primary/15" />
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-6">
        {/* Category pills + filters toggle */}
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all shrink-0 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                }`}
                data-testid={`button-category-${cat.toLowerCase().replace(/\s/g, "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 shrink-0"
            onClick={() => setShowFilters((s) => !s)}
            data-testid="button-toggle-filters"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 rounded-2xl border bg-card p-4 sm:p-5 grid gap-5 sm:grid-cols-3 overflow-hidden"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Food Type</p>
              <div className="flex gap-2 flex-wrap">
                {([
                  { key: "all", label: "All" },
                  { key: "veg", label: "Veg" },
                  { key: "non-veg", label: "Non-Veg" },
                ] as { key: FoodFilter; label: string }[]).map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFoodFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      foodFilter === f.key
                        ? "bg-brand-green text-brand-green-foreground border-brand-green"
                        : "bg-background text-muted-foreground border-border"
                    }`}
                    data-testid={`button-food-filter-${f.key}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                Max Price: ₹{maxPrice}
              </p>
              <input
                type="range"
                min={0}
                max={maxItemPrice}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary"
                data-testid="input-price-range"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Min Rating</p>
              <div className="flex gap-2 flex-wrap">
                {[0, 4, 4.3, 4.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1 ${
                      minRating === r
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-muted-foreground border-border"
                    }`}
                    data-testid={`button-rating-filter-${r}`}
                  >
                    {r === 0 ? "Any" : <><Star className="h-3 w-3 fill-current" /> {r}+</>}
                  </button>
                ))}
              </div>
            </div>

            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-primary hover:underline sm:col-span-3 w-fit"
                data-testid="button-reset-filters"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        )}

        <p className="text-sm text-muted-foreground mb-4">{filtered.length} dish{filtered.length !== 1 ? "es" : ""} found</p>

        {/* Menu grid */}
        <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              custom={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="h-full"
            >
              <DishCard item={item} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-medium">No dishes match your search</p>
          </div>
        )}
      </div>

      {/* Sticky "View Cart" bar */}
      {totalItems > 0 && (
        <motion.div className="fixed bottom-4 left-0 right-0 flex justify-center px-4 z-50" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}>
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
