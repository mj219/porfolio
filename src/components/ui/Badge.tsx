import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "accent" | "outline" | "glow";
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: cn(
        "bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20",
        "hover:bg-[var(--accent)]/20"
      ),
      secondary: cn(
        "bg-white/5 text-[var(--muted)] border border-[var(--border)]",
        "hover:bg-white/10 hover:text-[var(--foreground)]"
      ),
      accent: cn(
        "bg-gradient-to-r from-[var(--accent)]/20 to-[var(--accent-secondary)]/20",
        "text-[var(--foreground)] border border-[var(--accent)]/30",
        "hover:border-[var(--accent)]/50"
      ),
      outline: cn(
        "border border-[var(--border)] text-[var(--muted)] bg-transparent",
        "hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]"
      ),
      glow: cn(
        "bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30",
        "shadow-sm shadow-[var(--accent)]/10",
        "hover:shadow-md hover:shadow-[var(--accent)]/20"
      ),
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
          "transition-all duration-200",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

// Tech badge with icon support
interface TechBadgeProps extends HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
}

const TechBadge = forwardRef<HTMLDivElement, TechBadgeProps>(
  ({ className, icon, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5",
        "bg-white/5 text-[var(--foreground)] border border-[var(--border)]",
        "text-xs font-medium",
        "transition-all duration-200",
        "hover:bg-white/10 hover:border-[var(--accent)]/30",
        className
      )}
      {...props}
    >
      {icon && <span className="text-[var(--accent)]">{icon}</span>}
      {children}
    </div>
  )
);

TechBadge.displayName = "TechBadge";

// Status badge with animated dot
interface StatusBadgeProps extends HTMLAttributes<HTMLDivElement> {
  status?: "online" | "offline" | "busy" | "away";
}

const StatusBadge = forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ className, status = "online", children, ...props }, ref) => {
    const statusColors = {
      online: "bg-[var(--accent-tertiary)]",
      offline: "bg-[var(--muted)]",
      busy: "bg-red-500",
      away: "bg-amber-500",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3 py-1.5",
          "bg-white/5 text-[var(--foreground)] border border-[var(--border)]",
          "text-xs font-medium",
          className
        )}
        {...props}
      >
        <span className="relative flex h-2 w-2">
          {status === "online" && (
            <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-75", statusColors[status])} />
          )}
          <span className={cn("relative inline-flex h-2 w-2 rounded-full", statusColors[status])} />
        </span>
        {children}
      </div>
    );
  }
);

StatusBadge.displayName = "StatusBadge";

export { Badge, TechBadge, StatusBadge };
