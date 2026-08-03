import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ScrollText } from "lucide-react";

export function LegalLayout({
  title,
  updated,
  icon: Icon = ScrollText,
  children,
}: {
  title: string;
  updated?: string;
  icon?: typeof ScrollText;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-12">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold">{title}</h1>
          {updated && (
            <p className="text-xs sm:text-sm text-muted-foreground mt-2">Last updated: {updated}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-2xl border bg-card shadow-sm p-5 sm:p-8 space-y-6 legal-content"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-base sm:text-lg font-semibold mb-2 text-foreground">{heading}</h2>
      <div className="text-sm text-muted-foreground leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
