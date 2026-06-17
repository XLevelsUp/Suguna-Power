import { STATS } from "@/lib/constants";

export function TrustBar() {
  return (
    <div className="bg-brand-yellow relative overflow-hidden">
      {/* Subtle diagonal pattern */}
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
  );
}
