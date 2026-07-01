import Link from "next/link";
import { Zap, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { NAV_LINKS, SITE, WHATSAPP_URL, PRODUCTS_BRIEF } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t border-brand-black-border">
      {/* Yellow top accent line */}
      <div className="divider-yellow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-yellow rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-black" strokeWidth={2.5} />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Suguna <span className="text-brand-yellow">Power</span>
              </span>
            </Link>
            <p className="text-brand-gray text-sm leading-relaxed mb-5">
              Coimbatore's trusted partner for home solar, inverters, and power backup. Serving residential customers since 2014.
            </p>
            <a
              href={WHATSAPP_URL("Hello! I need help with a power solution.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#25D366]/20 transition-colors duration-200 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-gray text-sm hover:text-brand-yellow transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Our Products
            </h4>
            <ul className="space-y-2.5">
              {PRODUCTS_BRIEF.map((p) => (
                <li key={p}>
                  <span className="text-brand-gray text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-start gap-3 text-brand-gray text-sm hover:text-brand-yellow transition-colors duration-200 group cursor-pointer"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-brand-yellow" />
                  <span>{SITE.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-3 text-brand-gray text-sm hover:text-brand-yellow transition-colors duration-200 group cursor-pointer"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-brand-yellow" />
                  <span className="break-all">{SITE.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-brand-gray text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-brand-yellow" />
                  <address className="not-italic leading-relaxed">
                    {SITE.address.street},<br />
                    {SITE.address.city} – {SITE.address.pincode},<br />
                    {SITE.address.state}
                  </address>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-brand-black-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <p className="text-brand-gray text-xs">
              © {currentYear} Suguna Power. All rights reserved.
            </p>
            <p className="text-brand-gray text-xs">
              51, Cr. Nanjappa Road, Srikanth Extension, Coimbatore 641018
            </p>
          </div>
          <p className="text-brand-gray text-xs flex items-center gap-1.5">
            Built with <span className="text-red-500 animate-pulse">❤️</span> by{" "}
            <a
              href="https://www.xlevelsup.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-yellow font-semibold hover:text-brand-yellow-light transition-colors duration-200"
            >
              XLevelsUp
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
