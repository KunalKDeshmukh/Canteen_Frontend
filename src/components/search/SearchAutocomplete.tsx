import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Search, UtensilsCrossed, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { vendors, getAllItems } from "@/data/vendors";

type Suggestion = {
  type: "dish" | "vendor";
  id: string;
  label: string;
  sublabel: string;
};

const allItems = getAllItems();

function buildSuggestions(query: string): Suggestion[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();

  const dishMatches: Suggestion[] = allItems
    .filter((i) => i.name.toLowerCase().includes(q))
    .slice(0, 5)
    .map((i) => ({ type: "dish", id: i.id, label: i.name, sublabel: i.vendorName }));

  const vendorMatches: Suggestion[] = vendors
    .filter((v) => v.name.toLowerCase().includes(q) || v.cuisines.some((c) => c.toLowerCase().includes(q)))
    .slice(0, 4)
    .map((v) => ({ type: "vendor", id: v.id, label: v.name, sublabel: v.cuisines.join(", ") }));

  return [...vendorMatches, ...dishMatches].slice(0, 7);
}

interface SearchAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  testId?: string;
}

export function SearchAutocomplete({
  value,
  onChange,
  onSubmit,
  placeholder = "Search dishes or canteens...",
  className = "",
  inputClassName = "",
  testId = "input-search-autocomplete",
}: SearchAutocompleteProps) {
  const [, setLocation] = useLocation();
  const [focused, setFocused] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => buildSuggestions(value), [value]);
  const showDropdown = focused && suggestions.length > 0;

  useEffect(() => setHighlighted(0), [value]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function goTo(s: Suggestion) {
    onChange(s.label);
    setFocused(false);
    if (s.type === "vendor") setLocation(`/restaurant/${s.id}`);
    else setLocation(`/menu?q=${encodeURIComponent(s.label)}`);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!showDropdown) {
      if (e.key === "Enter") onSubmit?.(value);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((h) => (h + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => (h - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      goTo(suggestions[highlighted]);
    } else if (e.key === "Escape") {
      setFocused(false);
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`pl-9 ${inputClassName}`}
        data-testid={testId}
        autoComplete="off"
      />
      {showDropdown && (
        <div className="absolute z-50 top-full mt-1.5 left-0 right-0 rounded-xl border bg-popover shadow-lg overflow-hidden py-1">
          {suggestions.map((s, i) => (
            <button
              key={`${s.type}-${s.id}`}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => goTo(s)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors ${
                i === highlighted ? "bg-muted" : "hover:bg-muted"
              }`}
              data-testid={`suggestion-${s.type}-${s.id}`}
            >
              <span className="shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                {s.type === "dish" ? <UtensilsCrossed className="h-3 w-3" /> : <Store className="h-3 w-3" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{s.label}</span>
                <span className="block truncate text-xs text-muted-foreground">{s.sublabel}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
