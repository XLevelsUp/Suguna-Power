import type { Metadata } from "next";
import { LeadFormBody } from "@/components/sections/LeadCaptureForm";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { FAQ } from "@/components/sections/FAQ";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Suguna Power. WhatsApp quotes, free generator recommendation, showroom in Coimbatore. Call +91 73587 12123.",
  keywords: [
    "generator dealer Coimbatore contact",
    "buy generator Coimbatore",
    "Suguna Power contact",
    "generator quote Coimbatore",
  ],
};

const SERVICE_AREAS = [
  "RS Puram", "Peelamedu", "Gandhipuram", "Saibaba Colony",
  "Singanallur", "Ukkadam", "Ganapathy", "Vadavalli",
  "Thudiyalur", "Race Course", "Ramanathapuram", "Sundarapuram",
  "Kovaipudur", "Ondipudur", "Saravanampatti", "Kalapatti",
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      {/* ── Page Hero ── */}
      <div className="relative bg-brand-black border-b border-brand-black-border overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(250,204,21,1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute top-0 left-0 w-[500px] h-[300px] rounded-full bg-brand-yellow/4 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Talk to a{" "}
            <span className="text-gradient">Generator Expert</span>
          </h1>
          <p className="text-brand-gray text-lg leading-relaxed max-w-2xl">
            Whether you know exactly what you need or need guidance choosing the right
            generator — we're here. WhatsApp us for the fastest response.
          </p>
        </div>
      </div>

      {/* ── Contact Info + Form ── */}
      <SectionWrapper id="contact-form">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact details */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Reach Us Directly
            </h2>
            <p className="text-brand-gray text-sm mb-8 leading-relaxed">
              Visit our showroom or get in touch via WhatsApp, phone, or email.
              Our team typically responds within 30 minutes on WhatsApp during business hours.
            </p>
            <ContactInfo showMap />
          </div>

          {/* Right — Lead form */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Send Us Your Requirement
            </h2>
            <p className="text-brand-gray text-sm mb-8 leading-relaxed">
              Fill in the form below and we'll send you a quote via WhatsApp within
              30 minutes. No spam, no unwanted calls.
            </p>
            <div className="bg-brand-black-card border border-brand-black-border rounded-2xl p-8">
              <LeadFormBody />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Service Areas — Yellow Band ── */}
      <div className="bg-brand-yellow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
            <div className="flex-shrink-0">
              <p className="text-brand-black/60 text-xs font-semibold uppercase tracking-widest mb-1">
                Delivery & Service
              </p>
              <p className="text-brand-black font-bold text-2xl leading-tight">
                Serving All of<br />Coimbatore
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="inline-block px-3 py-1.5 bg-brand-black/10 text-brand-black text-xs font-medium rounded-full"
                >
                  {area}
                </span>
              ))}
              <span className="inline-block px-3 py-1.5 bg-brand-black/20 text-brand-black text-xs font-bold rounded-full">
                + All Tamil Nadu (delivery)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ── */}
      <SectionWrapper id="faq" alt>
        <div className="max-w-3xl mx-auto">
          <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3 text-center">
            Common Questions
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-2">
            Generator FAQs
          </h2>
          <p className="text-brand-gray text-base text-center mb-10 max-w-xl mx-auto">
            Everything you need to know before buying a generator in Coimbatore.
          </p>
          <FAQ title="" />
        </div>
      </SectionWrapper>
    </div>
  );
}
