import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu as MenuIcon, User, ClipboardList, LogOut, Store, UtensilsCrossed, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { NotificationBell } from "@/components/layout/NotificationBell";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { items: wishlistItems } = useWishlist();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Restaurants", path: "/restaurants" },
    { name: "All Dishes", path: "/menu" },
  ];

  function handleLogout() {
    logout();
    setLocation("/");
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6 gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/" className="flex items-center gap-2.5" data-testid="link-home">
            <div className="token-badge h-9 w-9 text-sm shadow-sm">CH</div>
            <span className="hidden font-display font-semibold sm:inline-block text-xl tracking-tight">
              Canteen<span className="text-primary">Hub</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                location === link.path ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`nav-link-${link.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              {link.name}
              {location === link.path && (
                <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-primary" />
              )}
            </Link>
          ))}
          {isAuthenticated && (
            <Link
              href="/orders"
              className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                location === "/orders" ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid="nav-link-orders"
            >
              Orders
              {location === "/orders" && (
                <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-primary" />
              )}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
          <NotificationBell />

          <Link href="/wishlist" data-testid="link-wishlist" className="hidden sm:block">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-2 ring-background">
                  {wishlistItems.length}
                </span>
              )}
            </Button>
          </Link>

          <Link href="/cart" data-testid="link-cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-2 ring-background">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>

          <div className="hidden md:block">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2" data-testid="button-profile-menu">
                    <div className="h-5 w-5 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[10px] font-bold">
                      {user?.name.charAt(0).toUpperCase()}
                    </div>
                    {user?.name.split(" ")[0]}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel className="text-xs text-muted-foreground">{user?.email}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2 cursor-pointer" data-testid="link-profile">
                      <User className="h-4 w-4" /> Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders" className="flex items-center gap-2 cursor-pointer" data-testid="link-orders-dropdown">
                      <ClipboardList className="h-4 w-4" /> My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 cursor-pointer text-destructive" data-testid="button-logout-dropdown">
                    <LogOut className="h-4 w-4" /> Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/staff-login" data-testid="link-staff-login">
                  <Button variant="ghost" size="sm">
                    Staff Login
                  </Button>
                </Link>
                <Link href="/login" data-testid="link-login">
                  <Button variant="outline" size="sm">
                    <User className="mr-2 h-4 w-4" />
                    Login
                  </Button>
                </Link>
              </div>
            )}
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                <MenuIcon className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[240px] sm:w-[300px]">
              <div className="flex flex-col gap-6 py-4">
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="token-badge h-9 w-9 text-sm shadow-sm">CH</div>
                  <span className="font-display font-semibold text-xl tracking-tight">
                    Canteen<span className="text-primary">Hub</span>
                  </span>
                </Link>
                {isAuthenticated && (
                  <div className="flex items-center gap-2.5 -mt-2">
                    <div className="h-8 w-8 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold">
                      {user?.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-semibold">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <Link href="/" className={`flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium transition-colors ${location === "/" ? "bg-primary/10 text-primary" : "text-foreground/70 hover:bg-muted"}`}>
                    Home
                  </Link>
                  <Link href="/restaurants" className={`flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium transition-colors ${location === "/restaurants" ? "bg-primary/10 text-primary" : "text-foreground/70 hover:bg-muted"}`}>
                    <Store className="h-4 w-4" /> Restaurants
                  </Link>
                  <Link href="/menu" className={`flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium transition-colors ${location === "/menu" ? "bg-primary/10 text-primary" : "text-foreground/70 hover:bg-muted"}`}>
                    <UtensilsCrossed className="h-4 w-4" /> All Dishes
                  </Link>
                  <Link href="/cart" className="flex items-center justify-between rounded-lg px-3 py-2 text-lg font-medium text-foreground/70 hover:bg-muted">
                    Cart
                    {totalItems > 0 && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {totalItems}
                      </span>
                    )}
                  </Link>
                  <Link href="/wishlist" className="flex items-center justify-between rounded-lg px-3 py-2 text-lg font-medium text-foreground/70 hover:bg-muted">
                    <span className="flex items-center gap-2"><Heart className="h-4 w-4" /> Wishlist</span>
                    {wishlistItems.length > 0 && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {wishlistItems.length}
                      </span>
                    )}
                  </Link>
                  {isAuthenticated ? (
                    <>
                      <Link href="/orders" className="flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium text-foreground/70 hover:bg-muted">
                        <ClipboardList className="h-4 w-4" /> My Orders
                      </Link>
                      <Link href="/profile" className="flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium text-foreground/70 hover:bg-muted">
                        <User className="h-4 w-4" /> Profile
                      </Link>
                      <Separator className="my-3" />
                      <button onClick={handleLogout} className="flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-medium text-destructive hover:bg-muted text-left">
                        <LogOut className="h-4 w-4" /> Log Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Separator className="my-3" />
                      <Link href="/login" className="rounded-lg px-3 py-2 text-lg font-medium text-foreground/70 hover:bg-muted">
                        Login
                      </Link>
                      <Link href="/staff-login" className="rounded-lg px-3 py-2 text-lg font-medium text-foreground/70 hover:bg-muted">
                        Staff Login
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
