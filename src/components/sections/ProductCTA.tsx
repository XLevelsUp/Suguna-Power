import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE, WHATSAPP_URL } from "@/lib/constants";

export function ProductCTA() {
  return (
    <section className="bg-brand-yellow relative overflow-hidden">
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)",
          backgroundSize: "10px 10px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-brand-black/60 text-sm font-semibold uppercase tracking-widest mb-2">
              No Commitment Required
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black leading-tight">
              Find the Right Generator for Your Load
            </h2>
            <p className="mt-3 text-brand-black/70 text-base leading-relaxed">
              Tell us your power requirement and we'll recommend the best generator model at the best price — with transparent quotes, warranty terms, and after-sales support. Zero pressure.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <a
              href={WHATSAPP_URL("Hi! I want a free power consultation for my home.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-black text-brand-yellow px-7 py-4 rounded-xl font-semibold text-base hover:bg-brand-black/80 transition-all duration-200 cursor-pointer shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-black text-brand-black px-7 py-4 rounded-xl font-semibold text-base hover:bg-brand-black/10 transition-all duration-200 cursor-pointer"
            >
              <Phone className="w-5 h-5" />
              Call Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
