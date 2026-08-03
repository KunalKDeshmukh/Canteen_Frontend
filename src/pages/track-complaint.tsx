import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Search,
  ListChecks,
  CircleDot,
  Loader2,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useComplaints, Complaint, ComplaintStatus } from "@/context/ComplaintsContext";

const steps: { key: ComplaintStatus; label: string; desc: string; icon: typeof CircleDot }[] = [
  { key: "open", label: "Open", desc: "We've received your complaint", icon: CircleDot },
  { key: "in-progress", label: "In Progress", desc: "Our team is looking into it", icon: Loader2 },
  { key: "resolved", label: "Resolved", desc: "Your complaint has been resolved", icon: CheckCircle2 },
];

export function TrackComplaint() {
  const { fetchComplaint } = useComplaints();
  const [inputId, setInputId] = useState("");
  const [searchedId, setSearchedId] = useState<string | null>(null);
  const [complaint, setComplaint] = useState<Complaint | undefined>(undefined);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("id");
    if (prefill) {
      setInputId(prefill);
      setSearchedId(prefill);
    }
  }, []);

  useEffect(() => {
    if (!searchedId) return;
    let cancelled = false;
    fetchComplaint(searchedId)
      .then((c) => {
        if (!cancelled) {
          setComplaint(c);
          setNotFound(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setComplaint(undefined);
          setNotFound(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [searchedId, fetchComplaint]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearchedId(inputId.trim());
  }

  const currentIndex = complaint ? steps.findIndex((s) => s.key === complaint.status) : -1;

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-12">
      <div className="container mx-auto max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <ListChecks className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Track Complaint Status</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Enter your complaint ID to check its current status.
          </p>
        </motion.div>

        <form onSubmit={handleSearch} className="rounded-2xl border bg-card shadow-sm p-5 sm:p-6 mb-6">
          <Label htmlFor="complaintId">Complaint ID</Label>
          <div className="flex gap-2 mt-1.5">
            <Input
              id="complaintId"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              placeholder="e.g. CMP-M1A2B3"
              required
              data-testid="input-complaint-id"
            />
            <Button type="submit" className="shrink-0 gap-2" data-testid="button-track-complaint-search">
              <Search className="h-4 w-4" /> Track
            </Button>
          </div>
        </form>

        {notFound && (
          <div className="rounded-2xl border bg-card shadow-sm p-5 sm:p-6 text-center">
            <p className="text-sm text-muted-foreground">
              We couldn't find a complaint with ID <span className="font-mono font-semibold">{searchedId}</span>.
              Please check and try again.
            </p>
          </div>
        )}

        {complaint && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border bg-card shadow-sm p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="font-mono font-bold text-primary" data-testid="text-tracked-complaint-id">
                  {complaint.id}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Raised on {new Date(complaint.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </div>
              <Badge className="bg-primary/10 text-primary border-none text-xs shrink-0 capitalize">
                {complaint.status.replace("-", " ")}
              </Badge>
            </div>

            <div className="space-y-0 mb-5">
              {steps.map((step, i) => {
                const done = i <= currentIndex;
                const isCurrent = i === currentIndex;
                return (
                  <div key={step.key} className="flex gap-4" data-testid={`complaint-step-${step.key}`}>
                    <div className="flex flex-col items-center">
                      <div
                        className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${
                          done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <step.icon className={`h-4 w-4 ${isCurrent && step.key === "in-progress" ? "animate-spin" : ""}`} />
                      </div>
                      {i < steps.length - 1 && (
                        <div className={`w-0.5 flex-1 min-h-8 ${i < currentIndex ? "bg-primary" : "bg-border"}`} />
                      )}
                    </div>
                    <div className="pb-8">
                      <p className={`font-semibold text-sm ${done ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-muted/40 p-4 space-y-1.5 text-sm">
              <p className="text-muted-foreground"><span className="text-foreground font-medium">Category:</span> {complaint.category}</p>
              {complaint.orderId && (
                <p className="text-muted-foreground"><span className="text-foreground font-medium">Order ID:</span> {complaint.orderId}</p>
              )}
              <p className="text-muted-foreground"><span className="text-foreground font-medium">Description:</span> {complaint.description}</p>
            </div>
          </motion.div>
        )}

        <Link href="/help-center">
          <Button variant="ghost" className="w-full mt-6 gap-2" data-testid="button-back-help-center">
            <ArrowLeft className="h-4 w-4" /> Back to Help Center
          </Button>
        </Link>
      </div>
    </div>
  );
}
