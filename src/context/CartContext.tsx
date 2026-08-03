import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  veg?: boolean;
};

interface CartContextType {
  cart: CartItem[];
  vendorId: string | null;
  vendorName: string | null;
  addToCart: (
    item: Omit<CartItem, "quantity">,
    vendor: { id: string; name: string }
  ) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "canteenhub_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [vendorId, setVendorId] = useState<string | null>(null);
  const [vendorName, setVendorName] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setCart(parsed.cart || []);
        setVendorId(parsed.vendorId || null);
        setVendorName(parsed.vendorName || null);
      }
    } catch {
      // ignore corrupt storage
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, vendorId, vendorName }));
  }, [cart, vendorId, vendorName]);

  const addToCart = (
    item: Omit<CartItem, "quantity">,
    vendor: { id: string; name: string }
  ) => {
    // Swiggy-style rule: a cart can only hold items from one vendor at a time.
    if (vendorId && vendorId !== vendor.id && cart.length > 0) {
      const confirmed = window.confirm(
        `Your cart has items from ${vendorName}. Start a new cart with items from ${vendor.name}?`
      );
      if (!confirmed) return;
      setCart([{ ...item, quantity: 1 }]);
      setVendorId(vendor.id);
      setVendorName(vendor.name);
      return;
    }

    setVendorId(vendor.id);
    setVendorName(vendor.name);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.id !== id);
      if (next.length === 0) {
        setVendorId(null);
        setVendorName(null);
      }
      return next;
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
    setVendorId(null);
    setVendorName(null);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        vendorId,
        vendorName,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
