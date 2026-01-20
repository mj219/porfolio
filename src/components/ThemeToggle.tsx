"use client";

import { Sparkles } from "lucide-react";

export function ThemeToggle() {
  // Dark mode is forced, so this is just a decorative element
  return (
    <div className="group relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] transition-all hover:border-[var(--accent)]/50 hover:bg-white/5">
      <Sparkles className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:scale-110" />
      <span className="absolute inset-0 rounded-lg bg-[var(--accent)]/10 opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
