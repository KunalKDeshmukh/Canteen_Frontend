import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, LogIn, ShieldCheck, Store, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useStaffAuth, StaffRole } from "@/context/StaffAuthContext";
import { useToast } from "@/hooks/use-toast";

export function StaffLogin() {
  const [, setLocation] = useLocation();
  const { staff, staffLogin } = useStaffAuth();
  const { toast } = useToast();

  const [role, setRole] = useState<StaffRole>("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Navigate only after the staff session has actually committed to context.
  // Doing the redirect here (rather than immediately inside handleSubmit) avoids
  // a race where the dashboard route mounts and reads a stale/null staff value
  // before the login state update has flushed, bouncing the user straight back
  // to this page.
  useEffect(() => {
    if (staff) {
      setLocation(staff.role === "admin" ? "/admin/dashboard" : "/canteen/dashboard");
    }
  }, [staff, setLocation]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const loggedInStaff = await staffLogin(email, password, role);
      toast({ title: `Welcome, ${loggedInStaff.name}`, description: "You're now signed in." });
      // Navigation is handled by the effect above once `staff` updates.
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-brand-green/5 px-4 py-10 sm:py-14">
      <motion.div
        className="w-full max-w-sm sm:max-w-md"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6 sm:mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4" data-testid="link-logo">
            <div className="token-badge h-9 w-9 sm:h-10 sm:w-10 text-sm">CH</div>
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
              Canteen<span className="text-primary">Hub</span>
            </span>
          </Link>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">Staff Login</h1>
          <p className="text-muted-foreground mt-1 text-xs sm:text-sm">Sign in to manage your canteen or the whole campus</p>
        </div>

        <Card className="shadow-md border">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base sm:text-lg">Sign In</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Choose your role and enter your credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={role} onValueChange={(v) => setRole(v as StaffRole)} className="mb-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="admin" className="gap-1.5" data-testid="tab-role-admin">
                  <ShieldCheck className="h-3.5 w-3.5" /> Admin
                </TabsTrigger>
                <TabsTrigger value="canteen" className="gap-1.5" data-testid="tab-role-canteen">
                  <Store className="h-3.5 w-3.5" /> Canteen
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription className="text-xs sm:text-sm">{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="staff-email" className="text-sm">Email Address</Label>
                <Input
                  id="staff-email"
                  type="email"
                  placeholder={role === "admin" ? "admin@canteenhub.in" : "manager.south-central@canteenhub.in"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="text-sm"
                  data-testid="input-staff-email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="staff-password" className="text-sm">Password</Label>
                <div className="relative">
                  <Input
                    id="staff-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-10 text-sm"
                    data-testid="input-staff-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="button-toggle-staff-password"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading} data-testid="button-staff-login">
                {loading ? (
                  <span className="flex items-center gap-2 text-sm">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-sm">
                    <LogIn className="h-4 w-4" />
                    Sign In as {role === "admin" ? "Admin" : "Canteen"}
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-4 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground flex gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <div>
                {role === "admin" ? (
                  <p>Demo admin login: <span className="font-mono">admin@canteenhub.in</span> / <span className="font-mono">admin123</span></p>
                ) : (
                  <p>
                    Demo canteen login: <span className="font-mono">manager.&lt;canteen-id&gt;@canteenhub.in</span> / <span className="font-mono">canteen123</span>
                    <br />e.g. <span className="font-mono">manager.south-central@canteenhub.in</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 text-center text-xs sm:text-sm">
              <span className="text-muted-foreground">Looking to order food instead? </span>
              <Link href="/login" className="font-medium text-primary hover:underline" data-testid="link-customer-login">
                Customer login
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
