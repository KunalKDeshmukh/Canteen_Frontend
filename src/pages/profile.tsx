import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { User, Mail, IdCard, Phone, MapPin, LogOut, Plus, Trash2, ClipboardList, Save, Image, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrdersContext";
import { useToast } from "@/hooks/use-toast";
import { ApiError } from "@/lib/api";

export function Profile() {
  const { user, isAuthenticated, logout, updateProfile, deleteAccount, addAddress, removeAddress } = useAuth();
  const { orders } = useOrders();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: "", details: "" });
  const [saved, setSaved] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center px-4 text-center gap-5">
        <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
          <User className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold">You're not signed in</h2>
          <p className="text-muted-foreground mt-2 text-sm">Sign in to view and manage your profile.</p>
        </div>
        <Link href="/login">
          <Button data-testid="button-go-login">Sign In</Button>
        </Link>
      </div>
    );
  }

  function handleSaveProfile() {
    updateProfile({ name, phone, photoUrl });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  async function handleDeleteAccount() {
    setDeleting(true);
    try {
      await deleteAccount();
      toast({ title: "Account deleted", description: "Your account has been permanently removed." });
      setLocation("/");
    } catch (err) {
      toast({
        title: "Couldn't delete account",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setDeleting(false);
    }
  }

  function handleAddAddress() {
    if (!newAddress.label || !newAddress.details) return;
    addAddress(newAddress);
    setNewAddress({ label: "", details: "" });
    setShowAddForm(false);
  }

  function handleLogout() {
    logout();
    setLocation("/");
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-lg">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          {/* Avatar header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display text-2xl font-bold shrink-0 overflow-hidden">
              {user.photoUrl ? (
                <img src={user.photoUrl} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-semibold" data-testid="text-profile-name">{user.name}</h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Link href="/orders">
              <div className="rounded-xl border bg-card p-4 flex items-center gap-3 hover:border-primary/50 transition-colors cursor-pointer">
                <ClipboardList className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-sm">My Orders</p>
                  <p className="text-xs text-muted-foreground">{orders.length} order{orders.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
            </Link>
            <button onClick={handleLogout} className="text-left" data-testid="button-logout">
              <div className="rounded-xl border bg-card p-4 flex items-center gap-3 hover:border-destructive/50 transition-colors cursor-pointer">
                <LogOut className="h-5 w-5 text-destructive shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Log Out</p>
                  <p className="text-xs text-muted-foreground">End your session</p>
                </div>
              </div>
            </button>
          </div>

          {/* Account details */}
          <Card className="mb-5 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display">Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <span>{user.email}</span>
              </div>
              {user.collegeId && (
                <div className="flex items-center gap-3 text-sm">
                  <IdCard className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{user.collegeId}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground shrink-0" />
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-9 text-sm"
                  data-testid="input-name"
                />
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Add phone number"
                  className="h-9 text-sm"
                  data-testid="input-phone"
                />
              </div>
              <div className="flex items-center gap-2">
                <Image className="h-4 w-4 text-muted-foreground shrink-0" />
                <Input
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="Photo URL"
                  className="h-9 text-sm"
                  data-testid="input-photo-url"
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <Button size="sm" className="gap-1.5" onClick={handleSaveProfile} data-testid="button-save-profile">
                  <Save className="h-3.5 w-3.5" /> Save changes
                </Button>
                {saved && <p className="text-xs text-brand-green">Saved!</p>}
              </div>
            </CardContent>
          </Card>

          {/* Addresses */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Saved Addresses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {user.addresses.map((addr) => (
                <div key={addr.id} className="flex items-start justify-between gap-2 rounded-xl border px-3.5 py-3" data-testid={`row-address-${addr.id}`}>
                  <div>
                    <p className="font-semibold text-sm">{addr.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{addr.details}</p>
                  </div>
                  <button onClick={() => removeAddress(addr.id)} className="text-muted-foreground hover:text-destructive shrink-0" data-testid={`button-remove-address-${addr.id}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {user.addresses.length === 0 && (
                <p className="text-sm text-muted-foreground">No addresses saved yet.</p>
              )}

              {showAddForm ? (
                <div className="space-y-2 rounded-xl border p-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Label</Label>
                    <Input value={newAddress.label} onChange={(e) => setNewAddress((a) => ({ ...a, label: e.target.value }))} placeholder="e.g. Hostel Room" className="h-9 text-sm" data-testid="input-new-address-label" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Details</Label>
                    <Input value={newAddress.details} onChange={(e) => setNewAddress((a) => ({ ...a, details: e.target.value }))} placeholder="Full address" className="h-9 text-sm" data-testid="input-new-address-details" />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleAddAddress} data-testid="button-save-new-address">Save</Button>
                    <Button size="sm" variant="ghost" onClick={() => setShowAddForm(false)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShowAddForm(true)} data-testid="button-add-new-address">
                  <Plus className="h-3.5 w-3.5" /> Add Address
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Delete account */}
          <Card className="mt-5 border-destructive/30 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display text-destructive">Delete Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">
                This permanently deletes your account and saved addresses. This can't be undone.
              </p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm" className="gap-1.5" data-testid="button-delete-account">
                    <UserX className="h-3.5 w-3.5" /> Delete Account
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete your CanteenHub account and all saved addresses. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel data-testid="button-cancel-delete-account">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDeleteAccount}
                      disabled={deleting}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      data-testid="button-confirm-delete-account"
                    >
                      {deleting ? "Deleting…" : "Yes, delete my account"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
