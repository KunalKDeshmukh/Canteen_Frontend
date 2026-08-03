import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = ["All", "Orders", "Payments", "Account", "Complaints"] as const;

const faqs: { category: (typeof categories)[number]; q: string; a: string }[] = [
  {
    category: "Orders",
    q: "How do I place an order on CanteenHub?",
    a: "Browse canteens from the Restaurants page, add items to your cart, and proceed to checkout. Once payment is confirmed, you'll receive a pickup token and can track its status on the Track Order page.",
  },
  {
    category: "Orders",
    q: "What does my pickup token mean?",
    a: "Your token is a unique number generated for each order. Show it at the canteen counter to collect your food once the order status shows \"Ready for Pickup\".",
  },
  {
    category: "Orders",
    q: "Can I modify my order after placing it?",
    a: "Orders cannot be modified once placed. If you need to make a change, cancel within the allowed window (before preparation starts) and place a new order.",
  },
  {
    category: "Orders",
    q: "How long does preparation usually take?",
    a: "Preparation times vary by canteen and order volume, and an estimate is shown at checkout. You can follow live progress — Placed, Preparing, Ready, Collected — on the Track Order page.",
  },
  {
    category: "Payments",
    q: "What payment methods are supported?",
    a: "CanteenHub supports the payment methods shown at checkout, including UPI, cards, and campus wallet balance where available.",
  },
  {
    category: "Payments",
    q: "My payment was deducted but the order didn't go through. What now?",
    a: "This can happen occasionally due to network issues. Please raise a complaint with your transaction details and our team will investigate and refund you if applicable.",
  },
  {
    category: "Payments",
    q: "How long do refunds take?",
    a: "Approved refunds are typically processed within 5–7 business days to your original payment method. See our Refund & Cancellation Policy for full details.",
  },
  {
    category: "Account",
    q: "How do I update my profile or delivery address?",
    a: "Go to your Profile page to edit your name, contact details, and saved addresses at any time.",
  },
  {
    category: "Account",
    q: "I forgot my password. How do I reset it?",
    a: "Use the \"Forgot password\" option on the Login page to reset your password via your registered email.",
  },
  {
    category: "Complaints",
    q: "How do I report an issue with my order?",
    a: "Visit the Raise Complaint page, select a category, and describe the issue along with your order ID if applicable. You'll receive a complaint ID to track progress.",
  },
  {
    category: "Complaints",
    q: "How can I check the status of my complaint?",
    a: "Head to Track Complaint Status and enter your complaint ID to see whether it's Open, In Progress, or Resolved.",
  },
];

export function FAQ() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? faqs : faqs.filter((f) => f.category === active);

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-12">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6 sm:mb-8"
        >
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <HelpCircle className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">Frequently Asked Questions</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Answers to common questions about ordering, payments, and your account.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <Badge
              key={cat}
              onClick={() => setActive(cat)}
              className={`cursor-pointer border-none px-3 py-1.5 text-xs sm:text-sm transition-colors ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
              data-testid={`badge-faq-category-${cat.toLowerCase()}`}
            >
              {cat}
            </Badge>
          ))}
        </div>

        <div className="rounded-2xl border bg-card shadow-sm px-4 sm:px-6">
          <Accordion type="single" collapsible>
            {filtered.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} data-testid={`accordion-faq-${i}`}>
                <AccordionTrigger className="text-sm sm:text-base font-display">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-8 rounded-2xl border bg-muted/30 p-5 sm:p-6 text-center">
          <p className="text-sm text-muted-foreground mb-3">Didn't find what you were looking for?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact-us">
              <Button variant="outline" data-testid="button-faq-contact">Contact Us</Button>
            </Link>
            <Link href="/help-center">
              <Button data-testid="button-faq-help-center">Visit Help Center</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
