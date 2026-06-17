export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  highlight: string;
}

export interface Step {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface LeadFormData {
  name: string;
  phone: string;
  requirement: string;
  message?: string;
}

// Re-export from constants for convenience
export type { ProductCategory, Product } from "@/lib/constants";
