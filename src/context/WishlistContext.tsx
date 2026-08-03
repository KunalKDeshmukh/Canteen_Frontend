import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export type WishlistItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  veg?: boolean;
  vendorId: string;
  vendorName: string;
};

interface WishlistContextType {
  items: WishlistItem[];
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);
const STORAGE_KEY = "canteenhub_wishlist";

// Backend WishlistItem -> frontend shape (itemId -> id)
function normalize(raw: any): WishlistItem {
  return {
    id: raw.itemId,
    name: raw.name,
    price: raw.price,
    image: raw.image ?? undefined,
    veg: !!raw.veg,
    vendorId: raw.vendorId,
    vendorName: raw.vendorName,
  };
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);

  // Guests: keep working off localStorage exactly as before.
  useEffect(() => {
    if (isAuthenticated) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isAuthenticated]);

  // Signed-in users: the database is the source of truth.
  useEffect(() => {
    if (!isAuthenticated) return;
    api
      .get<any[]>("/api/wishlist")
      .then((raw) => setItems(raw.map(normalize)))
      .catch(() => {
        // leave whatever was already shown (e.g. from a previous fetch)
      });
  }, [isAuthenticated]);

  const isWishlisted = (id: string) => items.some((i) => i.id === id);

  const toggleWishlist = (item: WishlistItem) => {
    const alreadyIn = items.some((i) => i.id === item.id);

    // Optimistic local update so the UI reacts instantly either way.
    setItems((prev) => (alreadyIn ? prev.filter((i) => i.id !== item.id) : [...prev, item]));

    if (!isAuthenticated) return; // guest: localStorage-only, as before

    api
      .post("/api/wishlist/toggle", {
        itemId: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        veg: !!item.veg,
        vendorId: item.vendorId,
        vendorName: item.vendorName,
      })
      .catch(() => {
        // roll back on failure
        setItems((prev) => (alreadyIn ? [...prev, item] : prev.filter((i) => i.id !== item.id)));
      });
  };

  const removeFromWishlist = (id: string) => {
    const removed = items.find((i) => i.id === id);
    setItems((prev) => prev.filter((i) => i.id !== id));

    if (!isAuthenticated) return;

    api.delete(`/api/wishlist/${id}`).catch(() => {
      if (removed) setItems((prev) => [...prev, removed]);
    });
  };

  return (
    <WishlistContext.Provider value={{ items, isWishlisted, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) throw new Error("useWishlist must be used within a WishlistProvider");
  return context;
}
