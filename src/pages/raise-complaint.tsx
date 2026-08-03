import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Copy, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useComplaints } from "@/context/ComplaintsContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { ApiError } from "@/lib/api";

const categories = [
  "Order Not Received",
  "Wrong / Incomplete Order",
  "Food Quality Issue",
  "Payment / Refund Issue",
  "App or Website Issue",
  "Other",
];

export function RaiseComplaint() {
  const { toast } = useToast();
  const { user } = useAuth();
  const { raiseComplaint } = useComplaints();
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    category: "",
    orderId: "",
    description: "",
  });
  const [complaintId, setComplaintId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.category) {
      toast({ title: "Please select a category", variant: "destructive" });
      return;
    }
    try {
      const complaint = await raiseComplaint(form);
      setComplaintId(complaint.id);
    } catch (err) {
      toast({
        title: "Couldn't submit complaint",
        description: err instanceof ApiError ? err.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  }

  function copyId() {
    if (!complaintId) return;
    navigator.clipboard.writeText(complaintId);
    toast({ title: "Copied", description: "Complaint ID copied to clipboard." });
  }

  if (complaintId) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md rounded-2xl border bg-card shadow-sm p-6 sm:p-8 text-center"
        >
          <div className="h-14 w-14 rounded-full bg-brand-green/15 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-7 w-7 text-brand-green" />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-semibold">Complaint Submitted</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Our support team will review it shortly. Save your complaint ID to track its status.
          </p>

          <div className="mt-5 rounded-xl border border-dashed bg-muted/40 p-4 flex items-center justify-between gap-3">
            <span className="font-mono font-bold text-primary text-lg" data-testid="text-complaint-id">
              {complaintId}
            </span>
            <Button size="icon" variant="ghost" onClick={copyId} data-testid="button-copy-complaint-id">
              <Copy className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-col gap-3 mt-6">
            <Link href={`/track-complaint?id=${complaintId}`}>
              <Button className="w-full gap-2" data-testid="button-track-this-complaint">
                Track This Complaint <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/help-center">
              <Button variant="outline" className="w-full" data-testid="button-back-to-help">
                Back to Help Center
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-12">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Raise a Complaint</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Let us know what went wrong and we'll look into it right away.
          </p>
        </motion.div>

        <div className="rounded-2xl border bg-card shadow-sm p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  data-testid="input-complaint-name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  data-testid="input-complaint-email"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="category">Complaint Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger id="category" data-testid="select-complaint-category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="orderId">Order ID (optional)</Label>
                <Input
                  id="orderId"
                  value={form.orderId}
                  onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                  placeholder="e.g. ORD-ABC123"
                  data-testid="input-complaint-order-id"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Describe the Issue</Label>
              <Textarea
                id="description"
                required
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Please share as much detail as possible..."
                data-testid="textarea-complaint-description"
              />
            </div>

            <Button type="submit" className="w-full" data-testid="button-complaint-submit">
              Submit Complaint
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
