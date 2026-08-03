import { useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import { motion } from "framer-motion";
import { Star, Clock, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { vendors, allCuisines } from "@/data/vendors";
import { SearchAutocomplete } from "@/components/search/SearchAutocomplete";

type SortKey = "relevance" | "rating" | "delivery-time" | "cost-low" | "cost-high";
const maxCostForTwo = Math.max(...vendors.map((v) => v.costForTwo));

export function Restaurants() {
  const search = useSearch();
  const initialQuery = new URLSearchParams(search).get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [cuisineFilter, setCuisineFilter] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);
  const [maxCost, setMaxCost] = useState(maxCostForTwo);
  const [minRating, setMinRating] = useState(0);

  const activeFilterCount =
    (vegOnly ? 1 : 0) + (maxCost < maxCostForTwo ? 1 : 0) + (minRating > 0 ? 1 : 0);

  function resetFilters() {
    setVegOnly(false);
    setMaxCost(maxCostForTwo);
    setMinRating(0);
  }

  const filtered = useMemo(() => {
    let list = vendors.filter((v) => {
      const matchesQuery =
        !query ||
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.cuisines.some((c) => c.toLowerCase().includes(query.toLowerCase())) ||
        v.items.some((i) => i.name.toLowerCase().includes(query.toLowerCase()));
      const matchesCuisine = !cuisineFilter || v.cuisines.includes(cuisineFilter);
      const matchesVeg = !vegOnly || v.items.every((i) => i.veg);
      const matchesCost = v.costForTwo <= maxCost;
      const matchesRating = v.rating >= minRating;
      return matchesQuery && matchesCuisine && matchesVeg && matchesCost && matchesRating;
    });

    switch (sort) {
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "delivery-time":
        list = [...list].sort((a, b) => a.deliveryTime - b.deliveryTime);
        break;
      case "cost-low":
        list = [...list].sort((a, b) => a.costForTwo - b.costForTwo);
        break;
      case "cost-high":
        list = [...list].sort((a, b) => b.costForTwo - a.costForTwo);
        break;
    }
    return list;
  }, [query, cuisineFilter, sort, vegOnly, maxCost, minRating]);

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="border-b bg-gradient-to-r from-primary/10 to-brand-green/10 py-8 sm:py-10 px-4">
        <div className="container mx-auto max-w-5xl">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2">CDAC Campus</p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
            Canteens near you
          </h1>
          <SearchAutocomplete
            value={query}
            onChange={setQuery}
            placeholder="Search canteens or dishes..."
            className="max-w-lg"
            inputClassName="h-11 bg-card"
            testId="input-search-restaurants"
          />
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-6">
        {/* Filters bar */}
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setCuisineFilter(null)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all shrink-0 ${
                !cuisineFilter
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50"
              }`}
              data-testid="button-cuisine-all"
            >
              All Cuisines
            </button>
            {allCuisines.map((c) => (
              <button
                key={c}
                onClick={() => setCuisineFilter(c === cuisineFilter ? null : c)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all shrink-0 ${
                  cuisineFilter === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:border-primary/50"
                }`}
                data-testid={`button-cuisine-${c.toLowerCase().replace(/\s/g, "-")}`}
              >
                {c}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 shrink-0"
            onClick={() => setShowFilters((s) => !s)}
            data-testid="button-toggle-sort"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters &amp; Sort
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
            className="mb-5 rounded-2xl border bg-card p-4 sm:p-5 overflow-hidden space-y-5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Sort By</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { key: "relevance", label: "Relevance" },
                  { key: "rating", label: "Rating" },
                  { key: "delivery-time", label: "Fastest" },
                  { key: "cost-low", label: "Cost: Low to High" },
                  { key: "cost-high", label: "Cost: High to Low" },
                ].map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setSort(s.key as SortKey)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      sort === s.key
                        ? "bg-brand-green text-brand-green-foreground border-brand-green"
                        : "bg-background text-muted-foreground border-border"
                    }`}
                    data-testid={`button-sort-${s.key}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Food Type</p>
                <button
                  onClick={() => setVegOnly((v) => !v)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    vegOnly
                      ? "bg-brand-green text-brand-green-foreground border-brand-green"
                      : "bg-background text-muted-foreground border-border"
                  }`}
                  data-testid="button-veg-only"
                >
                  Pure Veg Only
                </button>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  Cost for two: ≤ ₹{maxCost}
                </p>
                <input
                  type="range"
                  min={0}
                  max={maxCostForTwo}
                  step={10}
                  value={maxCost}
                  onChange={(e) => setMaxCost(Number(e.target.value))}
                  className="w-full accent-primary"
                  data-testid="input-cost-range"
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
                      data-testid={`button-restaurant-rating-${r}`}
                    >
                      {r === 0 ? "Any" : <><Star className="h-3 w-3 fill-current" /> {r}+</>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-primary hover:underline"
                data-testid="button-reset-restaurant-filters"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        )}

        <p className="text-sm text-muted-foreground mb-4" data-testid="text-results-count">
          {filtered.length} canteen{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* Vendor cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.map((vendor, i) => (
            <motion.div
              key={vendor.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={`/restaurant/${vendor.id}`} data-testid={`link-restaurant-${vendor.id}`}>
                <div className="rounded-2xl border bg-card shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden cursor-pointer h-full">
                  <div className="relative h-36 sm:h-40 overflow-hidden">
                    <img
                      src={vendor.banner}
                      alt={vendor.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    {vendor.offer && (
                      <Badge className="absolute bottom-2 left-2 bg-brand-green text-brand-green-foreground border-none text-[10px] sm:text-xs">
                        {vendor.offer}
                      </Badge>
                    )}
                    {vendor.isPromoted && (
                      <Badge variant="outline" className="absolute top-2 right-2 bg-card/90 text-[10px]">
                        Promoted
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-base sm:text-lg flex items-center gap-1.5">
                        <span>{vendor.logo}</span> {vendor.name}
                      </h3>
                      <div className="flex items-center gap-1 bg-brand-green/10 text-brand-green px-1.5 py-0.5 rounded-md text-xs font-semibold shrink-0">
                        <Star className="h-3 w-3 fill-brand-green text-brand-green" />
                        {vendor.rating}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-1">
                      {vendor.cuisines.join(", ")}
                    </p>
                    <div className="flex items-center gap-3 mt-2.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {vendor.deliveryTime} mins
                      </span>
                      <span>·</span>
                      <span>₹{vendor.costForTwo} for two</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1.5">{vendor.location}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-medium">No canteens match your search</p>
            <p className="text-sm text-muted-foreground mt-1">Try a different keyword or cuisine.</p>
          </div>
        )}
      </div>
    </div>
  );
}
