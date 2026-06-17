import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { SITE, WHATSAPP_URL } from "@/lib/constants";

const BUSINESS_HOURS = [
  { day: "Monday – Saturday", hours: "9:00 AM – 7:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 2:00 PM" },
  { day: "Public Holidays", hours: "Call ahead to confirm" },
];

interface ContactInfoProps {
  showMap?: boolean;
}

export function ContactInfo({ showMap = true }: ContactInfoProps) {
  return (
    <div className="space-y-6">
      {/* WhatsApp — primary */}
      <a
        href={WHATSAPP_URL("Hi Suguna Power! I have an enquiry.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-4 p-5 rounded-2xl bg-[#25D366]/8 border border-[#25D366]/25 hover:border-[#25D366]/50 transition-all duration-200 cursor-pointer group"
      >
        <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/25 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/25 transition-colors duration-200">
          <MessageCircle className="w-5 h-5 text-[#25D366]" />
        </div>
        <div>
          <p className="text-[#25D366] text-xs font-semibold uppercase tracking-widest mb-0.5">
            WhatsApp — Fastest Response
          </p>
          <p className="text-white font-semibold text-lg">{SITE.phoneFormatted}</p>
          <p className="text-brand-gray text-xs mt-0.5">
            Typical reply within 30 minutes
          </p>
        </div>
      </a>

      {/* Phone */}
      <a
        href={`tel:${SITE.phone}`}
        className="flex items-start gap-4 p-5 rounded-2xl bg-brand-black-card border border-brand-black-border hover:border-brand-yellow/30 transition-all duration-200 cursor-pointer group"
      >
        <div className="w-11 h-11 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-yellow/15 transition-colors duration-200">
          <Phone className="w-5 h-5 text-brand-yellow" />
        </div>
        <div>
          <p className="text-brand-yellow text-xs font-semibold uppercase tracking-widest mb-0.5">
            Call Us
          </p>
          <p className="text-white font-semibold text-lg">{SITE.phoneFormatted}</p>
          <p className="text-brand-gray text-xs mt-0.5">Mon – Sat, 9 AM – 7 PM</p>
        </div>
      </a>

      {/* Email */}
      <a
        href={`mailto:${SITE.email}`}
        className="flex items-start gap-4 p-5 rounded-2xl bg-brand-black-card border border-brand-black-border hover:border-brand-yellow/30 transition-all duration-200 cursor-pointer group"
      >
        <div className="w-11 h-11 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-yellow/15 transition-colors duration-200">
          <Mail className="w-5 h-5 text-brand-yellow" />
        </div>
        <div>
          <p className="text-brand-yellow text-xs font-semibold uppercase tracking-widest mb-0.5">
            Email
          </p>
          <p className="text-white font-medium break-all">{SITE.email}</p>
          <p className="text-brand-gray text-xs mt-0.5">Replies within 1 business day</p>
        </div>
      </a>

      {/* Address */}
      <div className="flex items-start gap-4 p-5 rounded-2xl bg-brand-black-card border border-brand-black-border">
        <div className="w-11 h-11 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center flex-shrink-0">
          <MapPin className="w-5 h-5 text-brand-yellow" />
        </div>
        <div>
          <p className="text-brand-yellow text-xs font-semibold uppercase tracking-widest mb-0.5">
            Showroom Address
          </p>
          <address className="not-italic text-white text-sm leading-relaxed">
            51, Cr. Nanjappa Road,<br />
            Srikanth Extension,<br />
            Coimbatore – 641018,<br />
            Tamil Nadu
          </address>
        </div>
      </div>

      {/* Business hours */}
      <div className="p-5 rounded-2xl bg-brand-black-card border border-brand-black-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-brand-yellow" />
          </div>
          <p className="text-brand-yellow text-xs font-semibold uppercase tracking-widest">
            Business Hours
          </p>
        </div>
        <div className="space-y-2">
          {BUSINESS_HOURS.map((bh) => (
            <div key={bh.day} className="flex items-center justify-between">
              <span className="text-brand-gray text-sm">{bh.day}</span>
              <span className="text-white text-sm font-medium">{bh.hours}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map placeholder */}
      {showMap && (
        <div className="rounded-2xl border border-brand-black-border overflow-hidden">
          <iframe
            title="Suguna Power Showroom Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzAwLjUiTiA3NsKwNTcnMjAuOSJF!5e0!3m2!1sen!2sin!4v1000000000000!5m2!1sen!2sin"
            width="100%"
            height="220"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
