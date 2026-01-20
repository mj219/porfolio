"use client";

import { useEffect, useRef, useState } from "react";
import { Layers, Zap, Database, Wrench, Code2 } from "lucide-react";
import type { Skill } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORY_CONFIG: Record<string, { label: string; icon: React.ElementType; gradient: string }> = {
  frontend: { 
    label: "Frontend", 
    icon: Layers, 
    gradient: "from-cyan-500/20 to-blue-500/20" 
  },
  backend: { 
    label: "Backend", 
    icon: Zap, 
    gradient: "from-purple-500/20 to-pink-500/20" 
  },
  database: { 
    label: "Database", 
    icon: Database, 
    gradient: "from-emerald-500/20 to-teal-500/20" 
  },
  devops: { 
    label: "DevOps", 
    icon: Code2, 
    gradient: "from-orange-500/20 to-amber-500/20" 
  },
  tools: { 
    label: "Tools", 
    icon: Wrench, 
    gradient: "from-rose-500/20 to-red-500/20" 
  },
  languages: { 
    label: "Languages", 
    icon: Code2, 
    gradient: "from-indigo-500/20 to-violet-500/20" 
  },
};

const LEVEL_STYLES: Record<string, { bg: string; text: string; glow: string }> = {
  expert: {
    bg: "bg-emerald-500/10 border-emerald-500/30",
    text: "text-emerald-400",
    glow: "shadow-emerald-500/20",
  },
  advanced: {
    bg: "bg-blue-500/10 border-blue-500/30",
    text: "text-blue-400",
    glow: "shadow-blue-500/20",
  },
  intermediate: {
    bg: "bg-amber-500/10 border-amber-500/30",
    text: "text-amber-400",
    glow: "shadow-amber-500/20",
  },
  beginner: {
    bg: "bg-slate-500/10 border-slate-500/30",
    text: "text-slate-400",
    glow: "shadow-slate-500/20",
  },
};

function groupByCategory(skills: Skill[]) {
  return skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const cat = skill.category || "tools";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});
}

interface SkillsProps {
  skills: Skill[];
}

function SkillBadge({ skill, delay, isVisible }: { skill: Skill; delay: number; isVisible: boolean }) {
  const levelStyle = LEVEL_STYLES[skill.level] || LEVEL_STYLES.beginner;
  
  return (
    <span
      className={cn(
        "animate-skill-item inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium",
        "hover:scale-105 hover:shadow-lg cursor-default transition-all duration-300",
        levelStyle.bg,
        levelStyle.text,
        levelStyle.glow,
        isVisible && "is-visible"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
      {skill.name}
    </span>
  );
}

function SkillCard({ 
  category, 
  items, 
  index, 
  isVisible 
}: { 
  category: string; 
  items: Skill[]; 
  index: number; 
  isVisible: boolean;
}) {
  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.tools;
  const Icon = config.icon;

  return (
    <div 
      className={cn(
        "animate-skill-item skill-card glass-card group h-full rounded-2xl p-6",
        isVisible && "is-visible"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
          config.gradient
        )}>
          <Icon className="h-6 w-6 text-[var(--foreground)]" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
            {config.label}
          </h3>
          <p className="text-xs text-[var(--muted)]">
            {items.length} skill{items.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Skills list with staggered animation */}
      <div className="flex flex-wrap gap-2">
        {items.map((skill, skillIndex) => (
          <SkillBadge 
            key={skill.id} 
            skill={skill} 
            delay={(index * 150) + (skillIndex * 50)}
            isVisible={isVisible}
          />
        ))}
      </div>
    </div>
  );
}

export function Skills({ skills }: SkillsProps) {
  const grouped = groupByCategory(skills);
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
      id="skills"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-6xl">
        <div 
          className={cn(
            "animate-skill-item",
            isVisible && "is-visible"
          )}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
              <Code2 className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              Expertise
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            Skills &{" "}
            <span className="text-gradient">Technologies</span>
          </h2>
          
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        {/* Skills grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(grouped).map(([category, items], index) => (
            <SkillCard
              key={category}
              category={category}
              items={items}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Skill level legend */}
        <div 
          className={cn(
            "animate-skill-item mt-12",
            isVisible && "is-visible"
          )}
          style={{ transitionDelay: "600ms" }}
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <span className="text-[var(--muted)]">Proficiency:</span>
            {Object.entries(LEVEL_STYLES).map(([level, style]) => (
              <div key={level} className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", style.bg.replace('/10', '/50'))} />
                <span className={cn("capitalize", style.text)}>{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
