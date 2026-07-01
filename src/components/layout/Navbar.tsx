"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Zap } from "lucide-react";
import { NAV_LINKS, SITE, WHATSAPP_URL } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md border-b border-brand-black-border shadow-card"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo / Wordmark */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-brand-yellow rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110">
                <Zap className="w-5 h-5 text-brand-black" strokeWidth={2.5} />
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-widest uppercase">
                Suguna{" "}
                <span className="text-brand-yellow">Power</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    pathname === link.href
                      ? "text-brand-yellow bg-brand-yellow/10"
                      : "text-brand-gray-light hover:text-white hover:bg-white/5",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${SITE.phone}`}
                className="flex items-center gap-1.5 text-brand-gray text-sm hover:text-brand-yellow transition-colors duration-200 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                {SITE.phoneFormatted}
              </a>
              <Button
                href={WHATSAPP_URL("Hi, I'm interested in a power solution for my home.")}
                variant="primary"
                size="sm"
                external
              >
                Get Free Quote
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-brand-gray hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-brand-black/98 backdrop-blur-md border-t border-brand-black-border">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    pathname === link.href
                      ? "text-brand-yellow bg-brand-yellow/10"
                      : "text-brand-gray-light hover:text-white hover:bg-white/5",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="px-4 pb-5 pt-2 border-t border-brand-black-border flex flex-col gap-3">
              <a
                href={`tel:${SITE.phone}`}
                className="flex items-center gap-2 text-brand-gray text-sm hover:text-brand-yellow transition-colors py-1"
              >
                <Phone className="w-4 h-4" />
                {SITE.phoneFormatted}
              </a>
              <Button
                href={WHATSAPP_URL("Hi, I'm interested in a power solution for my home.")}
                variant="primary"
                size="md"
                fullWidth
                external
              >
                Get Free Quote on WhatsApp
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Spacer */}
      <div className="h-16 md:h-18" />
    </>
  );
}
