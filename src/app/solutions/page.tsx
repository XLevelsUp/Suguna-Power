import type { Metadata } from "next";
import Link from "next/link";
import {
  Home, Briefcase, Factory, Flame, Zap, CheckCircle, ChevronRight, MessageCircle
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { WHATSAPP_URL, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Generator Solutions for Home & Industry | Coimbatore — Suguna Power",
  description:
    "Find the right generator for your Coimbatore home, shop, or factory. Silent home generators (1.3–7.5 kVA), industrial three-phase generators (13.5–16 kVA), and site welding generators. Free load assessment. Suguna Power — Tamil Nadu's trusted dealer.",
  keywords: [
    "home generator Coimbatore",
    "silent generator residential Coimbatore",
    "generator for home use Tamil Nadu",
    "generator for home use Coimbatore",
    "industrial generator Tamil Nadu",
    "three phase generator Coimbatore",
    "three phase generator price",
    "welding generator price",
    "commercial power backup Coimbatore",
    "portable generator Coimbatore",
    "generator load assessment Coimbatore",
  ],
};

const SOLUTIONS = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Power Backup",
    subtitle: "Silent, Stable, and Automated Home Power",
    description:
      "Keep your lights, fans, refrigerator, TV, and inverter air conditioners running smoothly during load shedding. We focus on low-noise operations so your family and neighbors aren't disturbed.",
    recommendations: [
      "For small homes/apartments: **1300 EX** or **1500 EX** (1.3 – 1.5 kVA)",
      "For medium homes / basic appliances: **3000 IS** (3 kVA Silent Series)",
      "For large villas / multiple ACs: **5000 ISE** or **7500 ISE** (5 – 7.5 kVA Silent)",
      "For automated switchover: **Premium Series with inbuilt ATS** (5000 EX / 7500 EX)",
    ],
    features: [
      "Clean sine-wave output (safeguards sensitive TVs, laptops, and home servers)",
      "Super silent operation (sound-attenuated enclosure below 65 dB)",
      "Optional automatic power transfer (ATS) — starts running within 5 seconds of grid failure",
      "Excellent fuel efficiency with smart-throttle eco modes",
    ],
    whatsappMsg: "Hi, I'm looking for a silent residential generator backup for my home.",
  },
  {
    id: "commercial",
    icon: Briefcase,
    title: "Commercial & Retail Shops",
    subtitle: "Prevent Business Downtime & Revenue Loss",
    description:
      "Power outages in retail shops, clinics, offices, and restaurants can lead to lost sales, data loss, and uncomfortable customers. Our compact commercial systems keep your doors open and business running.",
    recommendations: [
      "For small retail shops & offices: **3000 EX** (3 kVA open frame)",
      "For clinics, clinics with lab equipment: **3000 IS** or **5000 ISE** (Clean silent power)",
      "For offices, restaurants & superstores: **7500 EX** or **10000 EX** (7.5 – 10 kVA)",
    ],
    features: [
      "Heavy duty run-time (large fuel tanks for 8+ hours of continuous operation)",
      "Electric key-start for hassle-free operation by any staff member",
      "Stable voltage output protecting POS terminals, refrigerators, and lighting",
      "Compact footprints to fit in corridors or tight service spaces",
    ],
    whatsappMsg: "Hi, I'd like a quote for a generator backup for my commercial store/office.",
  },
  {
    id: "industrial",
    icon: Factory,
    title: "Industrial & Heavy Duty",
    subtitle: "Simultaneous Single & Three-Phase Power Solutions",
    description:
      "Manufacturing workshops, small industries, warehouses, and heavy machinery require robust, reliable starting currents and dual-voltage versatility. Our heavy-duty range handles demanding high-torque startups.",
    recommendations: [
      "For workshops / printing presses: **13500 EX** (13.5 kVA Dual Power)",
      "For mini-industries / heavy motors: **16000 ECDG** (16 kVA Heavy Duty)",
    ],
    features: [
      "Simultaneous single-phase (230V) and three-phase (415V) outputs from a single unit",
      "High surge capacity to handle high-starting-current electric motors",
      "Sturdy steel roll cages with vibration-damping engine mounts",
      "Equipped with comprehensive safety cut-offs for oil, overload, and temperature",
    ],
    whatsappMsg: "Hi, I'm interested in the heavy-duty industrial 13500 EX / 16000 ECDG generators.",
  },
  {
    id: "welding",
    icon: Flame,
    title: "Site Welding & Construction",
    subtitle: "On-Site Power & High-Performance Welding Output",
    description:
      "For fabrication contractors, construction sites, and infrastructure project sites where grid power is non-existent. Our welding generator range functions as both a site power source and a high-amp arc welder.",
    recommendations: [
      "For light fabrication/maintenance: **5000 WX** (5 kVA Generator + Arc Welder)",
      "For heavy structural welding sites: **7500 WX** (7.5 kVA Generator + Arc Welder)",
    ],
    features: [
      "High duty-cycle DC welding output (handles up to 4mm welding rods)",
      "Auxiliary AC outlets to run power tools, angle grinders, and lighting simultaneously",
      "Rugged all-weather open-frame design with easy lifting handles",
      "Heavy duty petrol engine that handles the highly fluctuating load of arc welding",
    ],
    whatsappMsg: "Hi, I need info and pricing for a welding generator (5000 WX / 7500 WX) for site work.",
  },
];

export default function SolutionsPage() {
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
        <div className="absolute top-0 right-0 w-[500px] h-[300px] rounded-full bg-brand-yellow/4 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
            What We Solve
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Generator Solutions for{" "}
            <span className="text-gradient">Every Requirement</span>
          </h1>
          <p className="text-brand-gray text-lg leading-relaxed max-w-2xl">
            Home backup, retail shops, three-phase industrial power, or site welding generators
            — Suguna Power matches the right generator to your load in Coimbatore and Tamil Nadu.
            Get a free load assessment before you buy.
          </p>
        </div>
      </div>

      {/* ── Solutions Details ── */}
      <SectionWrapper id="solutions-list">
        <div className="space-y-24">
          {SOLUTIONS.map((sol, index) => {
            const Icon = sol.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={sol.id}
                id={sol.id}
                className={`flex flex-col lg:flex-row gap-12 items-start scroll-mt-24 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Visual / Info Left */}
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full text-brand-yellow text-xs font-semibold uppercase tracking-wider mb-4">
                    <Icon className="w-3.5 h-3.5" />
                    <span>Solution {index + 1}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2 leading-tight">
                    {sol.title}
                  </h2>
                  <p className="text-brand-yellow text-sm font-medium mb-6">
                    {sol.subtitle}
                  </p>
                  <p className="text-brand-gray text-base leading-relaxed mb-8">
                    {sol.description}
                  </p>

                  <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                    Key Features & Protection
                  </h3>
                  <ul className="space-y-3">
                    {sol.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-brand-yellow flex-shrink-0 mt-0.5" />
                        <span className="text-brand-gray-light text-sm leading-relaxed">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations Right */}
                <div className="w-full lg:w-1/2 bg-brand-black-card border border-brand-black-border rounded-2xl p-8 shadow-card relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <h3 className="text-white font-bold text-lg mb-2">
                    Recommended Configurations
                  </h3>
                  <p className="text-brand-gray text-xs mb-6">
                    Suggested models based on actual load assessments in Coimbatore.
                  </p>

                  <div className="space-y-4 mb-8">
                    {sol.recommendations.map((rec, i) => {
                      // Simple regex parser to bold model names in markdown format
                      const parts = rec.split("**");
                      return (
                        <div
                          key={i}
                          className="bg-brand-black border border-brand-black-border/50 rounded-xl p-4 flex gap-3 items-start hover:border-brand-yellow/30 transition-colors duration-200"
                        >
                          <div className="w-6 h-6 rounded-full bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center text-brand-yellow text-[10px] font-bold mt-0.5 flex-shrink-0">
                            {i + 1}
                          </div>
                          <p className="text-brand-gray-light text-sm leading-relaxed">
                            {parts.map((part, index) =>
                              index % 2 === 1 ? (
                                <strong key={index} className="text-white font-semibold">
                                  {part}
                                </strong>
                              ) : (
                                part
                              )
                            )}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={WHATSAPP_URL(sol.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-brand-yellow text-brand-black px-5 py-3 rounded-xl font-semibold text-sm hover:bg-brand-yellow-light transition-colors duration-200 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Get Quote on WhatsApp
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 border border-brand-black-border text-brand-gray px-5 py-3 rounded-xl font-medium text-sm hover:border-brand-yellow/40 hover:text-white transition-colors duration-200"
                    >
                      Request Custom Setup
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── Mini Custom consultation CTA ── */}
      <div className="bg-brand-yellow py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="max-w-2xl">
              <p className="text-brand-black/60 text-xs font-semibold uppercase tracking-widest mb-1">
                Custom Engineering
              </p>
              <h2 className="text-3xl font-bold text-brand-black mb-3">
                Need a Custom Load Assessment?
              </h2>
              <p className="text-brand-black/70 text-base leading-relaxed">
                Don't guess your kVA requirement. Standard loads of inverter ACs, compressors, and motor starters vary. 
                Our team can visit your site in Coimbatore to calculate your exact starting and running loads for free.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <a
                href={WHATSAPP_URL("Hi! I'd like to schedule a free load assessment for my property in Coimbatore.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-brand-black text-brand-yellow px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-brand-black/95 transition-colors duration-200 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                Book Free Load Audit
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-brand-black text-brand-black px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-brand-black/10 transition-colors duration-200 cursor-pointer"
              >
                Call Expert: {SITE.phoneFormatted}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
