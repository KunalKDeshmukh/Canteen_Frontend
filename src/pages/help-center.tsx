import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Search,
  HelpCircle,
  MessageSquareText,
  AlertCircle,
  ListChecks,
  Star,
  Package,
  CreditCard,
  UserCircle,
  ChevronRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";

const topics = [
  {
    icon: Package,
    title: "Orders & Tracking",
    desc: "Track your order status, tokens, and pickup times.",
    href: "/orders",
  },
  {
    icon: CreditCard,
    title: "Payments & Refunds",
    desc: "Payment issues, refund timelines, and cancellations.",
    href: "/refund-policy",
  },
  {
    icon: UserCircle,
    title: "Account & Profile",
    desc: "Manage your profile, addresses, and login details.",
    href: "/profile",
  },
  {
    icon: AlertCircle,
    title: "Raise a Complaint",
    desc: "Report an issue with an order or the platform.",
    href: "/raise-complaint",
  },
  {
    icon: ListChecks,
    title: "Track Complaint Status",
    desc: "Check the progress of a complaint you've raised.",
    href: "/track-complaint",
  },
  {
    icon: Star,
    title: "Give Feedback",
    desc: "Share suggestions or rate your experience.",
    href: "/feedback",
  },
];

const quickLinks = [
  { icon: HelpCircle, label: "Frequently Asked Questions", href: "/faq" },
  { icon: MessageSquareText, label: "Contact Us", href: "/contact-us" },
];

export function HelpCenter() {
  const [query, setQuery] = useState("");

  const filtered = topics.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-background to-brand-green/5 border-b">
        <div className="container mx-auto max-w-4xl px-4 py-10 sm:py-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-display text-2xl sm:text-4xl font-semibold">How can we help you?</h1>
            <p className="text-muted-foreground mt-2 text-sm sm:text-base">
              Search our Help Center or browse topics below
            </p>
            <div className="relative max-w-lg mx-auto mt-6">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for help topics..."
                className="pl-10 h-11 sm:h-12 rounded-full bg-card"
                data-testid="input-help-search"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-10">
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {filtered.map((topic, i) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={topic.href} data-testid={`link-help-${topic.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="rounded-2xl border bg-card shadow-sm hover:shadow-md hover:border-primary/40 transition-all p-5 flex items-start gap-4 cursor-pointer h-full">
                  <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <topic.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-sm sm:text-base">{topic.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{topic.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1" />
                </div>
              </Link>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground col-span-2 text-center py-8">
              No topics matched "{query}". Try a different search or visit our FAQ.
            </p>
          )}
        </div>

        <div className="rounded-2xl border bg-muted/30 p-5 sm:p-6">
          <h2 className="font-display font-semibold mb-3 text-sm sm:text-base">Still need help?</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="flex-1" data-testid={`link-quick-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="rounded-xl border bg-card p-4 flex items-center gap-3 hover:border-primary/40 transition-all cursor-pointer">
                  <link.icon className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm font-medium">{link.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
