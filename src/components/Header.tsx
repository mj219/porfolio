"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certs" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update scroll progress
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
      
      // Update active section based on scroll position
      const sections = NAV_LINKS.map(link => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent">
        <div 
          className="h-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)] transition-all duration-150"
          style={{ 
            width: `${scrollProgress}%`,
            boxShadow: '0 0 20px var(--glow-primary)'
          }}
        />
      </div>

      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-strong py-3"
            : "bg-transparent py-5"
        }`}
        style={{
          animation: mounted ? "fadeInDown 0.6s ease-out" : "none",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="#"
            className="group relative font-display text-xl font-bold tracking-tight text-[var(--foreground)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="hidden sm:inline">Mark Jovan</span>
              <span className="sm:hidden">MJ</span>
            </span>
            <span className="absolute -inset-2 rounded-lg bg-white/5 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-[var(--accent)]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
                style={{
                  animation: mounted ? `fadeInDown 0.4s ease-out ${i * 0.05}s both` : "none",
                }}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-[var(--accent)]" 
                    style={{ boxShadow: '0 0 10px var(--glow-primary)' }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:block">
              <Button variant="accent" size="sm" className="btn-glow group gap-2">
                <span>Hire me</span>
                <span className="inline-flex h-2 w-2 rounded-full bg-white/80 group-hover:animate-ping" />
              </Button>
            </a>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="relative h-10 w-10 p-0 md:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="absolute inset-0 rounded-lg border border-[var(--border)] transition-colors hover:border-[var(--accent)]/50" />
              {open ? (
                <X className="h-5 w-5 transition-transform" />
              ) : (
                <Menu className="h-5 w-5 transition-transform" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`absolute left-0 right-0 top-full overflow-hidden transition-all duration-500 md:hidden ${
            open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav
            className="glass-strong mx-4 my-2 rounded-2xl border border-[var(--border)] p-4"
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <li 
                  key={link.href}
                  style={{
                    animation: open ? `fadeInUp 0.3s ease-out ${i * 0.05}s both` : "none",
                  }}
                >
                  <a
                    href={link.href}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-all ${
                      activeSection === link.href.replace("#", "")
                        ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                        : "text-[var(--foreground)] hover:bg-white/5"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      activeSection === link.href.replace("#", "")
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--muted)]"
                    }`} />
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 pt-2 border-t border-[var(--border)]">
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] px-4 py-3 font-medium text-white transition-all hover:opacity-90"
                  onClick={() => setOpen(false)}
                >
                  Get in touch
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

// Client-side scroll progress component
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setProgress((scrolled / scrollHeight) * 100);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent">
      <div 
        className="h-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)]"
        style={{ 
          width: `${progress}%`,
          boxShadow: '0 0 20px var(--glow-primary)'
        }}
      />
    </div>
  );
}
