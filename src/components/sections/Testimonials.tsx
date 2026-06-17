import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials" alt>
      <SectionHeading
        eyebrow="Customer Stories"
        title="Trusted by"
        highlight="500+ Families"
        subtitle="Real Coimbatore homeowners share how Suguna Power transformed their homes."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <Card key={i} hover>
            <StarRating count={t.rating} />
            <blockquote className="mt-4 mb-5">
              <p className="text-brand-gray-light text-sm leading-relaxed italic">
                &ldquo;{t.content}&rdquo;
              </p>
            </blockquote>
            <div className="border-t border-brand-black-border pt-4 flex items-center gap-3">
              {/* Avatar initials */}
              <div className="w-9 h-9 rounded-full bg-brand-yellow/20 border border-brand-yellow/30 flex items-center justify-center flex-shrink-0">
                <span className="text-brand-yellow font-bold text-sm">
                  {t.name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{t.name}</p>
                <p className="text-brand-gray text-xs">{t.role}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Google Reviews CTA */}
      <div className="mt-10 text-center">
        <p className="text-brand-gray text-sm">
          Rated <strong className="text-brand-yellow">4.9 / 5</strong> by our customers in Coimbatore
        </p>
      </div>
    </SectionWrapper>
  );
}
