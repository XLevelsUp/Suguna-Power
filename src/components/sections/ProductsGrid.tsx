"use client";

import { useState, useRef } from "react";
import {
  Fuel,
  Factory,
  Volume2,
  Star,
  Flame,
  Zap,
  MessageCircle,
  LayoutGrid,
  ChevronRight,
  Check,
} from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, WHATSAPP_URL } from "@/lib/constants";
import type { Product, ProductCategory } from "@/lib/constants";

// ─── Icon Map ────────────────────────────────────────────────
const ICON_MAP: Record<string, React.FC<{ className?: string; strokeWidth?: number }>> = {
  Fuel,
  Factory,
  Volume2,
  Star,
  Flame,
  Zap,
};

// ─── Placeholder Image ────────────────────────────────────────
function ProductImagePlaceholder({ categoryId }: { categoryId: string }) {
  const Icon = ICON_MAP[PRODUCT_CATEGORIES.find((c) => c.id === categoryId)?.icon ?? "Zap"] ?? Zap;
  return (
    <div className="w-full aspect-[4/3] bg-[#0F0F0F] border border-brand-black-border rounded-xl flex flex-col items-center justify-center gap-3 group-hover:border-brand-yellow/30 transition-colors duration-300">
      <div className="w-14 h-14 rounded-2xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center">
        <Icon className="w-7 h-7 text-brand-yellow/60" strokeWidth={1.5} />
      </div>
      <p className="text-brand-gray/40 text-xs font-medium tracking-wide uppercase">Image Coming Soon</p>
    </div>
  );
}

// ─── Product Card ─────────────────────────────────────────────
function ProductCard({ product }: { product: Product }) {
  const cat = PRODUCT_CATEGORIES.find((c) => c.id === product.categoryId);

  const whatsappMsg = `Hi Suguna Power! I'm interested in the ${product.model} (${product.specs.ratedOutput} rated, ${product.type}). Please share the price and availability.`;

  const specRows = [
    { label: "Rated Output", value: product.specs.ratedOutput },
    { label: "Max Output", value: product.specs.maxOutput },
    { label: "Voltage", value: product.specs.voltage },
    { label: "Starting", value: product.specs.startingType },
    { label: "Displacement", value: product.specs.displacement },
    { label: "Fuel Tank", value: product.specs.fuelCapacity },
    { label: "Oil Capacity", value: product.specs.oilCapacity },
    { label: "Weight", value: product.specs.weight },
  ].filter((r) => r.value && r.value !== "—");

  return (
    <div className="group bg-brand-black-card border border-brand-black-border rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-brand-yellow/40 hover:-translate-y-1">
      {/* Image */}
      <div className="p-4 pb-0">
        <ProductImagePlaceholder categoryId={product.categoryId} />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Category badge */}
        <div className="mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-yellow/10 border border-brand-yellow/25 text-brand-yellow uppercase tracking-wider">
            {cat?.subtitle ?? cat?.name}
          </span>
        </div>

        {/* Model name */}
        <h3 className="font-heading font-bold text-2xl text-white mb-1 tracking-tight">
          {product.model}
        </h3>

        {/* Rated output + Phase */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="flex items-center gap-1 text-brand-yellow text-sm font-semibold">
            <Zap className="w-3.5 h-3.5" />
            {product.specs.ratedOutput}
          </span>
          <span className="text-brand-black-border">|</span>
          <span className="text-brand-gray text-sm">{product.phase}</span>
        </div>

        {/* Spec Table */}
        <div className="mb-4 rounded-xl border border-brand-black-border overflow-hidden">
          <table className="w-full text-xs">
            <tbody>
              {specRows.map((row, i) => (
                <tr
                  key={row.label}
                  className={i % 2 === 0 ? "bg-brand-black/60" : "bg-brand-black-card"}
                >
                  <td className="px-3 py-1.5 text-brand-gray/70 font-medium whitespace-nowrap w-[45%]">
                    {row.label}
                  </td>
                  <td className="px-3 py-1.5 text-white font-semibold">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Key features */}
        <ul className="space-y-1.5 mb-5 flex-1">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-brand-gray text-xs">
              <Check className="w-3.5 h-3.5 text-brand-yellow flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={WHATSAPP_URL(whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-yellow text-brand-black font-semibold text-sm px-4 py-3 rounded-xl hover:bg-brand-yellow-light transition-all duration-200 cursor-pointer mt-auto"
        >
          <MessageCircle className="w-4 h-4" />
          Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}

// ─── Category Tab Button ──────────────────────────────────────
function CategoryTab({
  category,
  active,
  count,
  onClick,
}: {
  category: ProductCategory;
  active: boolean;
  count: number;
  onClick: () => void;
}) {
  const Icon = ICON_MAP[category.icon] ?? Zap;
  return (
    <button
      onClick={onClick}
      className={[
        "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer border",
        active
          ? "bg-brand-yellow text-brand-black border-brand-yellow"
          : "bg-brand-black-card text-brand-gray border-brand-black-border hover:border-brand-yellow/40 hover:text-white",
      ].join(" ")}
    >
      <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={1.8} />
      <span>{category.name}</span>
      <span
        className={[
          "ml-1 px-1.5 py-0.5 rounded-full text-[11px] font-bold",
          active ? "bg-brand-black/20 text-brand-black" : "bg-brand-black-muted text-brand-gray",
        ].join(" ")}
      >
        {count}
      </span>
    </button>
  );
}

// ─── Category Section Header ──────────────────────────────────
function CategoryHeader({ category, count }: { category: ProductCategory; count: number }) {
  const Icon = ICON_MAP[category.icon] ?? Zap;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
      <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 border border-brand-yellow/25 flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-brand-yellow" strokeWidth={1.8} />
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-bold text-white">{category.name}</h2>
          <span className="text-xs font-semibold bg-brand-yellow/10 border border-brand-yellow/25 text-brand-yellow px-2.5 py-1 rounded-full uppercase tracking-wider">
            {category.subtitle}
          </span>
          {category.badge && (
            <span className="text-xs font-bold bg-brand-yellow text-brand-black px-2.5 py-1 rounded-full uppercase tracking-wider">
              {category.badge}
            </span>
          )}
        </div>
        <p className="text-brand-gray text-sm mt-1 leading-relaxed max-w-2xl">
          {category.description}
        </p>
      </div>
      <div className="text-brand-gray/40 text-sm font-medium flex-shrink-0">
        {count} {count === 1 ? "model" : "models"}
      </div>
    </div>
  );
}

// ─── Main Grid Component ──────────────────────────────────────
export function ProductsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const productsRef = useRef<HTMLDivElement>(null);

  // Scroll to the products grid, accounting for the sticky tab bar + navbar
  const scrollToProducts = () => {
    if (!productsRef.current) return;
    const offset = productsRef.current.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top: offset, behavior: "smooth" });
  };

  const handleFilterClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    // Only scroll if the user is already scrolled past the tab bar
    if (window.scrollY > 200) {
      // Small timeout lets React re-render the new products before we scroll
      setTimeout(scrollToProducts, 50);
    }
  };

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryId === activeCategory);

  const activeCategoryData =
    activeCategory !== "all"
      ? PRODUCT_CATEGORIES.find((c) => c.id === activeCategory)
      : null;

  return (
    <div>
      {/* ── Tab Bar ── */}
      <div className="sticky top-16 z-40 bg-brand-black/95 backdrop-blur-md border-b border-brand-black-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {/* All tab */}
            <button
              onClick={() => handleFilterClick("all")}
              className={[
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer border flex-shrink-0",
                activeCategory === "all"
                  ? "bg-brand-yellow text-brand-black border-brand-yellow"
                  : "bg-brand-black-card text-brand-gray border-brand-black-border hover:border-brand-yellow/40 hover:text-white",
              ].join(" ")}
            >
              <LayoutGrid className="w-4 h-4" />
              All Generators
              <span
                className={[
                  "ml-1 px-1.5 py-0.5 rounded-full text-[11px] font-bold",
                  activeCategory === "all"
                    ? "bg-brand-black/20 text-brand-black"
                    : "bg-brand-black-muted text-brand-gray",
                ].join(" ")}
              >
                {PRODUCTS.length}
              </span>
            </button>

            {/* Category tabs */}
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
              return (
                <CategoryTab
                  key={cat.id}
                  category={cat}
                  active={activeCategory === cat.id}
                  count={count}
                  onClick={() => handleFilterClick(cat.id)}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Products Content ── */}
      <div ref={productsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Single category view */}
        {activeCategoryData && (
          <div>
            <CategoryHeader
              category={activeCategoryData}
              count={filteredProducts.length}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* All categories view */}
        {activeCategory === "all" && (
          <div className="space-y-16">
            {PRODUCT_CATEGORIES.map((cat) => {
              const catProducts = PRODUCTS.filter((p) => p.categoryId === cat.id);
              return (
                <div key={cat.id} id={`cat-${cat.id}`}>
                  <CategoryHeader category={cat} count={catProducts.length} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {catProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {/* Category divider */}
                  <div className="mt-12 divider-yellow" />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Bottom CTA ── */}
      <div className="bg-brand-yellow py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-black/60 text-sm font-semibold uppercase tracking-widest mb-2">
            Can't Find What You Need?
          </p>
          <h3 className="text-2xl md:text-3xl font-bold text-brand-black mb-3">
            We'll Help You Choose the Right Generator
          </h3>
          <p className="text-brand-black/70 text-base mb-7 max-w-xl mx-auto">
            Just tell us your load requirement, application, and budget — our expert will recommend the ideal model from our full range.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL("Hi! I need help choosing the right generator. Can you help me?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-black text-brand-yellow px-7 py-4 rounded-xl font-semibold text-base hover:bg-brand-black/80 transition-all duration-200 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us Now
            </a>
            <a
              href="tel:7358712123"
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-black text-brand-black px-7 py-4 rounded-xl font-semibold text-base hover:bg-brand-black/10 transition-all duration-200 cursor-pointer"
            >
              Call +91 73587 12123
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
