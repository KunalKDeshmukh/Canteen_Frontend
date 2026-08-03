import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OrderSuccess() {
  const tokenNumber = `A-${Math.floor(10 + Math.random() * 89)}`;

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-primary/5 via-background to-background">
      <motion.div
        className="w-full max-w-xs sm:max-w-sm text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.1 }}
          className="flex justify-center mb-5 sm:mb-6"
        >
          <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-brand-green/10 flex items-center justify-center">
            <CheckCircle className="h-8 w-8 sm:h-10 sm:w-10 text-brand-green" />
          </div>
        </motion.div>

        <h1
          className="font-display text-xl sm:text-2xl font-semibold mb-2 sm:mb-3"
          data-testid="text-success-heading"
        >
          Order Placed Successfully!
        </h1>

        <p className="text-muted-foreground text-sm mb-6">
          Show this token at the counter to collect your food.
        </p>

        {/* Signature: order token */}
        <motion.div
          className="mx-auto mb-8 w-48 sm:w-52"
          initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: "spring", stiffness: 150, damping: 16, delay: 0.25 }}
        >
          <div className="token-ring aspect-square w-full p-3 shadow-xl">
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-full border border-dashed border-primary/30 bg-card text-center">
              <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground uppercase">Your Token</span>
              <span className="font-display text-4xl sm:text-5xl font-bold text-primary" data-testid="text-token-number">
                {tokenNumber}
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground uppercase">Ready shortly</span>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col gap-3">
          <Link href="/restaurants">
            <Button className="w-full" data-testid="button-order-more">
              Order More Items
            </Button>
          </Link>
          <Link href="/orders">
            <Button variant="outline" className="w-full" data-testid="button-view-orders">
              View My Orders
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
