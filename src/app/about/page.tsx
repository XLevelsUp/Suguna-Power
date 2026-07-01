import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield, Users, Clock, Award, MapPin, Wrench,
  Zap, ChevronRight, Star, CheckCircle, Phone, MessageCircle
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SITE, STATS, WHATSAPP_URL } from "@/lib/constants";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "About Suguna Power | Generator Manufacturer & Dealer in Coimbatore, Tamil Nadu",
  description:
    "Suguna Power is a generator manufacturer & Coimbatore's most trusted generator dealer since 2014 — 500+ generators sold across Tamil Nadu, 10+ years of service. Transparent pricing, free load assessment, expert guidance. Serving all of Tamil Nadu.",
  keywords: [
    "Suguna Power",
    "generator manufacturer Coimbatore",
    "generator manufacturer Tamil Nadu",
    "generator dealer Coimbatore",
    "authorized generator dealer Tamil Nadu",
    "best generator company Coimbatore",
    "best generator company Tamil Nadu",
    "trusted generator dealer Coimbatore",
    "generator dealer since 2014",
    "petrol generator dealer Coimbatore",
    "silent generator dealer Coimbatore",
    "industrial generator dealer Tamil Nadu",
    "generator supplier Tamil Nadu",
  ],
};

// ─── Why Choose Us ────────────────────────────────────────────
const WHY_US = [
  {
    icon: Award,
    title: "10+ Years of Experience",
    description:
      "Established in Coimbatore since 2014, we have deep knowledge of local power conditions, grid reliability, and what generator specifications work best for Tamil Nadu's climate.",
  },
  {
    icon: Shield,
    title: "Genuine Products & Warranty",
    description:
      "Every generator we sell is genuine merchandise with manufacturer warranty. We don't deal in grey-market or refurbished machines — what you see is what you get.",
  },
  {
    icon: Users,
    title: "Expert Load Assessment",
    description:
      "Before recommending any generator, we calculate your actual load requirements. We'll never oversell you a bigger machine than you need — or undersell you a unit that can't handle your load.",
  },
  {
    icon: Zap,
    title: "Transparent Pricing",
    description:
      "No hidden charges, no last-minute surprises. Your quote includes the generator price, delivery charges (if applicable), and warranty details — all in writing before you commit.",
  },
  {
    icon: Wrench,
    title: "After-Sales Service",
    description:
      "We have a dedicated service team in Coimbatore for scheduled maintenance, spare parts supply, and breakdown repairs. Reach us via WhatsApp and we'll book your service call same day.",
  },
  {
    icon: MapPin,
    title: "Local Presence",
    description:
      "Our showroom is physically located at 51, Cr. Nanjappa Road, Coimbatore. Walk in, see the generators running, ask questions face-to-face — no pressure, just honest advice.",
  },
];

// ─── Milestones ───────────────────────────────────────────────
const MILESTONES = [
  { year: "2014", event: "Founded in Coimbatore as a generator manufacturer & dealership, focusing on residential generators" },
  { year: "2016", event: "Expanded to industrial and three-phase generator range across Tamil Nadu" },
  { year: "2019", event: "Launched the Silent Inverter series — first manufacturer-dealer in Coimbatore" },
  { year: "2022", event: "Introduced the Premium ATS Series with automatic transfer switch" },
  { year: "2024", event: "Crossed 500+ generator installations across Coimbatore and all of Tamil Nadu" },
];

// ─── Brand Values ─────────────────────────────────────────────
const VALUES = [
  { label: "Honesty", description: "We tell you what you actually need — not what gives us the highest margin." },
  { label: "Reliability", description: "Our generators are tested, our service team is reachable, and our commitments are kept." },
  { label: "Local Focus", description: "We understand Coimbatore's power grid, weather, and consumer needs better than any catalogue seller." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      {/* ── Hero ── */}
      <div className="relative bg-brand-black border-b border-brand-black-border overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(250,204,21,1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[350px] rounded-full bg-brand-yellow/4 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
              Our Story
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
              Coimbatore's Generator Manufacturer{" "}
              <span className="text-gradient">&amp; Trusted Dealer Since 2014</span>
            </h1>
            <p className="text-brand-gray text-lg leading-relaxed max-w-2xl">
              Suguna Power was built on a simple belief: people across Tamil Nadu deserve honest advice and reliable
              generators at fair prices — without the pressure tactics or technical jargon.
            </p>
          </div>
        </div>
      </div>

      {/* ── Stats Bar ── */}
      <div className="bg-brand-yellow relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)",
            backgroundSize: "10px 10px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-black/10">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center px-4">
                <p className="text-brand-black font-heading font-bold text-3xl md:text-4xl">
                  {stat.value}
                </p>
                <p className="text-brand-black/70 text-sm font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Our Story ── */}
      <SectionWrapper id="our-story">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Story text */}
          <div>
            <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
              Who We Are
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Built on Trust, Powered by Experience
            </h2>
            <div className="space-y-4 text-brand-gray text-base leading-relaxed">
              <p>
                Suguna Power started in 2014 as a generator manufacturer &amp; dealership in Coimbatore with one
                mission: help homeowners, contractors, and business owners across Tamil Nadu get reliable power backup
                without overpaying or getting misled.
              </p>
              <p>
                Over 10 years, we've grown to carry one of the most comprehensive generator ranges
                in Tamil Nadu — from compact 1.3 kVA petrol generators for small homes to 16 kVA
                industrial machines for commercial premises. Every model we stock has been chosen
                for quality, serviceability, and value. We supply and deliver across all of Tamil Nadu.
              </p>
              <p>
                What hasn't changed since day one is our approach: we listen to your load
                requirements, give you an honest recommendation, and stand behind every unit we sell
                with genuine after-sales support.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 space-y-4">
              {VALUES.map((v) => (
                <div key={v.label} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-yellow flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-semibold text-sm">{v.label} — </span>
                    <span className="text-brand-gray text-sm">{v.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div>
            <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-6">
              Our Journey
            </p>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-brand-black-border" />

              <div className="space-y-8">
                {MILESTONES.map((m, i) => (
                  <div key={m.year} className="flex gap-6 relative">
                    {/* Dot */}
                    <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center flex-shrink-0 relative z-10 shadow-button">
                      <span className="text-brand-black text-[10px] font-bold leading-none text-center">
                        {m.year.slice(2)}
                      </span>
                    </div>
                    <div className="pt-1.5 pb-2">
                      <p className="text-brand-yellow text-xs font-semibold mb-1">{m.year}</p>
                      <p className="text-brand-gray-light text-sm leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Why Choose Us ── */}
      <SectionWrapper id="why-us" alt>
        <div className="text-center mb-12">
          <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
            Why Customers Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            The Suguna Power Difference
          </h2>
          <p className="text-brand-gray text-base max-w-2xl mx-auto">
            We've been at this for over a decade. Here's what sets us apart from catalogue sellers and big-box retailers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} hover>
                <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-brand-yellow" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── Showroom & Location ── */}
      <SectionWrapper id="location">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
              Visit Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
              Come See the Generators <span className="text-gradient">Running Live</span>
            </h2>
            <p className="text-brand-gray text-base leading-relaxed mb-6">
              Our showroom in Coimbatore has working display units across our product range.
              Come in, hear the noise levels, compare models side-by-side, and leave with
              complete confidence in your purchase. No appointment needed.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-yellow mt-0.5 flex-shrink-0" />
                <address className="not-italic text-brand-gray text-sm leading-relaxed">
                  {SITE.address.full}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                <span className="text-brand-gray text-sm">Mon – Sat: 9 AM – 7 PM | Sun: 10 AM – 2 PM</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                <a href={`tel:${SITE.phone}`} className="text-brand-gray text-sm hover:text-brand-yellow transition-colors cursor-pointer">
                  {SITE.phoneFormatted}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_URL("Hi! I'd like to visit the Suguna Power showroom. What are your timings?")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-yellow text-brand-black px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-yellow-light transition-colors duration-200 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Before You Visit
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-brand-black-border text-brand-gray px-6 py-3 rounded-xl font-medium text-sm hover:border-brand-yellow/40 hover:text-white transition-colors duration-200"
              >
                View All Contact Details
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl border border-brand-black-border overflow-hidden">
            <iframe
              title="Suguna Power Showroom"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzAwLjUiTiA3NsKwNTcnMjAuOSJF!5e0!3m2!1sen!2sin!4v1000000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </SectionWrapper>

      {/* ── FAQ (subset) ── */}
      <SectionWrapper id="about-faq" alt>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
              Quick Answers
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Common Questions About Our{" "}
              <span className="text-gradient">Products & Service</span>
            </h2>
            <p className="text-brand-gray text-base leading-relaxed mb-6">
              Can't find what you're looking for? WhatsApp us and we'll answer in minutes.
            </p>
            <a
              href={WHATSAPP_URL("Hi! I have a question about generators.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-yellow text-brand-black px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-yellow-light transition-colors duration-200 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Ask Us on WhatsApp
            </a>
          </div>
          <FAQ title="" limit={4} />
        </div>
      </SectionWrapper>

      {/* ── CTA Band ── */}
      <div className="bg-brand-yellow py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-black/60 text-xs font-semibold uppercase tracking-widest mb-2">
            Ready to Get Started?
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-3">
            Browse Our Full Generator Range
          </h2>
          <p className="text-brand-black/70 text-base mb-8 max-w-lg mx-auto">
            16 models across 5 categories. From 1.3 kVA home generators to 16 kVA industrial machines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-brand-black text-brand-yellow px-8 py-4 rounded-xl font-semibold text-base hover:bg-brand-black/80 transition-colors duration-200"
            >
              View All Products
              <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href={WHATSAPP_URL("Hi! I'd like help choosing a generator.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-black text-brand-black px-8 py-4 rounded-xl font-semibold text-base hover:bg-brand-black/10 transition-colors duration-200 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp for Guidance
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
