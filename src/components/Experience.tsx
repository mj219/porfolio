"use client";

import { useRef, useState, useEffect } from "react";
import { Briefcase, Calendar, MapPin, ArrowRight } from "lucide-react";
import type { Experience } from "@/types";
import { formatDateRange } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ExperienceProps {
  experience: Experience[];
}

export function Experience({ experience }: ExperienceProps) {
  const sorted = [...experience].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  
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
      id="experience" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-4xl">
        <div 
          className={cn(
            "animate-timeline-item",
            isVisible && "is-visible"
          )}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
              <Briefcase className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Career
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Work{" "}
            <span className="text-gradient">Experience</span>
          </h2>
          
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Academic projects and professional development work.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <div className="relative">
            {/* Animated timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-px overflow-hidden md:left-1/2 md:-translate-x-1/2">
              <div 
                className={cn(
                  "animate-timeline-line w-full bg-gradient-to-b from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)]",
                  isVisible && "is-visible"
                )}
                style={{ transitionDelay: "200ms" }}
              />
            </div>

            {sorted.map((job, i) => (
              <div
                key={job.id}
                className={cn(
                  "animate-timeline-item relative pb-16 last:pb-0",
                  isVisible && "is-visible"
                )}
                style={{ transitionDelay: `${300 + (i * 200)}ms` }}
              >
                {/* Timeline dot with pulse */}
                <div className="absolute left-0 top-0 -translate-x-1/2 md:left-1/2">
                  <div className="relative flex h-4 w-4 items-center justify-center">
                    <span 
                      className={cn(
                        "absolute h-4 w-4 rounded-full bg-[var(--accent)] transition-transform duration-500",
                        isVisible ? "scale-100" : "scale-0"
                      )}
                      style={{ transitionDelay: `${400 + (i * 200)}ms` }}
                    />
                    <span 
                      className={cn(
                        "absolute h-8 w-8 rounded-full bg-[var(--accent)]/20 transition-all duration-1000",
                        isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      )}
                      style={{ 
                        transitionDelay: `${500 + (i * 200)}ms`,
                        animation: isVisible ? `pulse-glow 3s ease-in-out ${i * 0.5}s infinite` : "none",
                      }}
                    />
                  </div>
                </div>

                {/* Content card */}
                <div className={`ml-8 md:ml-0 ${i % 2 === 0 ? 'md:mr-[calc(50%+2rem)] md:pr-0' : 'md:ml-[calc(50%+2rem)] md:pl-0'}`}>
                  <div className="exp-card glass-card group rounded-2xl p-6 transition-all hover:border-[var(--accent)]/30">
                    {/* Date badge */}
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)]/10 px-3 py-1 text-sm">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span className="text-[var(--accent)]">
                        {formatDateRange(job.startDate, job.endDate)}
                      </span>
                      {job.current && (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
                        </span>
                      )}
                    </div>

                    {/* Position */}
                    <h3 className="font-display text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {job.position}
                    </h3>

                    {/* Company */}
                    <div className="mt-2 flex items-center gap-2 text-[var(--muted)]">
                      <MapPin className="h-4 w-4" />
                      <span className="font-medium text-[var(--accent)]">
                        {job.company}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-[var(--muted)] leading-relaxed">
                      {job.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={tech} 
                          variant="secondary" 
                          className={cn(
                            "badge-glow text-xs transition-all duration-300",
                            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                          )}
                          style={{ transitionDelay: `${600 + (i * 200) + (techIndex * 50)}ms` }}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Hover indicator */}
                    <div className="mt-6 flex items-center gap-2 text-sm text-[var(--muted)] opacity-0 transition-opacity group-hover:opacity-100">
                      <span>View details</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
