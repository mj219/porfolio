"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type AnimationVariant = 
  | "fade-up" 
  | "fade-down" 
  | "fade-left" 
  | "fade-right" 
  | "scale" 
  | "blur" 
  | "rotate"
  | "slide-up"
  | "slide-down";

interface AnimateOnScrollProps {
  children: React.ReactNode;
  className?: string;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  stagger?: boolean;
  staggerDelay?: number;
}

const variantStyles: Record<AnimationVariant, { initial: string; visible: string }> = {
  "fade-up": {
    initial: "opacity-0 translate-y-12",
    visible: "opacity-100 translate-y-0",
  },
  "fade-down": {
    initial: "opacity-0 -translate-y-12",
    visible: "opacity-100 translate-y-0",
  },
  "fade-left": {
    initial: "opacity-0 translate-x-12",
    visible: "opacity-100 translate-x-0",
  },
  "fade-right": {
    initial: "opacity-0 -translate-x-12",
    visible: "opacity-100 translate-x-0",
  },
  "scale": {
    initial: "opacity-0 scale-90",
    visible: "opacity-100 scale-100",
  },
  "blur": {
    initial: "opacity-0 blur-lg scale-95",
    visible: "opacity-100 blur-0 scale-100",
  },
  "rotate": {
    initial: "opacity-0 rotate-6 scale-95",
    visible: "opacity-100 rotate-0 scale-100",
  },
  "slide-up": {
    initial: "opacity-0 translate-y-20",
    visible: "opacity-100 translate-y-0",
  },
  "slide-down": {
    initial: "opacity-0 -translate-y-20",
    visible: "opacity-100 translate-y-0",
  },
};

export function AnimateOnScroll({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.1,
  rootMargin = "0px 0px -80px 0px",
  once = true,
  stagger = false,
  staggerDelay = 100,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once]);

  const styles = variantStyles[variant];

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all will-change-transform",
        isVisible ? styles.visible : styles.initial,
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      {children}
    </div>
  );
}

// Staggered children animation wrapper
interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  variant?: AnimationVariant;
  threshold?: number;
  rootMargin?: string;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 100,
  variant = "fade-up",
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  const styles = variantStyles[variant];

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <div
              key={index}
              className={cn(
                "transition-all will-change-transform",
                isVisible ? styles.visible : styles.initial
              )}
              style={{
                transitionDuration: "700ms",
                transitionDelay: `${index * staggerDelay}ms`,
                transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
              }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
  );
}

// Reveal animation for text or elements
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clipPaths = {
    up: {
      initial: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    },
    down: {
      initial: "polygon(0 0, 100% 0, 100% 0, 0 0)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    },
    left: {
      initial: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    },
    right: {
      initial: "polygon(0 0, 0 0, 0 100%, 0 100%)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    },
  };

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div
        style={{
          clipPath: isVisible ? clipPaths[direction].visible : clipPaths[direction].initial,
          transition: `clip-path 0.8s cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Parallax scroll effect
interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down";
}

export function Parallax({
  children,
  className,
  speed = 0.5,
  direction = "up",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const movement = (scrollProgress - 0.5) * speed * 100;
      setOffset(direction === "up" ? -movement : movement);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed, direction]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      <div
        style={{
          transform: `translateY(${offset}px)`,
          transition: "transform 0.1s linear",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Floating animation
interface FloatProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
  delay?: number;
}

export function Float({
  children,
  className,
  duration = 6,
  distance = 20,
  delay = 0,
}: FloatProps) {
  return (
    <div
      className={className}
      style={{
        animation: `float ${duration}s ease-in-out ${delay}s infinite`,
      }}
    >
      {children}
    </div>
  );
}
