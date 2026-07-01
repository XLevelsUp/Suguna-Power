import type { Metadata } from "next";
import { Lexend, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/constants";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    // Priority 1 — Manufacturer + SPO targets
    "generator manufacturer in Coimbatore",
    "generator manufacturer Tamil Nadu",
    "generator manufacturer in Tamil Nadu",
    "generator price in Coimbatore",
    "generator Coimbatore",
    "generator set price in Coimbatore",
    "generator Coimbatore price",
    // Priority 2 — Product cluster
    "petrol generator manufacturer Coimbatore",
    "petrol generator price",
    "petrol generator Coimbatore",
    "silent generator Coimbatore",
    "silent generator price",
    "3 kva generator price",
    "5 kva generator price",
    "7.5 kva generator price",
    "welding generator price",
    "industrial generator Tamil Nadu",
    "three phase generator Coimbatore",
    // Priority 3 — Tamil Nadu state-wide
    "generator price in Tamil Nadu",
    "generator dealer Tamil Nadu",
    "generator manufacturer Tamil Nadu",
    "best generator company Tamil Nadu",
    "generator supplier Tamil Nadu",
    // Priority 4 — General / Competitor keywords
    "portable generator",
    "petrol generator",
    "diesel generator Coimbatore",
    "three phase generator",
    "generator dealer Coimbatore",
    "authorized generator dealer Tamil Nadu",
    // Long Tail
    "buy generator in Coimbatore",
    "best generator company Coimbatore",
    "generator for home use Coimbatore",
    "home generator Tamil Nadu",
    "silent generator residential Coimbatore",
    "generator price Tamil Nadu",
    "Suguna Power",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${sourceSans3.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
