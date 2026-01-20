"use client";

import { useRef, useState, useEffect } from "react";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import type { Education as EducationType } from "@/types";
import { cn } from "@/lib/utils";

interface EducationProps {
  education: EducationType[];
}

export function Education({ education }: EducationProps) {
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
      id="education"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-4xl">
        <div 
          className={cn(
            "animate-edu-card",
            isVisible && "is-visible"
          )}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
              <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Academic
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Education &{" "}
            <span className="text-gradient">Training</span>
          </h2>
          
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Academic background and continuous learning journey.
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {education.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "animate-edu-card edu-card glass-card group rounded-2xl p-6 transition-all hover:border-[var(--accent)]/30",
                isVisible && "is-visible"
              )}
              style={{ 
                transitionDelay: `${200 + (index * 150)}ms`,
                transformOrigin: "center top"
              }}
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                {/* Icon */}
                <div 
                  className={cn(
                    "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-secondary)]/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                    isVisible ? "scale-100" : "scale-0"
                  )}
                  style={{ transitionDelay: `${300 + (index * 150)}ms` }}
                >
                  <GraduationCap className="h-8 w-8 text-[var(--accent)]" />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {item.degree}
                      {item.field && (
                        <span className="text-[var(--muted)]"> in {item.field}</span>
                      )}
                    </h3>
                    
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
                      <span className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[var(--accent)]" />
                        <span className="font-medium text-[var(--accent)]">
                          {item.institution}
                        </span>
                      </span>
                      
                      {item.expectedGraduation && (
                        <span className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Expected: {item.expectedGraduation}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status badge */}
                  {item.current && (
                    <div 
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full bg-[var(--accent-tertiary)]/10 px-3 py-1.5 text-sm transition-all duration-500",
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                      )}
                      style={{ transitionDelay: `${400 + (index * 150)}ms` }}
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
                      </span>
                      <span className="text-[var(--accent-tertiary)]">Currently Enrolled</span>
                    </div>
                  )}

                  {/* Decorative element */}
                  <div 
                    className={cn(
                      "flex items-center gap-2 text-xs text-[var(--muted)] transition-all duration-500",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    )}
                    style={{ transitionDelay: `${500 + (index * 150)}ms` }}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Full-time Student</span>
                  </div>
                </div>
              </div>

              {/* Bottom gradient line */}
              <div className="mt-6 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
