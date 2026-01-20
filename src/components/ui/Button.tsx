"use client";

import { ButtonHTMLAttributes, forwardRef, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent" | "glow";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  magnetic?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, magnetic = false, children, disabled, onMouseMove, onMouseLeave, style, ...props }, ref) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
      if (!magnetic || !buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.2;
      const deltaY = (e.clientY - centerY) * 0.2;
      setPosition({ x: deltaX, y: deltaY });
      onMouseMove?.(e);
    }, [magnetic, onMouseMove]);

    const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
      setPosition({ x: 0, y: 0 });
      onMouseLeave?.(e);
    }, [onMouseLeave]);

    const baseClasses = cn(
      "relative inline-flex items-center justify-center font-medium transition-all duration-300",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
      "disabled:pointer-events-none disabled:opacity-50",
      "overflow-hidden group"
    );
    
    const variants = {
      primary: cn(
        "bg-white text-[var(--background)] rounded-xl",
        "hover:bg-white/90",
        "focus-visible:ring-white"
      ),
      accent: cn(
        "bg-[var(--accent)] text-white rounded-xl",
        "hover:bg-[var(--accent-hover)]",
        "focus-visible:ring-[var(--accent)]",
        "shadow-lg shadow-[var(--accent)]/20",
        "hover:shadow-xl hover:shadow-[var(--accent)]/30"
      ),
      secondary: cn(
        "bg-white/5 text-[var(--foreground)] rounded-xl border border-[var(--border)]",
        "hover:bg-white/10 hover:border-[var(--accent)]/30",
        "focus-visible:ring-[var(--accent)]"
      ),
      outline: cn(
        "border border-[var(--border)] bg-transparent text-[var(--foreground)] rounded-xl",
        "hover:bg-white/5 hover:border-[var(--accent)]/50",
        "focus-visible:ring-[var(--accent)]"
      ),
      ghost: cn(
        "text-[var(--foreground)] rounded-xl",
        "hover:bg-white/5",
        "focus-visible:ring-[var(--accent)]"
      ),
      glow: cn(
        "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] text-white rounded-xl",
        "hover:opacity-90",
        "focus-visible:ring-[var(--accent)]",
        "shadow-lg shadow-[var(--accent)]/30",
        "hover:shadow-xl hover:shadow-[var(--accent)]/40"
      ),
    };

    const sizes = {
      sm: "h-9 px-4 text-sm rounded-lg",
      md: "h-11 px-5 text-sm rounded-xl",
      lg: "h-13 px-7 text-base rounded-xl",
    };

    const mergedRef = (node: HTMLButtonElement) => {
      buttonRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    return (
      <button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          magnetic && "cursor-pointer",
          className
        )}
        ref={mergedRef}
        disabled={disabled || loading}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          ...style,
          transform: magnetic ? `translate(${position.x}px, ${position.y}px)` : undefined,
        }}
        {...props}
      >
        {/* Shimmer effect */}
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shimmer" />
        
        {/* Content */}
        <span className="relative z-10 flex items-center gap-2">
          {loading && (
            <svg
              className="h-4 w-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}
          {children}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";

// Icon Button component
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = "default", size = "md", children, ...props }, ref) => {
    const variants = {
      default: "bg-white/5 text-[var(--foreground)] hover:bg-white/10 hover:text-[var(--accent)]",
      ghost: "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-white/5",
      outline: "border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)]/50 hover:bg-white/5",
    };

    const sizes = {
      sm: "h-8 w-8",
      md: "h-10 w-10",
      lg: "h-12 w-12",
    };

    return (
      <button
        className={cn(
          "relative inline-flex items-center justify-center rounded-xl transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
          "disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";

export { Button, IconButton };
