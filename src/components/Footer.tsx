"use client";

import { Github, Linkedin, Heart, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export function Footer() {
  const year = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--border)]/30 bg-black/20 backdrop-blur-sm">
      
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo and tagline */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="font-display text-xl font-bold text-[var(--foreground)]">
                Mark Jovan
              </span>
            </div>
            <p className="text-sm text-[var(--muted)]">
              Building digital experiences with passion and precision
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--accent)] hover:bg-white/5"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 transition-transform group-hover:scale-110" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--accent)] hover:bg-white/5"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5 transition-transform group-hover:scale-110" />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />

          {/* Credits */}
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="flex items-center gap-1.5 text-sm text-[var(--muted)]">
              Built with{" "}
              <Heart className="h-4 w-4 fill-red-500 text-red-500 animate-pulse" />{" "}
              using{" "}
              <span className="text-[var(--foreground)]">Next.js</span> &{" "}
              <span className="text-[var(--foreground)]">Tailwind CSS</span>
            </p>
            <p className="text-xs text-[var(--muted)]">
              © {year} Mark Jovan A. Cananca. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]/80 text-[var(--foreground)] backdrop-blur-sm transition-all hover:border-[var(--accent)]/50 hover:text-[var(--accent)] hover:bg-white/5 ${
          showScrollTop ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
