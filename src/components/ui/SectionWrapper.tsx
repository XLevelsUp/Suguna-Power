import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  alt?: boolean;  // alternate dark shade
}

export function SectionWrapper({ children, className = "", id, alt = false }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={[
        "py-16 md:py-24",
        alt ? "bg-brand-black-muted" : "bg-brand-black",
        className,
      ].join(" ")}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;  // part of title to highlight in yellow
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({ eyebrow, title, highlight, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center mb-12 md:mb-16" : "mb-10"}>
      {eyebrow && (
        <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {highlight ? (
          <>
            {title}{" "}
            <span className="text-gradient">{highlight}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-brand-gray text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
