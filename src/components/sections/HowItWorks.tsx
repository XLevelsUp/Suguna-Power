import { HOW_IT_WORKS } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { ArrowRight } from "lucide-react";

export function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works">
      <SectionHeading
        eyebrow="Simple Process"
        title="Up & Running in"
        highlight="3 Easy Steps"
        subtitle="We make switching to reliable home power effortless. No technical knowledge needed — we handle everything."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Connector line (desktop) */}
        <div className="hidden md:block absolute top-12 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-brand-yellow/20 via-brand-yellow/60 to-brand-yellow/20" />

        {HOW_IT_WORKS.map((step, index) => (
          <div key={step.step} className="relative flex flex-col items-center text-center md:items-start md:text-left">
            {/* Step number circle */}
            <div className="relative z-10 w-16 h-16 rounded-2xl bg-brand-yellow flex items-center justify-center mb-6 shadow-button">
              <span className="font-heading font-bold text-xl text-brand-black">{step.step}</span>
            </div>

            {/* Mobile arrow connector */}
            {index < HOW_IT_WORKS.length - 1 && (
              <div className="md:hidden flex justify-center w-full -mt-2 mb-4 text-brand-yellow/50">
                <ArrowRight className="w-5 h-5 rotate-90" />
              </div>
            )}

            <h3 className="text-white font-semibold text-xl mb-3">{step.title}</h3>
            <p className="text-brand-gray text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
