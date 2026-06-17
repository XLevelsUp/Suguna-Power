"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Which generator is right for my home?",
    answer:
      "It depends on your total load. For a basic home (lights, fans, TV, 1 AC), a 3 kVA – 5 kVA generator is usually sufficient. For multiple ACs or a larger bungalow, 7.5 kVA – 10 kVA is recommended. WhatsApp us your appliance list and we'll calculate the exact requirement free of charge.",
  },
  {
    question: "What is the difference between Open Type and Silent Inverter generators?",
    answer:
      "Open Type generators are exposed-frame petrol generators — affordable, powerful, and easy to maintain, but louder. Silent Inverter generators are enclosed in a soundproof canopy and use inverter technology to produce clean power with minimal noise. They're ideal for residential areas, hospitals, and offices where noise is a concern.",
  },
  {
    question: "What does ATS Inbuilt mean in the Premium Series?",
    answer:
      "ATS stands for Automatic Transfer Switch. When your mains power fails, the ATS automatically detects the outage and starts the generator, switching your load over within seconds — all without you having to do anything. It's ideal for homes and businesses that need seamless, unattended power backup.",
  },
  {
    question: "Do you provide service and repairs after purchase?",
    answer:
      "Yes. We provide after-sales service including scheduled maintenance, spare parts, and breakdown repairs for all generators we sell. You can reach us via WhatsApp or phone for service bookings. Our technicians are based in Coimbatore and typically respond within the same business day.",
  },
  {
    question: "What is the difference between Single Phase and Three Phase generators?",
    answer:
      "Single phase generators (220–240V) are suitable for homes, small shops, and offices. Three phase generators (415V) are needed for industrial equipment, large motors, commercial kitchens, and facilities with high-power machinery. Our Industrial (13500 EX, 16000 ECDG) and Premium Series support both configurations.",
  },
  {
    question: "Do you deliver outside Coimbatore?",
    answer:
      "Yes. While our showroom is in Coimbatore, we arrange delivery across Tamil Nadu. Transport charges apply depending on the destination. Contact us on WhatsApp with your location and we'll provide a delivery quote along with the product price.",
  },
  {
    question: "What warranty do the generators come with?",
    answer:
      "Warranty varies by model and brand. Most generators in our range carry a 1–2 year manufacturer warranty on parts and labour. We'll clearly share warranty terms with your quote. We also offer extended AMC plans for peace of mind after warranty expiry.",
  },
  {
    question: "Can a welding generator be used for normal power backup too?",
    answer:
      "Yes — welding generators (5000 WX, 7500 WX) are dual-function units that simultaneously provide AC power output for regular appliances and a DC welding port for arc welding. They're popular with contractors, fabrication shops, and construction sites that need both power and welding on-site.",
  },
];

interface FAQProps {
  title?: string;
  subtitle?: string;
  limit?: number;
}

export function FAQ({ title = "Frequently Asked Questions", subtitle, limit }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  return (
    <div>
      {title && (
        <div className="mb-8">
          {title && (
            <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          )}
          {subtitle && (
            <p className="mt-3 text-brand-gray text-base leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="space-y-3">
        {items.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className={[
                "border rounded-2xl overflow-hidden transition-all duration-300",
                isOpen
                  ? "border-brand-yellow/40 bg-brand-black-card"
                  : "border-brand-black-border bg-brand-black-card hover:border-brand-yellow/20",
              ].join(" ")}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <span
                  className={[
                    "text-base font-semibold leading-snug transition-colors duration-200",
                    isOpen ? "text-brand-yellow" : "text-white",
                  ].join(" ")}
                >
                  {item.question}
                </span>
                <ChevronDown
                  className={[
                    "w-5 h-5 flex-shrink-0 transition-all duration-300",
                    isOpen ? "rotate-180 text-brand-yellow" : "text-brand-gray",
                  ].join(" ")}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-5">
                  <div className="h-px bg-brand-black-border mb-4" />
                  <p className="text-brand-gray text-sm leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
