"use client";

import { User, Code2, ExternalLink } from "lucide-react";
import { ProfileImage } from "@/components/ProfileImage";
import { AnimateOnScroll, Parallax } from "@/components/AnimateOnScroll";

const highlights = [
  { label: "Focus", value: "Web Development" },
  { label: "Stack", value: "PHP, MySQL, HTML, CSS" },
  { label: "Status", value: "IT Student" },
  { label: "Available", value: "For Internship" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >

      <div className="relative mx-auto max-w-6xl">
        <AnimateOnScroll variant="fade-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
              <User className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Introduction
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            About{" "}
            <span className="text-gradient">Me</span>
          </h2>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Image side */}
          <AnimateOnScroll variant="fade-right" delay={200}>
            <div className="relative mx-auto max-w-md lg:mx-0">
              {/* Background decoration */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[var(--accent)]/20 via-[var(--accent-secondary)]/10 to-transparent blur-2xl" />
              
              {/* Main image container */}
              <div className="glass-card relative overflow-hidden rounded-2xl p-2">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <ProfileImage alt="Mark Jovan A. Cananca" className="object-cover" />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 rounded-xl bg-black/60 px-4 py-3 backdrop-blur-md">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/20">
                        <Code2 className="h-4 w-4 text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Mark Jovan</p>
                        <p className="text-xs text-white/60">Web Developer</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              </div>
            </AnimateOnScroll>

          {/* Content side */}
          <div className="space-y-8">
            <AnimateOnScroll variant="fade-left" delay={300}>
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-[var(--muted)]">
                  I&apos;m{" "}
                  <span className="font-medium text-[var(--foreground)]">Mark Jovan A. Cananca</span>, 
                  a Bachelor of Science in Information Technology student at{" "}
                  <span className="text-[var(--accent)]">St. Anne College Lucena, Inc.</span>, 
                  with expected graduation in 2026.
                </p>
                <p className="text-lg leading-relaxed text-[var(--muted)]">
                  I focus on web development—building systems that solve real problems, 
                  from student clearance flows to responsive interfaces. My experience includes 
                  working with <span className="text-[var(--accent)]">PHP</span>,{" "}
                  <span className="text-[var(--accent)]">MySQL</span>, and modern frontend technologies.
                </p>
                <p className="text-lg leading-relaxed text-[var(--muted)]">
                  I&apos;m passionate about clean code, user-centered design, and continuous learning. 
                  Currently exploring digital security and emerging technologies through academic 
                  training and personal projects.
                </p>
              </div>
            </AnimateOnScroll>

            {/* Highlights grid */}
            <AnimateOnScroll variant="fade-up" delay={400}>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((item, i) => (
                  <div
                    key={item.label}
                    className="glass-card group rounded-xl p-4 transition-all hover:border-[var(--accent)]/30"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            {/* CTA */}
            <AnimateOnScroll variant="fade-up" delay={500}>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white transition-all hover:bg-[var(--accent-hover)] btn-glow"
                >
                  Let&apos;s connect
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-3 font-medium text-[var(--foreground)] transition-all hover:border-[var(--accent)]/50 hover:bg-white/5"
                >
                  View my work
                </a>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
