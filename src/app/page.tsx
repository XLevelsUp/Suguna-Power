import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { ProductCTA } from "@/components/sections/ProductCTA";
import { LeadCaptureForm } from "@/components/sections/LeadCaptureForm";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Suguna Power — Coimbatore's trusted residential solar, inverter & power backup specialists. Free home assessment. 500+ installations. Call +91 73587 12123.",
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
