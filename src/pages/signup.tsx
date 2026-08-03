import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

export function Signup() {
  const [, setLocation] = useLocation();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: "", collegeId: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await signup({ name: form.name, email: form.email, password: form.password, collegeId: form.collegeId });
      setLocation("/restaurants");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed. Please try again.");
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
        {/* Brand */}
        <div className="mb-6 sm:mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4" data-testid="link-logo">
            <div className="token-badge h-9 w-9 sm:h-10 sm:w-10 text-sm">CH</div>
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
              Canteen<span className="text-primary">Hub</span>
            </span>
          </Link>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">Create your account</h1>
          <p className="text-muted-foreground mt-1 text-xs sm:text-sm">Free for all CDAC students</p>
        </div>

        <Card className="shadow-md border">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base sm:text-lg">Register</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Fill in your details to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-sm">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Priya Sharma"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  required
                  className="text-sm"
                  data-testid="input-name"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="collegeId" className="text-sm">College ID</Label>
                <Input
                  id="collegeId"
                  placeholder="CDAC2024001"
                  value={form.collegeId}
                  onChange={(e) => update("collegeId", e.target.value)}
                  required
                  className="text-sm"
                  data-testid="input-college-id"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@cdac.in"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                  className="text-sm"
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-sm">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={form.password}
                    onChange={(e) => update("password", e.target.value)}
                    required
                    className="pr-10 text-sm"
                    data-testid="input-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword" className="text-sm">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={form.confirmPassword}
                    onChange={(e) => update("confirmPassword", e.target.value)}
                    required
                    className="pr-10 text-sm"
                    data-testid="input-confirm-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowConfirm(!showConfirm)}
                    data-testid="button-toggle-confirm"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs sm:text-sm text-destructive" data-testid="text-error">{error}</p>
              )}

              <Button type="submit" className="w-full" disabled={loading} data-testid="button-signup">
                {loading ? (
                  <span className="flex items-center gap-2 text-sm">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Creating account...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-sm">
                    <UserPlus className="h-4 w-4" />
                    Create Account
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-4 text-center text-xs sm:text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <Link href="/login" className="font-medium text-primary hover:underline" data-testid="link-login">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
