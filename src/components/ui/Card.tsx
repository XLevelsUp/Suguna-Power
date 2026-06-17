import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export function Card({ children, className = "", glow = false, hover = true }: CardProps) {
  return (
    <div
      className={[
        "bg-brand-black-card border border-brand-black-border rounded-2xl p-6",
        hover ? "transition-all duration-300 hover:border-brand-yellow/50 hover:-translate-y-1 cursor-pointer" : "",
        glow ? "animate-pulse-glow" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
