"use client";

import { useState, useRef, useEffect } from "react";
import { ExternalLink, Github, ArrowUpRight, Folder } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-cyan-500/20 via-blue-500/10 to-purple-500/20",
  "from-purple-500/20 via-pink-500/10 to-rose-500/20",
  "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
  "from-orange-500/20 via-amber-500/10 to-yellow-500/20",
  "from-blue-500/20 via-indigo-500/10 to-violet-500/20",
  "from-rose-500/20 via-red-500/10 to-orange-500/20",
];

interface ProjectsProps {
  projects: Project[];
}

function ProjectCard({ project, index, isVisible }: { project: Project; index: number; isVisible: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn(
        "animate-project-card project-card group relative flex h-full flex-col overflow-hidden rounded-2xl",
        "glass-card cursor-pointer",
        isVisible && "is-visible"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient background */}
      <div
        className={cn(
          "relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br",
          GRADIENTS[index % GRADIENTS.length]
        )}
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 bg-grid opacity-30" />
        
        {/* Floating orbs */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/5 blur-2xl transition-transform duration-700 group-hover:translate-x-4 group-hover:translate-y-4" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4" />
        
        {/* Project icon */}
        <div className="relative z-10 flex flex-col items-center gap-3 transition-transform duration-500 group-hover:scale-110">
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm transition-all duration-500 group-hover:bg-white/20">
            <Folder className="h-10 w-10 text-[var(--foreground)]/70" />
          </div>
          <span className="font-display text-5xl font-bold text-[var(--foreground)]/10 transition-all duration-500 group-hover:text-[var(--foreground)]/20">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Reveal overlay on hover */}
        <div className={cn(
          "absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-all duration-500",
          isHovered ? "opacity-100" : "opacity-0"
        )}>
          <div className="flex gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:scale-110"
                onClick={(e) => e.stopPropagation()}
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:scale-110"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--muted)] transition-all duration-300 group-hover:text-[var(--accent)] group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)] line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="badge-glow text-xs">
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{project.techStack.length - 4}
            </Badge>
          )}
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}

export function Projects({ projects }: ProjectsProps) {
  const featured = projects.filter((p) => p.featured).slice(0, 6);
  const displayProjects = featured.length > 0 ? featured : projects.slice(0, 6);
  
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
      id="projects"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-6xl">
        <div 
          className={cn(
            "animate-project-card",
            isVisible && "is-visible"
          )}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
              <Folder className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Portfolio
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Featured{" "}
            <span className="text-gradient">Projects</span>
          </h2>
          
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            A collection of academic and personal projects showcasing my skills in web development.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isVisible={isVisible} />
          ))}
        </div>

        {/* View all projects button */}
        {projects.length > 6 && (
          <div 
            className={cn(
              "animate-project-card mt-12 text-center",
              isVisible && "is-visible"
            )}
            style={{ transitionDelay: "600ms" }}
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-6 py-3 font-medium text-[var(--foreground)] transition-all hover:border-[var(--accent)]/50 hover:bg-white/10"
            >
              View all projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
