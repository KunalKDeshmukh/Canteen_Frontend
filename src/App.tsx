import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { OrdersProvider } from "@/context/OrdersContext";
import { ComplaintsProvider } from "@/context/ComplaintsContext";
import { StaffAuthProvider } from "@/context/StaffAuthContext";
import { EmployeesProvider } from "@/context/EmployeesContext";
import { NotificationsProvider } from "@/context/NotificationsContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ReviewsProvider } from "@/context/ReviewsContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";

// Pages
import { Home } from "@/pages/home";
import { Restaurants } from "@/pages/restaurants";
import { Restaurant } from "@/pages/restaurant";
import { Menu } from "@/pages/menu";
import { Cart } from "@/pages/cart";
import { Checkout } from "@/pages/checkout";
import { Login } from "@/pages/login";
import { Signup } from "@/pages/signup";
import { OrderSuccess } from "@/pages/order-success";
import { TrackOrder } from "@/pages/track-order";
import { Orders } from "@/pages/orders";
import { Profile } from "@/pages/profile";
import { Wishlist } from "@/pages/wishlist";
import NotFound from "@/pages/not-found";

// Staff (admin / canteen)
import { StaffLogin } from "@/pages/staff-login";
import { AdminDashboard } from "@/pages/admin-dashboard";
import { CanteenDashboard } from "@/pages/canteen-dashboard";

// Support pages
import { HelpCenter } from "@/pages/help-center";
import { FAQ } from "@/pages/faq";
import { ContactUs } from "@/pages/contact-us";
import { Feedback } from "@/pages/feedback";
import { RaiseComplaint } from "@/pages/raise-complaint";
import { TrackComplaint } from "@/pages/track-complaint";

// Legal pages
import { Terms } from "@/pages/terms";
import { PrivacyPolicy } from "@/pages/privacy-policy";
import { CookiePolicy } from "@/pages/cookie-policy";
import { RefundPolicy } from "@/pages/refund-policy";
import { ShippingPolicy } from "@/pages/shipping-policy";
import { Disclaimer } from "@/pages/disclaimer";

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/restaurants" component={Restaurants} />
        <Route path="/restaurant/:id" component={Restaurant} />
        <Route path="/menu" component={Menu} />
        <Route path="/cart" component={Cart} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />
        <Route path="/order-success" component={OrderSuccess} />
        <Route path="/track/:id" component={TrackOrder} />
        <Route path="/orders" component={Orders} />
        <Route path="/profile" component={Profile} />
        <Route path="/wishlist" component={Wishlist} />

        {/* Staff */}
        <Route path="/staff-login" component={StaffLogin} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/canteen/dashboard" component={CanteenDashboard} />

        {/* Support */}
        <Route path="/help-center" component={HelpCenter} />
        <Route path="/faq" component={FAQ} />
        <Route path="/contact-us" component={ContactUs} />
        <Route path="/feedback" component={Feedback} />
        <Route path="/raise-complaint" component={RaiseComplaint} />
        <Route path="/track-complaint" component={TrackComplaint} />

        {/* Legal */}
        <Route path="/terms" component={Terms} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/cookie-policy" component={CookiePolicy} />
        <Route path="/refund-policy" component={RefundPolicy} />
        <Route path="/shipping-policy" component={ShippingPolicy} />
        <Route path="/disclaimer" component={Disclaimer} />

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <StaffAuthProvider>
            <EmployeesProvider>
              <NotificationsProvider>
                <OrdersProvider>
                  <ComplaintsProvider>
                    <CartProvider>
                      <WishlistProvider>
                        <ReviewsProvider>
                          <WouterRouter>
                            <Router />
                          </WouterRouter>
                          <Toaster />
                        </ReviewsProvider>
                      </WishlistProvider>
                    </CartProvider>
                  </ComplaintsProvider>
                </OrdersProvider>
              </NotificationsProvider>
            </EmployeesProvider>
          </StaffAuthProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
