import { useState } from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle2, MessageSquareHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const feedbackAreas = [
  "Overall Experience",
  "Food Quality",
  "Order Accuracy",
  "App Usability",
  "Delivery / Pickup Speed",
  "Customer Support",
];

export function Feedback() {
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [area, setArea] = useState("");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      toast({ title: "Please select a rating", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    toast({ title: "Feedback submitted", description: "Thanks for helping us improve CanteenHub!" });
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
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <MessageSquareHeart className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Share Your Feedback</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Your feedback helps us make CanteenHub better for the whole campus.
          </p>
        </motion.div>

        <div className="rounded-2xl border bg-card shadow-sm p-5 sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center text-center py-10 gap-3">
              <CheckCircle2 className="h-10 w-10 text-brand-green" />
              <h2 className="font-display font-semibold text-lg">Thank you!</h2>
              <p className="text-sm text-muted-foreground">Your feedback has been recorded.</p>
              <Button
                variant="outline"
                className="mt-2"
                onClick={() => {
                  setSubmitted(false);
                  setRating(0);
                  setArea("");
                  setComments("");
                }}
                data-testid="button-feedback-another"
              >
                Submit more feedback
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 text-center">
                <Label>How would you rate your experience?</Label>
                <div className="flex justify-center gap-1.5 pt-1" data-testid="rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHovered(star)}
                      onMouseLeave={() => setHovered(0)}
                      className="p-1"
                      data-testid={`button-star-${star}`}
                    >
                      <Star
                        className={`h-8 w-8 transition-colors ${
                          star <= (hovered || rating)
                            ? "fill-primary text-primary"
                            : "text-muted-foreground/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="area">What's this feedback about?</Label>
                <Select value={area} onValueChange={setArea}>
                  <SelectTrigger id="area" data-testid="select-feedback-area">
                    <SelectValue placeholder="Choose an area" />
                  </SelectTrigger>
                  <SelectContent>
                    {feedbackAreas.map((a) => (
                      <SelectItem key={a} value={a}>
                        {a}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="comments">Tell us more (optional)</Label>
                <Textarea
                  id="comments"
                  rows={5}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="What did you like? What could be better?"
                  data-testid="textarea-feedback-comments"
                />
              </div>

              <Button type="submit" className="w-full" data-testid="button-feedback-submit">
                Submit Feedback
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
