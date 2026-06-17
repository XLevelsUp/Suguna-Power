import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "yellow" | "outline" | "dark";
  className?: string;
}

export function Badge({ children, variant = "yellow", className = "" }: BadgeProps) {
  const variants = {
    yellow: "bg-brand-yellow/10 text-brand-yellow border border-brand-yellow/30",
    outline: "border border-brand-black-border text-brand-gray bg-transparent",
    dark:    "bg-brand-black-muted text-brand-gray-light border border-brand-black-border",
  };

  return (
    <span
      className={[
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide",
        variants[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
