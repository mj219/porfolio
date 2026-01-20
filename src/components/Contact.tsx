"use client";

import { useRef, useState, useEffect } from "react";
import { Mail, Github, Linkedin, MapPin, Phone, Send, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const contactLinks = [
  {
    href: "mailto:canancamarkjovan@gmail.com",
    icon: Mail,
    label: "Email",
    value: "canancamarkjovan@gmail.com",
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    href: "tel:+639056741200",
    icon: Phone,
    label: "Phone",
    value: "+63 905 674 1200",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    href: "https://github.com",
    icon: Github,
    label: "GitHub",
    value: "github.com/markjovan",
    color: "from-purple-500/20 to-pink-500/20",
    external: true,
  },
  {
    href: "https://linkedin.com",
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/markjovan",
    color: "from-blue-500/20 to-indigo-500/20",
    external: true,
  },
];

export function Contact() {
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
      id="contact"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-4xl">
        <div 
          className={cn(
            "animate-contact-item text-center",
            isVisible && "is-visible"
          )}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 transition-all duration-1000",
              isVisible && "glow-pulse-animation"
            )}>
              <Send className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Contact
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Let&apos;s Work{" "}
            <span className="text-gradient">Together</span>
          </h2>
          
          <p className="mt-4 mx-auto max-w-xl text-lg text-[var(--muted)]">
            Interested in collaborating or have a project in mind? 
            I&apos;d love to hear from you and discuss how we can bring your ideas to life.
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {contactLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={cn(
                "animate-contact-item group glass-card flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-[var(--accent)]/30",
                isVisible && "is-visible"
              )}
              style={{ transitionDelay: `${200 + (index * 100)}ms` }}
            >
              <div className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br transition-all duration-500 group-hover:scale-110",
                link.color,
                isVisible && index === 0 && "glow-pulse-animation"
              )}>
                <link.icon className="h-6 w-6 text-[var(--foreground)]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  {link.label}
                </p>
                <p className="mt-1 truncate font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {link.value}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)] opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
            </a>
          ))}
        </div>

        {/* CTA Section */}
        <div 
          className={cn(
            "animate-contact-item mt-12",
            isVisible && "is-visible"
          )}
          style={{ transitionDelay: "600ms" }}
        >
          <div className={cn(
            "glass-card rounded-2xl p-8 text-center relative overflow-hidden transition-all duration-1000",
            isVisible && "glow-pulse-animation"
          )}>
            {/* Decorative gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 via-transparent to-[var(--accent-secondary)]/5" />
            
            <div className="relative">
              <h3 className="font-display text-2xl font-bold text-[var(--foreground)]">
                Ready to start a project?
              </h3>
              
              <p className="mt-3 text-[var(--muted)] max-w-md mx-auto">
                I&apos;m currently open to internships, freelance work, and collaboration opportunities.
              </p>
              
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:canancamarkjovan@gmail.com"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white transition-all hover:bg-[var(--accent-hover)]",
                    isVisible && "btn-glow"
                  )}
                >
                  <Mail className="h-4 w-4" />
                  Send a message
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-3 font-medium text-[var(--foreground)] transition-all hover:border-[var(--accent)]/50 hover:bg-white/5"
                >
                  View my work
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div 
          className={cn(
            "animate-contact-item mt-8 text-center",
            isVisible && "is-visible"
          )}
          style={{ transitionDelay: "800ms" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-[var(--muted)]">
            <MapPin className="h-4 w-4 text-[var(--accent)]" />
            Diversion Road, Brgy. Gulang-Gulang, Lucena City, Philippines
          </div>
        </div>
      </div>
    </section>
  );
}
