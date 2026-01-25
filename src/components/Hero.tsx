"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";
import { ProfileImage } from "@/components/ProfileImage";
import { Button } from "@/components/ui/Button";

function AnimatedText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="letter-animate inline-block"
          style={{
            animationDelay: isVisible ? `${i * 0.04}s` : "0s",
            opacity: isVisible ? undefined : 0,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8"
    >

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Profile Image with glow ring */}
        <div className={`mb-10 flex justify-center transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="group relative">
            {/* Rotating glow border */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)] opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-500" style={{ animation: "rotate-slow 8s linear infinite" }} />
            <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-white/10 shadow-2xl transition-transform duration-500 hover:scale-105 sm:h-48 sm:w-48">
              <ProfileImage alt="Mark Jovan A. Cananca" />
            </div>
          </div>
        </div>

        {/* Status badge */}
        <div className={`animate-hero-item mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 backdrop-blur-sm`}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
          </span>
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--muted)]">
            IT Student • Web Developer
          </span>
        </div>

        {/* Main heading with letter animation */}
        <h1 className="animate-hero-item font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl flex flex-col items-center">
          <span className="block text-white">
            {mounted && <AnimatedText text="Hi, I'm" delay={300} />}
          </span>
          <span className="block text-white drop-shadow-lg animate-pulse" style={{ animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite, glow 3s ease-in-out infinite" }}>
            {mounted && <AnimatedText text="Mark Jovan" delay={600} />}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-hero-item mt-8 mx-auto max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
          BS Information Technology student at{" "}
          <span className="text-[var(--foreground)]">St. Anne College Lucena</span>. 
          Building web-based systems with{" "}
          <span className="text-[var(--accent)]">PHP</span>,{" "}
          <span className="text-[var(--accent)]">MySQL</span>,{" "}
          <span className="text-[var(--accent)]">HTML</span> &{" "}
          <span className="text-[var(--accent)]">CSS</span>.
        </p>

        {/* CTA Buttons */}
        <div className="animate-hero-item mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href="#projects">
            <Button variant="accent" size="lg" className="group gap-2 btn-glow">
              <span>View my work</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" size="lg" className="btn-magnetic group">
              <span>Get in touch</span>
            </Button>
          </a>
        </div>

        {/* Social Links */}
        <div className="animate-hero-item mt-14 flex justify-center gap-3">
          {[
            { href: "mailto:canancamarkjovan@gmail.com", icon: Mail, label: "Email" },
            { href: "tel:+639056741200", icon: Phone, label: "Phone" },
            { href: "https://github.com", icon: Github, label: "GitHub" },
            { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group relative rounded-full p-3 text-[var(--muted)] transition-all duration-300"
              aria-label={label}
            >
              <span className="absolute inset-0 rounded-full bg-white/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 rounded-full border border-[var(--border)] transition-colors group-hover:border-[var(--accent)]/50" />
              <Icon className="relative h-5 w-5 transition-all duration-300 group-hover:text-[var(--accent)] group-hover:scale-110" />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none" />
    </section>
  );
}
