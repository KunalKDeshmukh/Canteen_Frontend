import { useState } from "react";
import { useLocation } from "wouter";
import { Save, Image, Phone, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { useStaffAuth } from "@/context/StaffAuthContext";
import { useToast } from "@/hooks/use-toast";
import { ApiError } from "@/lib/api";

/** Profile editing (name, phone, photo) and account deletion — shared by the admin and canteen dashboards. */
export function StaffProfilePanel() {
  const { staff, updateStaffProfile, deleteStaffAccount } = useStaffAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [name, setName] = useState(staff?.name || "");
  const [phone, setPhone] = useState(staff?.phone || "");
  const [photoUrl, setPhotoUrl] = useState(staff?.photoUrl || "");
  const [saved, setSaved] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!staff) return null;

  async function handleSave() {
    try {
      await updateStaffProfile({ name, phone, photoUrl });
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
      toast({ title: "Profile updated" });
    } catch (err) {
      toast({
        title: "Couldn't update profile",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteStaffAccount();
      toast({ title: "Account deleted", description: "Your staff account has been permanently removed." });
      setLocation("/staff-login");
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

  return (
    <div className="space-y-5 max-w-lg">
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Your Profile</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Update your name, phone, and photo
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display text-xl font-bold shrink-0 overflow-hidden">
              {photoUrl ? (
                <img src={photoUrl} alt={name} className="h-full w-full object-cover" />
              ) : (
                name.charAt(0).toUpperCase() || "?"
              )}
            </div>
            <div className="text-sm text-muted-foreground">
              <p>{staff.email}</p>
              <p className="capitalize">{staff.role}{staff.vendorName ? ` · ${staff.vendorName}` : ""}</p>
            </div>
          </div>
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} data-testid="input-staff-name" />
          </div>
          <div>
            <Label className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Add phone number" data-testid="input-staff-phone" />
          </div>
          <div>
            <Label className="flex items-center gap-1.5"><Image className="h-3.5 w-3.5" /> Photo URL</Label>
            <Input value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} placeholder="https://…" data-testid="input-staff-photo-url" />
          </div>
          <div className="flex items-center gap-3 pt-1">
            <Button size="sm" className="gap-1.5" onClick={handleSave} data-testid="button-save-staff-profile">
              <Save className="h-3.5 w-3.5" /> Save changes
            </Button>
            {saved && <p className="text-xs text-brand-green">Saved!</p>}
          </div>
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-destructive">Delete Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-muted-foreground">
            This permanently deletes your staff account. This can't be undone.
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm" className="gap-1.5" data-testid="button-delete-staff-account">
                <UserX className="h-3.5 w-3.5" /> Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete your staff login. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-testid="button-cancel-delete-staff-account">Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={deleting}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-testid="button-confirm-delete-staff-account"
                >
                  {deleting ? "Deleting…" : "Yes, delete my account"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
