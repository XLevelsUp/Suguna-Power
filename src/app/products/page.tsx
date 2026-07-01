import type { Metadata } from "next";
import { ProductsGrid } from "@/components/sections/ProductsGrid";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Generator Manufacturer in Coimbatore | All Models & Price — Suguna Power Tamil Nadu",
  description:
    "Suguna Power — Generator manufacturer & dealer in Coimbatore, Tamil Nadu. Check generator price across Tamil Nadu. Petrol generators (1.3–10 kVA), silent inverter generators, industrial 3-phase heavy-duty (13.5–16 kVA), premium ATS series & welding generators. Genuine products. WhatsApp for best price today.",
  keywords: [
    "generator manufacturer in Coimbatore",
    "generator manufacturer Tamil Nadu",
    "generator price in Coimbatore",
    "generator set price in Coimbatore",
    "generator price in Tamil Nadu",
    "petrol generator price Coimbatore",
    "petrol generator manufacturer Coimbatore",
    "petrol generator Coimbatore",
    "silent generator Coimbatore",
    "silent generator price",
    "3 kva generator price",
    "5 kva generator price",
    "7.5 kva generator price",
    "10 kva generator price",
    "industrial generator price Tamil Nadu",
    "three phase generator Coimbatore",
    "welding generator price",
    "portable generator Coimbatore",
    "1300 EX generator price",
    "7500 ISE silent generator",
    "16000 ECDG industrial generator",
    "generator dealer Coimbatore",
    "generator dealer Tamil Nadu",
    "best generator company Tamil Nadu",
  ],
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      {/* Page Hero */}
      <div className="relative bg-brand-black border-b border-brand-black-border overflow-hidden">
        {/* Grid background */}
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
          <div className="max-w-3xl">
            <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
              Our Product Range
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Generator Manufacturer in Coimbatore{" "}
              <span className="text-gradient">— {PRODUCTS.length} Models.</span>
            </h1>
            <p className="text-brand-gray text-lg leading-relaxed max-w-2xl">
              Suguna Power — generator manufacturer &amp; dealer based in Coimbatore, supplying across Tamil Nadu.
              Browse our complete range — petrol open generators, ultra-silent inverter generators,
              industrial single &amp; three-phase heavy-duty machines, premium ATS series, and welding generators.
              From compact 1.3 kVA home generators to 16 kVA industrial units. WhatsApp us for the
              latest generator price anywhere in Tamil Nadu.
            </p>

            {/* Category pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {PRODUCT_CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                return (
                  <a
                    key={cat.id}
                    href={`#cat-${cat.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-brand-black-card border border-brand-black-border text-brand-gray hover:border-brand-yellow/40 hover:text-brand-yellow transition-colors duration-200 cursor-pointer"
                  >
                    {cat.name}
                    <span className="text-brand-yellow font-bold">{count}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid with tabs */}
      <ProductsGrid />
    </div>
  );
}
