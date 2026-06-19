import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { ProductCTA } from "@/components/sections/ProductCTA";
import { LeadCaptureForm } from "@/components/sections/LeadCaptureForm";

export const metadata: Metadata = {
  title: "Generator Price in Coimbatore | Best Generator Dealer",
  description:
    "Suguna Power — Coimbatore's best generator dealer. Genuine generator price in Coimbatore for petrol generators (1.3–10 kVA), silent inverter generators, industrial 3-phase generators (13.5–16 kVA), premium ATS series & welding generators. 500+ sold. Free assessment. Call +91 73587 12123.",
  keywords: [
    "generator price in Coimbatore",
    "generator Coimbatore",
    "generator Coimbatore price",
    "generator set price in Coimbatore",
    "petrol generator price",
    "petrol generator Coimbatore",
    "silent generator Coimbatore",
    "3 kva generator price",
    "5 kva generator price",
    "7.5 kva generator price",
    "buy generator Coimbatore",
    "generator dealer Coimbatore",
    "Suguna Power",
  ],
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Features />
      <HowItWorks />
      <Testimonials />
      <ProductCTA />
      <LeadCaptureForm />
    </>
  );
}
