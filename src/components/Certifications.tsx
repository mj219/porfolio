"use client";

import { useRef, useState, useEffect } from "react";
import { Award, Calendar, CheckCircle2, ExternalLink } from "lucide-react";
import type { Certification } from "@/types";
import { cn } from "@/lib/utils";

interface CertificationsProps {
  certifications: Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="certifications" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-4xl">
        <div 
          className={cn(
            "animate-cert-card",
            isVisible && "is-visible"
          )}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
              <Award className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Achievements
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Certificates &{" "}
            <span className="text-gradient">Awards</span>
          </h2>
          
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Workshops, conferences, and professional certifications.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className={cn(
                "animate-cert-card cert-card glass-card group flex flex-col rounded-2xl p-5 transition-all h-full hover:border-[var(--accent)]/30",
                isVisible && "is-visible"
              )}
              style={{ transitionDelay: `${150 + (index * 100)}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div 
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-secondary)]/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6",
                    isVisible ? "scale-100 rotate-0" : "scale-0 rotate-12"
                  )}
                  style={{ transitionDelay: `${200 + (index * 100)}ms` }}
                >
                  <Award className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <span 
                  className={cn(
                    "flex items-center gap-1.5 rounded-full bg-[var(--accent)]/10 px-2.5 py-1 text-xs text-[var(--accent)] transition-all duration-500",
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  )}
                  style={{ transitionDelay: `${250 + (index * 100)}ms` }}
                >
                  <Calendar className="h-3 w-3" />
                  {cert.year}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-display text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                  {cert.name}
                </h3>
              </div>

              {/* Footer */}
              <div 
                className={cn(
                  "mt-4 flex items-center justify-between pt-4 border-t border-[var(--border)] transition-all duration-500",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: `${300 + (index * 100)}ms` }}
              >
                <div className="flex items-center gap-2 text-xs text-[var(--accent-tertiary)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified</span>
                </div>
                
                <button className="flex items-center gap-1 text-xs text-[var(--muted)] opacity-0 transition-opacity group-hover:opacity-100">
                  <span>View</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div 
          className={cn(
            "animate-cert-card mt-12",
            isVisible && "is-visible"
          )}
          style={{ transitionDelay: "600ms" }}
        >
          <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl glass-card p-6">
            <div 
              className={cn(
                "text-center transition-all duration-700",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
              )}
              style={{ transitionDelay: "700ms" }}
            >
              <p className="font-display text-3xl font-bold text-[var(--accent)]">
                {certifications.length}
              </p>
              <p className="text-sm text-[var(--muted)]">Certifications</p>
            </div>
            <div className="h-10 w-px bg-[var(--border)]" />
            <div 
              className={cn(
                "text-center transition-all duration-700",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
              )}
              style={{ transitionDelay: "800ms" }}
            >
              <p className="font-display text-3xl font-bold text-[var(--accent-secondary)]">
                {new Set(certifications.map(c => c.year)).size}
              </p>
              <p className="text-sm text-[var(--muted)]">Years Active</p>
            </div>
            <div className="h-10 w-px bg-[var(--border)]" />
            <div 
              className={cn(
                "text-center transition-all duration-700",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
              )}
              style={{ transitionDelay: "900ms" }}
            >
              <p className="font-display text-3xl font-bold text-[var(--accent-tertiary)]">
                100%
              </p>
              <p className="text-sm text-[var(--muted)]">Completion Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
