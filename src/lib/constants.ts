export const SITE = {
  name: "Suguna Power",
  tagline: "Generator Manufacturer & Dealer in Coimbatore | Petrol, Silent & Industrial Generators Across Tamil Nadu",
  description:
    "Suguna Power — Generator manufacturer & authorized dealer in Coimbatore, Tamil Nadu. Best generator price across Tamil Nadu for petrol generators, silent inverter generators, industrial heavy-duty (3-phase), premium ATS series & welding generators. Serving all of Tamil Nadu. 500+ units sold. Free site assessment.",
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
  googleSheetsWebAppUrl: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEB_APP_URL || "",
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

export interface ProductSpecs {
  ratedOutput: string;
  maxOutput: string;
  voltage: string;
  socketQty: number;
  panel: string;
  startingType: string;
  displacement: string;
  fuelCapacity: string;
  oilCapacity: string;
  weight: string;
  packageSize: string;
}

export interface Product {
  id: string;
  categoryId: string;
  model: string;
  kva: string;
  phase: string;
  type: string;
  features: string[];
  specs: ProductSpecs;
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
  // ── Petrol Open Type ─────────────────────────────────────────
  // Source: Technical Specifications brochure (image 5)
  {
    id: "pg-1300ex",
    categoryId: "petrol-open",
    model: "1300 EX",
    kva: "1.0 Kw Rated",
    phase: "Single Phase",
    type: "Open Type",
    features: [
      "Recoil Start",
      "98 CC Engine",
      "6 L Fuel Tank",
      "Compact & Portable",
    ],
    specs: {
      ratedOutput: "1.0 Kw",
      maxOutput: "1.2 Kw",
      voltage: "220V",
      socketQty: 1,
      panel: "Socket 16 AX with Circuit Breaker, Low Oil Protection, Digital 3 in 1 Meter",
      startingType: "Recoil Start",
      displacement: "98 CC",
      fuelCapacity: "6 L",
      oilCapacity: "0.37 L",
      weight: "26 Kg",
      packageSize: "420 × 355 × 355 mm",
    },
  },
  {
    id: "pg-1500ex",
    categoryId: "petrol-open",
    model: "1500 EX",
    kva: "1.2 Kw Rated",
    phase: "Single Phase",
    type: "Open Type",
    features: [
      "Recoil Start",
      "98 CC Engine",
      "6 L Fuel Tank",
      "Compact & Portable",
    ],
    specs: {
      ratedOutput: "1.2 Kw",
      maxOutput: "1.3 Kw",
      voltage: "220V",
      socketQty: 1,
      panel: "Socket 16 AX with Circuit Breaker, Low Oil Protection, Digital 3 in 1 Meter",
      startingType: "Recoil Start",
      displacement: "98 CC",
      fuelCapacity: "6 L",
      oilCapacity: "0.37 L",
      weight: "23 Kg",
      packageSize: "460 × 380 × 385 mm",
    },
  },
  {
    id: "pg-3000ex",
    categoryId: "petrol-open",
    model: "3000 EX",
    kva: "2.2 Kw Rated",
    phase: "Single Phase",
    type: "Open Type",
    features: [
      "Recoil Start",
      "212 CC Engine",
      "15 L Fuel Tank",
      "Home & Commercial",
    ],
    specs: {
      ratedOutput: "2.2 Kw",
      maxOutput: "2.4 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Socket 16 AX with Circuit Breaker, Low Oil Protection, Digital 3 in 1 Meter",
      startingType: "Recoil Start",
      displacement: "212 CC",
      fuelCapacity: "15 L",
      oilCapacity: "0.6 L",
      weight: "36 Kg",
      packageSize: "605 × 450 × 488 mm",
    },
  },
  {
    id: "pg-5000ex",
    categoryId: "petrol-open",
    model: "5000 EX",
    kva: "3.5 Kw Rated",
    phase: "Single Phase",
    type: "Open Type",
    features: [
      "Recoil / Electric Start",
      "208 CC Engine",
      "15 L Fuel Tank",
      "Heavy Load Capable",
    ],
    specs: {
      ratedOutput: "3.5 Kw",
      maxOutput: "3.8 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Socket 16 AX with Circuit Breaker, Low Oil Protection, Digital 3 in 1 Meter",
      startingType: "Recoil / Electric Start",
      displacement: "208 CC",
      fuelCapacity: "15 L",
      oilCapacity: "0.6 L",
      weight: "50 Kg",
      packageSize: "605 × 450 × 520 mm",
    },
  },
  {
    id: "pg-7500ex",
    categoryId: "petrol-open",
    model: "7500 EX",
    kva: "6.0 Kw Rated",
    phase: "Single Phase",
    type: "Open Type",
    features: [
      "Recoil / Electric Start",
      "420 CC Engine",
      "25 L Fuel Tank",
      "Commercial Grade",
    ],
    specs: {
      ratedOutput: "6.0 Kw",
      maxOutput: "6.5 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Socket 16 AX with Circuit Breaker, Low Oil Protection, Digital 3 in 1 Meter",
      startingType: "Recoil / Electric Start",
      displacement: "420 CC",
      fuelCapacity: "25 L",
      oilCapacity: "1.1 L",
      weight: "83 Kg",
      packageSize: "715 × 550 × 580 mm",
    },
  },
  {
    id: "pg-10000ex",
    categoryId: "petrol-open",
    model: "10000 EX",
    kva: "8.0 Kw Rated",
    phase: "Single Phase",
    type: "Open Type",
    features: [
      "Recoil / Electric Start",
      "439 CC Engine",
      "25 L Fuel Tank",
      "High Power Output",
    ],
    specs: {
      ratedOutput: "8.0 Kw",
      maxOutput: "8.5 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Socket 16 AX with Circuit Breaker, Low Oil Protection, Digital 3 in 1 Meter",
      startingType: "Recoil / Electric Start",
      displacement: "439 CC",
      fuelCapacity: "25 L",
      oilCapacity: "1.1 L",
      weight: "88 Kg",
      packageSize: "715 × 550 × 580 mm",
    },
  },

  // ── Industrial Heavy Duty ─────────────────────────────────────
  // Source: Industrial Purpose Dual Power brochure (image 2)
  {
    id: "ind-13500ex",
    categoryId: "industrial",
    model: "13500 EX",
    kva: "10.5 Kw Rated",
    phase: "Single & Three Phase",
    type: "Heavy Duty",
    features: [
      "Recoil / Electric Start",
      "520 CC / 20 HP Engine",
      "40 L Fuel Tank",
      "3 AC Sockets",
    ],
    specs: {
      ratedOutput: "10.5 Kw",
      maxOutput: "11.0 Kw",
      voltage: "220V / 440V",
      socketQty: 3,
      panel: "Socket 16AX1, 32AX1, Circuit Breaker, Low Oil Protection, Digital Controller — SC Voltage, AC Frequency, AC Current Running Time, Tripping Indication, Key Start ON/OFF",
      startingType: "Recoil / Electric Start",
      displacement: "520 CC / 20 HP",
      fuelCapacity: "40 L",
      oilCapacity: "1.1 L",
      weight: "105 Kg",
      packageSize: "695 × 575 × 600 mm",
    },
  },
  {
    id: "ind-16000ecdg",
    categoryId: "industrial",
    model: "16000 ECDG",
    kva: "15 Kw Rated",
    phase: "Single & Three Phase",
    type: "Heavy Duty — Double Cylinder",
    features: [
      "Recoil / Electric Start",
      "740 CC / 24 HP Double Cylinder",
      "60 L Fuel Tank",
      "Max Industrial Load",
    ],
    specs: {
      ratedOutput: "15 Kw",
      maxOutput: "16 Kw",
      voltage: "220V / 440V",
      socketQty: 3,
      panel: "Socket 16AX1, 32AX1, Circuit Breaker, Low Oil Protection, Digital Controller — SC Voltage, AC Frequency, AC Current Running Time, Tripping Indication, Key Start ON/OFF",
      startingType: "Recoil / Electric Start",
      displacement: "740 CC / 24 HP",
      fuelCapacity: "60 L",
      oilCapacity: "1.6 L",
      weight: "160 Kg",
      packageSize: "935 × 720 × 890 mm",
    },
  },

  // ── Inverter Silent Series ────────────────────────────────────
  // Source: Inverter Generator Silent brochure (image 3)
  {
    id: "is-3000is",
    categoryId: "inverter-silent",
    model: "3000 IS",
    kva: "2.2 Kw Rated",
    phase: "Single Phase",
    type: "Silent Inverter",
    features: [
      "Recoil Start",
      "98 CC Engine",
      "4 L Fuel Tank",
      "Ultra-Low Noise",
    ],
    specs: {
      ratedOutput: "2.2 Kw",
      maxOutput: "2.4 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Push Button ON/OFF, Digital 3-in-1 VFT Meter, 2 Plug Socket, Low Oil Protection",
      startingType: "Recoil Start",
      displacement: "98 CC",
      fuelCapacity: "4 L",
      oilCapacity: "0.6 L",
      weight: "21 Kg",
      packageSize: "540 × 325 × 490 mm",
    },
  },
  {
    id: "is-5000ise",
    categoryId: "inverter-silent",
    model: "5000 ISE",
    kva: "3.2 Kw Rated",
    phase: "Single Phase",
    type: "Silent Inverter",
    features: [
      "Electric Start",
      "149 CC Engine",
      "5.5 L Fuel Tank",
      "Clean Sine Wave Output",
    ],
    specs: {
      ratedOutput: "3.2 Kw",
      maxOutput: "3.5 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Push Button ON/OFF, Digital 3-in-1 VFT Meter, 2 Plug Socket, Low Oil Protection",
      startingType: "Electric Start",
      displacement: "149 CC",
      fuelCapacity: "5.5 L",
      oilCapacity: "0.6 L",
      weight: "22 Kg",
      packageSize: "545 × 335 × 505 mm",
    },
  },
  {
    id: "is-7500ise",
    categoryId: "inverter-silent",
    model: "7500 ISE",
    kva: "6.0 Kw Rated",
    phase: "Single Phase",
    type: "Silent Inverter",
    features: [
      "Electric Start",
      "223 CC Engine",
      "11 L Fuel Tank",
      "Eco Mode — Fuel Efficient",
    ],
    specs: {
      ratedOutput: "6.0 Kw",
      maxOutput: "6.5 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "Push Button ON/OFF, Digital 3-in-1 VFT Meter, 2 Plug Socket, Low Oil Protection",
      startingType: "Electric Start",
      displacement: "223 CC",
      fuelCapacity: "11 L",
      oilCapacity: "0.7 L",
      weight: "42 Kg",
      packageSize: "625 × 435 × 570 mm",
    },
  },

  // ── Premium ATS Series ────────────────────────────────────────
  // Source: Premium Series Generators brochure (image 1)
  {
    id: "pr-5000ex",
    categoryId: "premium",
    model: "5000 EX",
    kva: "3.5 Kw Rated",
    phase: "Single & Three Phase",
    type: "Premium Auto (ATS)",
    features: [
      "Auto Choke + ATS Inbuilt",
      "208 CC Engine",
      "15 L Fuel Tank",
      "220V / 440V Output",
    ],
    specs: {
      ratedOutput: "3.5 Kw",
      maxOutput: "3.8 Kw",
      voltage: "220V / 440V",
      socketQty: 2,
      panel: "Socket 16AX1, 32AX1, Circuit Breaker, Low Oil Protection, Digital Controller — SC Voltage, AC Frequency, AC Current Running Time, Tripping Indication, Key Start ON/OFF",
      startingType: "Recoil / Electric Start",
      displacement: "208 CC",
      fuelCapacity: "15 L",
      oilCapacity: "0.6 L",
      weight: "50 Kg",
      packageSize: "605 × 480 × 510 mm",
    },
  },
  {
    id: "pr-7500ex",
    categoryId: "premium",
    model: "7500 EX",
    kva: "6.0 Kw Rated",
    phase: "Single & Three Phase",
    type: "Premium Auto (ATS)",
    features: [
      "Auto Choke + ATS Inbuilt",
      "420 CC Engine",
      "33 L Fuel Tank",
      "220V / 440V Output",
    ],
    specs: {
      ratedOutput: "6.0 Kw",
      maxOutput: "6.5 Kw",
      voltage: "220V / 440V",
      socketQty: 2,
      panel: "Socket 16AX1, 32AX1, Circuit Breaker, Low Oil Protection, Digital Controller — SC Voltage, AC Frequency, AC Current Running Time, Tripping Indication, Key Start ON/OFF",
      startingType: "Recoil / Electric Start",
      displacement: "420 CC",
      fuelCapacity: "33 L",
      oilCapacity: "1.1 L",
      weight: "90 Kg",
      packageSize: "750 × 576 × 510 mm",
    },
  },
  {
    id: "pr-10000ex",
    categoryId: "premium",
    model: "10000 EX",
    kva: "8.0 Kw Rated",
    phase: "Single & Three Phase",
    type: "Premium Auto (ATS)",
    features: [
      "Auto Choke + ATS Inbuilt",
      "439 CC Engine",
      "33 L Fuel Tank",
      "220V / 440V Output",
    ],
    specs: {
      ratedOutput: "8.0 Kw",
      maxOutput: "8.5 Kw",
      voltage: "220V / 440V",
      socketQty: 2,
      panel: "Socket 16AX1, 32AX1, Circuit Breaker, Low Oil Protection, Digital Controller — SC Voltage, AC Frequency, AC Current Running Time, Tripping Indication, Key Start ON/OFF",
      startingType: "Recoil / Electric Start",
      displacement: "439 CC",
      fuelCapacity: "33 L",
      oilCapacity: "1.1 L",
      weight: "94 Kg",
      packageSize: "750 × 575 × 610 mm",
    },
  },

  // ── Welding Generators ────────────────────────────────────────
  // Source: Welding Generator brochure (image 4)
  {
    id: "wg-5000wx",
    categoryId: "welding",
    model: "5000 WX",
    kva: "Up to 5 Kw",
    phase: "Single Phase",
    type: "Welding Generator",
    features: [
      "Precision Welding Output",
      "Inbuilt Current Adjuster",
      "Light Weight & Portable",
      "Rugged Site Performance",
    ],
    specs: {
      ratedOutput: "Up to 5 Kw",
      maxOutput: "5 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "AC Socket, Welding Output Terminals, Inbuilt Current Adjuster, Low Oil Protection",
      startingType: "Recoil Start",
      displacement: "—",
      fuelCapacity: "—",
      oilCapacity: "—",
      weight: "—",
      packageSize: "—",
    },
  },
  {
    id: "wg-7500wx",
    categoryId: "welding",
    model: "7500 WX",
    kva: "Up to 5 Kw",
    phase: "Single Phase",
    type: "Welding Generator",
    features: [
      "Heavy-Duty Arc Welding",
      "Inbuilt Current Adjuster",
      "Rugged & Reliable Site Performance",
      "Dual Function — Power & Weld",
    ],
    specs: {
      ratedOutput: "Up to 5 Kw",
      maxOutput: "5 Kw",
      voltage: "220V",
      socketQty: 2,
      panel: "AC Socket, Welding Output Terminals, Inbuilt Current Adjuster, Low Oil Protection",
      startingType: "Recoil Start",
      displacement: "—",
      fuelCapacity: "—",
      oilCapacity: "—",
      weight: "—",
      packageSize: "—",
    },
  },
];
