import { ArrowRight, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE, WHATSAPP_URL } from "@/lib/constants";

const TRUST_BULLETS = [
  "Generator manufacturer & dealer in Coimbatore",
  "Supplying across Tamil Nadu",
  "16 models — petrol, silent & industrial",
  "Free site load assessment",
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-brand-black"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(250,204,21,1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-yellow/5 blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-yellow/3 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/30 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
            <span className="text-brand-yellow text-xs font-semibold uppercase tracking-widest">
              Generator Manufacturer &amp; Dealer in Coimbatore
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            Generator Manufacturer{" "}
            <br />
            <span className="text-gradient">in Coimbatore.</span>
          </h1>

          {/* Subtext */}
          <p className="text-brand-gray text-lg sm:text-xl leading-relaxed max-w-2xl mb-8">
            Generator manufacturer &amp; dealer based in Coimbatore — supplying petrol open generators, silent inverter generators,
            industrial heavy-duty (single &amp; three-phase), premium ATS series, and welding generators across Tamil Nadu.
            From 1.3 kVA to 16 kVA. Transparent generator prices, genuine products, and after-sales
            support from Tamil Nadu's most trusted name since 2014.
          </p>

          {/* Trust bullets */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
            {TRUST_BULLETS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-brand-gray text-sm">
                <CheckCircle className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              href={WHATSAPP_URL("Hi! I'd like to know the generator price and get a free quote.")}
              variant="primary"
              size="lg"
              external
            >
              <MessageCircle className="w-5 h-5" />
              Get Generator Price on WhatsApp
            </Button>
            <Button
              href={`tel:${SITE.phone}`}
              variant="secondary"
              size="lg"
            >
              Call {SITE.phoneFormatted}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Address line */}
          <p className="mt-8 text-brand-gray/60 text-sm">
            📍 {SITE.address.full}
          </p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-black to-transparent pointer-events-none" />
    </section>
  );
}
