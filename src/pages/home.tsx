import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, MapPin, Sparkles, Flame, Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { vendors, allCuisines, getAllItems } from "@/data/vendors";
import { combos, getComboDetails, getTodaysSpecials } from "@/data/combos";
import { SearchAutocomplete } from "@/components/search/SearchAutocomplete";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const highlights = [
  { emoji: "⚡", label: "Skip the line", detail: "Order between classes, collect in seconds" },
  { emoji: "🌿", label: "Fresh, daily", detail: "Menus made fresh each morning on campus" },
  { emoji: "🍽️", label: "4 canteens", detail: "From filter coffee to paneer butter masala" },
];

const allItems = getAllItems();

export function Home() {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const topRated = [...vendors].sort((a, b) => b.rating - a.rating);
  const specials = getTodaysSpecials(allItems);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  function handleSearch(value: string) {
    setLocation(value ? `/restaurants?q=${encodeURIComponent(value)}` : "/restaurants");
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-14 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <Badge className="mb-5 bg-primary/10 text-primary border-primary/20 text-xs sm:text-sm px-3 py-1 hover:bg-primary/10">
                <MapPin className="h-3 w-3 mr-1" /> Delivering across CDAC Campus
              </Badge>
            </motion.div>

            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Campus food,
              <br />
              <span className="text-primary italic">delivered fast.</span>
            </motion.h1>

            <motion.p
              className="mt-5 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Order from every canteen on campus in one place. Browse, add to cart,
              and track your order live — right down to the counter.
            </motion.p>

            {/* Search bar */}
            <motion.div
              className="mt-8 flex gap-2 max-w-lg mx-auto"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <SearchAutocomplete
                value={query}
                onChange={setQuery}
                onSubmit={handleSearch}
                placeholder="Search for canteens or dishes..."
                className="flex-1"
                inputClassName="h-12 bg-card shadow-sm"
                testId="input-home-search"
              />
              <Button onClick={() => handleSearch(query)} size="lg" className="h-12 shrink-0" data-testid="button-home-search">
                Search
              </Button>
            </motion.div>

            <motion.div
              className="mt-6 flex flex-wrap justify-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Link href="/restaurants">
                <Button variant="outline" size="sm" data-testid="button-browse-restaurants">
                  Browse All Canteens <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link href="/menu">
                <Button variant="outline" size="sm" data-testid="button-browse-dishes">
                  See All Dishes
                </Button>
              </Link>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {highlights.map((h) => (
                <div key={h.label} className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-green/10 text-lg shrink-0">
                    {h.emoji}
                  </div>
                  <div className="leading-tight text-left">
                    <p className="text-sm font-semibold">{h.label}</p>
                    <p className="text-xs text-muted-foreground">{h.detail}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
          <div className="absolute -top-24 -right-24 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-56 w-56 sm:h-80 sm:w-80 rounded-full bg-brand-green/10 blur-3xl" />
        </div>
      </section>

      {/* Cuisine chips */}
      <section className="py-6 border-y border-border/70 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {allCuisines.map((c) => (
              <Link key={c} href={`/restaurants`}>
                <span className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border bg-card hover:border-primary/50 hover:text-primary transition-colors cursor-pointer inline-block">
                  {c}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Specials */}
      <section className="py-16 sm:py-20 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2 flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5" /> Today's Specials
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-balance">
                Bestsellers, picked for today
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:gap-5 grid-cols-2 lg:grid-cols-4">
            {specials.map((item, i) => {
              const wishlisted = isWishlisted(item.id);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="rounded-2xl border bg-card shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all overflow-hidden"
                  data-testid={`card-special-${item.id}`}
                >
                  <div className="relative h-28 sm:h-32 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                    <Badge className="absolute top-1.5 left-1.5 bg-primary text-primary-foreground border-none text-[9px] px-1.5 py-0.5">
                      TODAY'S SPECIAL
                    </Badge>
                    <button
                      onClick={() =>
                        toggleWishlist({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                          veg: item.veg,
                          vendorId: item.vendorId,
                          vendorName: item.vendorName,
                        })
                      }
                      className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-card/90 flex items-center justify-center shadow"
                      data-testid={`button-wishlist-special-${item.id}`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                    </button>
                  </div>
                  <div className="p-3 sm:p-3.5">
                    <h3 className="font-display font-semibold text-xs sm:text-sm truncate">{item.name}</h3>
                    <Link href={`/restaurant/${item.vendorId}`} className="text-[10px] sm:text-xs text-primary hover:underline">
                      {item.vendorName}
                    </Link>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-mono text-sm font-bold text-primary">₹{item.price}</span>
                      <Button
                        size="sm"
                        className="h-7 px-2 text-[11px] gap-1"
                        onClick={() => addToCart(item, { id: item.vendorId, name: item.vendorName })}
                        data-testid={`button-add-special-${item.id}`}
                      >
                        <Plus className="h-3 w-3" /> Add
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured combo offers */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> Combo Offers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-balance">
                Featured dishes, bundled &amp; discounted
              </h2>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {combos.map((combo, i) => {
              const { vendor, items, originalPrice } = getComboDetails(combo);
              if (!vendor) return null;
              return (
                <motion.div
                  key={combo.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                >
                  <Link href={`/restaurant/${vendor.id}`} data-testid={`link-combo-${combo.id}`}>
                    <div className="rounded-2xl border bg-card shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden cursor-pointer h-full">
                      <div className="relative h-28 sm:h-32 overflow-hidden">
                        <img src={combo.image} alt={combo.name} className="w-full h-full object-cover" loading="lazy" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        {combo.tag && (
                          <Badge className="absolute bottom-2 left-2 bg-brand-green text-brand-green-foreground border-none text-[10px]">
                            {combo.tag}
                          </Badge>
                        )}
                      </div>
                      <div className="p-3.5">
                        <h3 className="font-display font-semibold text-sm truncate">{combo.name}</h3>
                        <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                          {items.map((it) => it.name).join(" + ")}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="font-mono text-sm font-bold text-primary">₹{combo.comboPrice}</span>
                          <span className="font-mono text-xs text-muted-foreground line-through">₹{originalPrice}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">{vendor.name}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top canteens */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> Top rated
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-balance">
                Canteens on campus
              </h2>
            </div>
            <Link href="/restaurants" className="hidden sm:block">
              <Button variant="ghost" size="sm" className="gap-1" data-testid="link-see-all-restaurants">
                See all <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topRated.map((vendor, i) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link href={`/restaurant/${vendor.id}`} data-testid={`link-home-restaurant-${vendor.id}`}>
                  <div className="rounded-2xl border bg-card shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden cursor-pointer h-full">
                    <div className="relative h-28 sm:h-32 overflow-hidden">
                      <img src={vendor.banner} alt={vendor.name} className="w-full h-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="p-3.5">
                      <h3 className="font-display font-semibold text-sm flex items-center gap-1.5 truncate">
                        <span>{vendor.logo}</span> {vendor.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 text-brand-green font-semibold">
                          <Star className="h-3 w-3 fill-brand-green" /> {vendor.rating}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {vendor.deliveryTime}m
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="pb-16 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 sm:px-12 sm:py-16 text-center">
            <div className="relative z-10">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-primary-foreground text-balance">
                Hungry already? The menu's live.
              </h2>
              <p className="mt-3 text-primary-foreground/85 max-w-md mx-auto text-sm sm:text-base">
                Fresh dishes, fair prices, zero queue anxiety.
              </p>
              <Link href="/restaurants">
                <Button
                  size="lg"
                  variant="outline"
                  className="mt-7 bg-primary-foreground text-primary border-primary-foreground hover:bg-primary-foreground/90"
                  data-testid="button-cta-menu"
                >
                  Order Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full border-[3px] border-dashed border-primary-foreground/20" />
            <div className="pointer-events-none absolute -bottom-14 -left-10 h-48 w-48 rounded-full border-[3px] border-dashed border-primary-foreground/20" />
          </div>
        </div>
      </section>
    </div>
  );
}
