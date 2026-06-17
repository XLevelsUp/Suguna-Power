export const SITE = {
  name: "Suguna Power",
  tagline: "Reliable Generator Solutions for Every Need",
  description:
    "Coimbatore's trusted generator dealer. Petrol generators, silent inverter generators, industrial heavy-duty, premium ATS series & welding generators.",
  url: "https://sugunapower.in",
  phone: "7358712123",
  phoneFormatted: "+91 73587 12123",
  whatsapp: "917358712123",
  email: "sugunapowerproducts@gmail.com",
  address: {
    street: "51, Cr. Nanjappa Road, Srikanth Extension",
    city: "Coimbatore",
    state: "Tamil Nadu",
    pincode: "641018",
    full: "51, Cr. Nanjappa Road, Srikanth Extension, Coimbatore – 641018, Tamil Nadu",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const WHATSAPP_URL = (message?: string) => {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const STATS = [
  { value: "500+", label: "Units Sold" },
  { value: "10+", label: "Years of Service" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "24/7", label: "After-Sales Support" },
];

export const FEATURES = [
  {
    id: "petrol-open",
    icon: "Fuel",
    title: "Petrol Open Generators",
    description:
      "Robust open-frame petrol generators from 1.3 kVA to 10 kVA. Ideal for home backup, construction sites, and small businesses.",
    highlight: "1.3 kVA – 10 kVA",
  },
  {
    id: "silent-inverter",
    icon: "Volume2",
    title: "Silent Inverter Generators",
    description:
      "Low-noise inverter generators delivering clean, stable power. Perfect for residential areas, hospitals, and sensitive electronics.",
    highlight: "Ultra-quiet operation",
  },
  {
    id: "industrial",
    icon: "Factory",
    title: "Industrial Heavy Duty",
    description:
      "Dual-power heavy-duty generators in single & three-phase for industrial and commercial applications up to 16 kVA.",
    highlight: "Single & Three Phase",
  },
  {
    id: "premium-ats",
    icon: "Zap",
    title: "Premium ATS Series",
    description:
      "Premium generators with auto choke and inbuilt ATS for seamless automatic power transfer. Single & three-phase options.",
    highlight: "Auto Transfer Switch",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Generator",
    description:
      "Browse our full range or WhatsApp us your load requirement. Our expert will recommend the right kVA and model for your application.",
  },
  {
    step: "02",
    title: "Get a Transparent Quote",
    description:
      "Receive a clear, no-hidden-cost price quote with warranty details, delivery timeline, and after-sales support terms.",
  },
  {
    step: "03",
    title: "Delivery & Commissioning",
    description:
      "We deliver to your site and commission the generator with a full safety check and operational walkthrough — completely covered.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Karthik Rajan",
    role: "Homeowner, Peelamedu",
    content:
      "Bought a 3000 EX petrol generator for home backup during frequent outages. Excellent build quality and the team gave a full demo on-site. Very happy with the purchase!",
    rating: 5,
  },
  {
    name: "Priya Subramaniam",
    role: "Shop Owner, RS Puram",
    content:
      "We needed a generator for our shop that wouldn't disturb the neighbourhood. Suguna Power recommended the 3000 IS silent series — it's genuinely quiet and reliable.",
    rating: 5,
  },
  {
    name: "Murugan Selvam",
    role: "Contractor, Gandhipuram",
    content:
      "Got two 7500 WX welding generators for our fabrication work. Solid machines, honest pricing, and the after-sales support has been great. Will be ordering more.",
    rating: 5,
  },
];

export const PRODUCTS_BRIEF = [
  "Petrol Generators — Open Type (1.3–10 kVA)",
  "Industrial Heavy Duty — Single & Three Phase",
  "Inverter Generators — Silent Series",
  "Premium Series — Auto Choke + ATS Inbuilt",
  "Welding Generators (5 kVA & 7.5 kVA)",
];

// ─── Product Catalogue ───────────────────────────────────────

export interface ProductCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface Product {
  id: string;
  categoryId: string;
  model: string;
  kva: string;
  phase: string;
  type: string;
  features: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "petrol-open",
    name: "Petrol Generators",
    subtitle: "Open Type Series",
    description:
      "Robust open-frame petrol generators built for everyday reliability. Suitable for home backup, construction sites, shops, and events. Available from 1.3 kVA to 10 kVA.",
    icon: "Fuel",
    badge: "Most Popular",
  },
  {
    id: "industrial",
    name: "Industrial Generators",
    subtitle: "Dual Power Heavy Duty",
    description:
      "Heavy-duty generators engineered for industrial and commercial applications. Available in both single-phase and three-phase configurations to handle higher load demands.",
    icon: "Factory",
    badge: "Industrial Grade",
  },
  {
    id: "inverter-silent",
    name: "Inverter Generators",
    subtitle: "Silent Series",
    description:
      "Whisper-quiet inverter generators with clean sine wave output. Ideal for residential areas, offices, hospitals, hotels, and sensitive electronics like computers and medical equipment.",
    icon: "Volume2",
    badge: "Ultra Silent",
  },
  {
    id: "premium",
    name: "Premium Series",
    subtitle: "Auto Choke + ATS Inbuilt",
    description:
      "Our flagship generator range with automatic choke for easy starting and a built-in ATS (Automatic Transfer Switch) for instant power switchover. Available in single and three-phase.",
    icon: "Star",
    badge: "Flagship",
  },
  {
    id: "welding",
    name: "Welding Generators",
    subtitle: "Industrial Welding Series",
    description:
      "Dual-function generators that power your site and provide arc welding capability simultaneously. Built for construction, fabrication, and professional welding work.",
    icon: "Flame",
    badge: "Dual Function",
  },
];

export const PRODUCTS: Product[] = [
  // ── Petrol Open Type ──
  {
    id: "pg-1300ex",
    categoryId: "petrol-open",
    model: "1300 EX",
    kva: "1.3 kVA",
    phase: "Single Phase",
    type: "Open Type",
    features: ["Recoil Start", "Air Cooled", "Petrol Engine", "Compact & Portable"],
  },
  {
    id: "pg-1500ex",
    categoryId: "petrol-open",
    model: "1500 EX",
    kva: "1.5 kVA",
    phase: "Single Phase",
    type: "Open Type",
    features: ["Recoil Start", "Air Cooled", "Petrol Engine", "Compact & Portable"],
  },
  {
    id: "pg-3000ex",
    categoryId: "petrol-open",
    model: "3000 EX",
    kva: "3 kVA",
    phase: "Single Phase",
    type: "Open Type",
    features: ["Recoil Start", "Air Cooled", "Petrol Engine", "Home & Commercial"],
  },
  {
    id: "pg-5000ex",
    categoryId: "petrol-open",
    model: "5000 EX",
    kva: "5 kVA",
    phase: "Single Phase",
    type: "Open Type",
    features: ["Electric / Recoil Start", "Air Cooled", "Petrol Engine", "Heavy Load Capable"],
  },
  {
    id: "pg-7500ex",
    categoryId: "petrol-open",
    model: "7500 EX",
    kva: "7.5 kVA",
    phase: "Single Phase",
    type: "Open Type",
    features: ["Electric / Recoil Start", "Air Cooled", "Petrol Engine", "Commercial Grade"],
  },
  {
    id: "pg-10000ex",
    categoryId: "petrol-open",
    model: "10000 EX",
    kva: "10 kVA",
    phase: "Single Phase",
    type: "Open Type",
    features: ["Electric Start", "Air Cooled", "Petrol Engine", "High Power Output"],
  },

  // ── Industrial Heavy Duty ──
  {
    id: "ind-13500ex",
    categoryId: "industrial",
    model: "13500 EX",
    kva: "13.5 kVA",
    phase: "Single / Three Phase",
    type: "Heavy Duty",
    features: ["Dual Power Output", "Electric Start", "Heavy Duty Frame", "Industrial Grade"],
  },
  {
    id: "ind-16000ecdg",
    categoryId: "industrial",
    model: "16000 ECDG",
    kva: "16 kVA",
    phase: "Single / Three Phase",
    type: "Heavy Duty",
    features: ["Dual Power Output", "Electric Start", "Max Load Capacity", "Industrial Grade"],
  },

  // ── Inverter Silent ──
  {
    id: "is-3000is",
    categoryId: "inverter-silent",
    model: "3000 IS",
    kva: "3 kVA",
    phase: "Single Phase",
    type: "Silent Inverter",
    features: ["Ultra-Low Noise", "Clean Sine Wave", "Eco Mode", "Inverter Technology"],
  },
  {
    id: "is-5000ise",
    categoryId: "inverter-silent",
    model: "5000 ISE",
    kva: "5 kVA",
    phase: "Single Phase",
    type: "Silent Inverter",
    features: ["Ultra-Low Noise", "Clean Sine Wave", "Eco Mode", "Inverter Technology"],
  },
  {
    id: "is-7500ise",
    categoryId: "inverter-silent",
    model: "7500 ISE",
    kva: "7.5 kVA",
    phase: "Single Phase",
    type: "Silent Inverter",
    features: ["Ultra-Low Noise", "Clean Sine Wave", "Eco Mode", "Inverter Technology"],
  },

  // ── Premium Series ──
  {
    id: "pr-5000ex",
    categoryId: "premium",
    model: "5000 EX",
    kva: "5 kVA",
    phase: "Single / Three Phase",
    type: "Premium Auto",
    features: ["Auto Choke", "ATS Inbuilt", "Electric Start", "Auto Power Transfer"],
  },
  {
    id: "pr-7500ex",
    categoryId: "premium",
    model: "7500 EX",
    kva: "7.5 kVA",
    phase: "Single / Three Phase",
    type: "Premium Auto",
    features: ["Auto Choke", "ATS Inbuilt", "Electric Start", "Auto Power Transfer"],
  },
  {
    id: "pr-10000ex",
    categoryId: "premium",
    model: "10000 EX",
    kva: "10 kVA",
    phase: "Single / Three Phase",
    type: "Premium Auto",
    features: ["Auto Choke", "ATS Inbuilt", "Electric Start", "Auto Power Transfer"],
  },

  // ── Welding Generators ──
  {
    id: "wg-5000wx",
    categoryId: "welding",
    model: "5000 WX",
    kva: "5 kVA",
    phase: "Single Phase",
    type: "Welding",
    features: ["Arc Welding Capable", "Dual Function", "Petrol Engine", "Site Ready"],
  },
  {
    id: "wg-7500wx",
    categoryId: "welding",
    model: "7500 WX",
    kva: "7.5 kVA",
    phase: "Single Phase",
    type: "Welding",
    features: ["Arc Welding Capable", "Dual Function", "Petrol Engine", "Heavy Duty Site Use"],
  },
];
