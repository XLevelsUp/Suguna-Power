import { Fuel, Volume2, Factory, Zap, Star, Flame, Battery, Shield, Sun } from "lucide-react";
import { FEATURES } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Fuel,
  Volume2,
  Factory,
  Zap,
  Star,
  Flame,
  Battery,
  Shield,
  Sun,
};

export function Features() {
  return (
    <SectionWrapper id="features" alt>
      <SectionHeading
        eyebrow="What We Offer"
        title="Generator Range"
        highlight="For Every Application"
        subtitle="From compact home backup generators to heavy-duty industrial machines — Suguna Power has the right generator for your load."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((feature) => {
          const Icon = ICON_MAP[feature.icon] ?? Zap;
          return (
            <Card key={feature.id} hover>
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center mb-5 transition-all duration-300">
                <Icon className="w-6 h-6 text-brand-yellow" />
              </div>

              {/* Content */}
              <h3 className="text-white font-semibold text-lg mb-2 leading-snug">
                {feature.title}
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Highlight badge */}
              <Badge variant="yellow">{feature.highlight}</Badge>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
