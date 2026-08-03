import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-muted/30 py-10 md:py-14">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="token-badge h-8 w-8 text-xs">CH</div>
              <span className="font-display font-semibold text-lg tracking-tight">
                Canteen<span className="text-primary">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Smart food ordering for modern Indian college campuses — no more standing in line.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-display text-sm font-semibold tracking-wide uppercase text-foreground/80">Quick Links</h3>
            <Link href="/restaurants" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Restaurants</Link>
            <Link href="/menu" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">All Dishes</Link>
            <Link href="/orders" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">My Orders</Link>
            <Link href="/cart" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Cart</Link>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Login</Link>
            <Link href="/staff-login" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Admin / Canteen Login</Link>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-display text-sm font-semibold tracking-wide uppercase text-foreground/80">Support</h3>
            <Link href="/help-center" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Help Center</Link>
            <Link href="/faq" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">FAQs</Link>
            <Link href="/contact-us" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Contact Us</Link>
            <Link href="/feedback" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Feedback</Link>
            <Link href="/raise-complaint" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Raise Complaint</Link>
            <Link href="/track-complaint" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Track Complaint</Link>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-display text-sm font-semibold tracking-wide uppercase text-foreground/80">Legal</h3>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Terms & Conditions</Link>
            <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Privacy Policy</Link>
            <Link href="/cookie-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Cookie Policy</Link>
            <Link href="/refund-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Refund & Cancellation</Link>
            <Link href="/shipping-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Shipping / Delivery</Link>
            <Link href="/disclaimer" className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit">Disclaimer</Link>
          </div>
        </div>

        <div className="mt-10 border-t border-border/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CanteenHub (CDAC). All rights reserved.</p>
          <p className="font-mono">Made for students, one token at a time.</p>
        </div>
      </div>
    </footer>
  );
}
