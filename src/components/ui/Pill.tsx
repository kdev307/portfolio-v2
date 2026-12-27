import type { ReactNode } from "react";

const variants = {
  /** Skills, tech and tags: bright text on a lime-tinted fill. */
  skill:
    "border-accent/40 bg-surface bg-gradient-to-b from-accent/[0.12] to-accent/[0.05] text-text transition-colors duration-200 hover:border-accent hover:text-accent",
  /** Highlighted labels: category, period, current stage. */
  accent: "border-accent/40 bg-accent/[0.06] text-accent",
  neutral: "border-border bg-white/[0.04] text-text",
  muted: "border-border bg-transparent text-muted",
};

const sizes = {
  /** Small uppercase label. */
  label: "px-2.5 py-0.5 text-[10px] uppercase tracking-wide",
  xs: "px-2 py-0.5 text-[11px]",
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1 text-xs",
  lg: "px-4 py-1.5 text-xs",
};

const shapes = {
  round: "rounded-full",
  square: "rounded-md",
};

interface PillProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  shape?: keyof typeof shapes;
  /** Use "li" inside a list. */
  as?: "span" | "li";
  /** For layout, e.g. "shrink-0". Use the props above to change the look. */
  className?: string;
}

/** Every small tag and label on the site. Defaults to a skill tag. */
export function Pill({
  children,
  variant = "skill",
  size = "sm",
  shape = "square",
  as: Tag = "span",
  className = "",
}: PillProps) {
  return (
    <Tag
      className={`inline-flex items-center border font-mono ${variants[variant]} ${sizes[size]} ${shapes[shape]} ${className}`}
    >
      {children}
    </Tag>
  );
}
