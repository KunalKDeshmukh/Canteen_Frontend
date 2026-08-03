import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100dvh-4rem)] w-full flex items-center justify-center px-4 bg-gradient-to-br from-primary/5 via-background to-brand-green/5">
      <div className="text-center max-w-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Compass className="h-8 w-8" />
        </div>
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-2">Error 404</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold mb-2">Wrong counter</h1>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          There's no page here. It may have moved, or the link was mistyped.
        </p>
        <Link href="/">
          <Button data-testid="button-go-home">Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
