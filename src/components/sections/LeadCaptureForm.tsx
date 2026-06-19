"use client";

import { useForm } from "react-hook-form";
import { Send, MessageCircle } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { SITE, WHATSAPP_URL } from "@/lib/constants";
import type { LeadFormData } from "@/types";

const REQUIREMENTS = [
  "Petrol Generator — Open Type",
  "Industrial Generator — Heavy Duty",
  "Inverter Generator — Silent Series",
  "Premium Generator — Auto Choke + ATS",
  "Welding Generator",
  "Generator Service / Repair",
  "Not Sure — Need Expert Advice",
];

const PLACEHOLDER_MSG =
  "e.g. I need a generator for a 2BHK home in Peelamedu. Load: 2 fans, 4 lights, 1 fridge, 1 TV.";

// ─── Standalone form body (used on Contact page inside its own card) ──
export function LeadFormBody() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<LeadFormData>({
    mode: "onChange",
  });

  const onSubmit = (data: LeadFormData) => {
    // Format phone number nicely (e.g. +91 98765 43210) for Sheet and WhatsApp
    const cleanPhone = data.phone.replace(/[\s-()]/g, "");
    let formattedPhone = data.phone;
    if (/^[6-9]\d{9}$/.test(cleanPhone)) {
      formattedPhone = `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`;
    } else if (/^(?:91|0)?[6-9]\d{9}$/.test(cleanPhone)) {
      const coreNumber = cleanPhone.slice(-10);
      formattedPhone = `+91 ${coreNumber.slice(0, 5)} ${coreNumber.slice(5)}`;
    } else if (/^\+91[6-9]\d{9}$/.test(cleanPhone)) {
      const coreNumber = cleanPhone.slice(-10);
      formattedPhone = `+91 ${coreNumber.slice(0, 5)} ${coreNumber.slice(5)}`;
    }

    const payload = {
      ...data,
      phone: formattedPhone,
    };

    // Save to Google Sheets if Web App URL is configured
    if (SITE.googleSheetsWebAppUrl) {
      fetch(SITE.googleSheetsWebAppUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }).catch((err) => {
        console.error("Google Sheets save error:", err);
      });
    }

    const msg = `Hello Suguna Power!

Name: ${payload.name}
Phone: ${payload.phone}
Requirement: ${payload.requirement}
${payload.message ? `Details: ${payload.message}` : ""}

Please share a quote.`;

    window.open(WHATSAPP_URL(msg), "_blank");
    reset();
  };

  if (isSubmitSuccessful) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-brand-yellow/10 border border-brand-yellow/30 flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-brand-yellow" />
        </div>
        <h3 className="text-white font-bold text-xl mb-2">Opening WhatsApp!</h3>
        <p className="text-brand-gray text-sm">
          Your details are pre-filled. Just hit send and we&apos;ll get back to you within 30 minutes.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="lead-name" className="block text-white text-sm font-medium mb-1.5">
          Your Name <span className="text-brand-yellow">*</span>
        </label>
        <input
          id="lead-name"
          type="text"
          placeholder="e.g. Karthik Rajan"
          autoComplete="name"
          className={[
            "w-full bg-brand-black border rounded-xl px-4 py-3 text-white placeholder-brand-gray/50 text-sm",
            "focus:outline-none focus:ring-2 focus:ring-brand-yellow/40 focus:border-brand-yellow transition-colors duration-200",
            errors.name ? "border-red-500/60" : "border-brand-black-border",
          ].join(" ")}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <p className="mt-1 text-red-400 text-xs">{errors.name.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="lead-phone" className="block text-white text-sm font-medium mb-1.5">
          WhatsApp Number <span className="text-brand-yellow">*</span>
        </label>
        <input
          id="lead-phone"
          type="tel"
          placeholder="e.g. 9876543210"
          autoComplete="tel"
          maxLength={17}
          className={[
            "w-full bg-brand-black border rounded-xl px-4 py-3 text-white placeholder-brand-gray/50 text-sm",
            "focus:outline-none focus:ring-2 focus:ring-brand-yellow/40 focus:border-brand-yellow transition-colors duration-200",
            errors.phone ? "border-red-500/60" : "border-brand-black-border",
          ].join(" ")}
          {...register("phone", {
            required: "Phone number is required",
            validate: (value) => {
              const clean = value.replace(/[\s-()]/g, "");
              const isValid = /^(?:\+91|91|0)?[6-9]\d{9}$/.test(clean);
              return isValid || "Enter a valid 10-digit mobile number";
            },
          })}
        />
        {errors.phone && <p className="mt-1 text-red-400 text-xs">{errors.phone.message}</p>}
      </div>

      {/* Requirement */}
      <div>
        <label htmlFor="lead-requirement" className="block text-white text-sm font-medium mb-1.5">
          What Do You Need? <span className="text-brand-yellow">*</span>
        </label>
        <select
          id="lead-requirement"
          className={[
            "w-full bg-brand-black border rounded-xl px-4 py-3 text-white text-sm appearance-none cursor-pointer",
            "focus:outline-none focus:ring-2 focus:ring-brand-yellow/40 focus:border-brand-yellow transition-colors duration-200",
            errors.requirement ? "border-red-500/60" : "border-brand-black-border",
          ].join(" ")}
          {...register("requirement", { required: "Please select a requirement" })}
        >
          <option value="" className="bg-brand-black">Select a generator type...</option>
          {REQUIREMENTS.map((r) => (
            <option key={r} value={r} className="bg-brand-black">{r}</option>
          ))}
        </select>
        {errors.requirement && (
          <p className="mt-1 text-red-400 text-xs">{errors.requirement.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="lead-message" className="block text-white text-sm font-medium mb-1.5">
          Your Load / Details{" "}
          <span className="text-brand-gray font-normal">(optional but helps us quote faster)</span>
        </label>
        <textarea
          id="lead-message"
          rows={3}
          placeholder={PLACEHOLDER_MSG}
          className="w-full bg-brand-black border border-brand-black-border rounded-xl px-4 py-3 text-white placeholder-brand-gray/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-yellow/40 focus:border-brand-yellow transition-colors duration-200"
          {...register("message")}
        />
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth loading={isSubmitting}>
        <MessageCircle className="w-5 h-5" />
        Send via WhatsApp
      </Button>

      <p className="text-brand-gray/60 text-xs text-center">
        Your details open directly in WhatsApp. We never store your information.
      </p>
    </form>
  );
}

// ─── Full section component (used on Homepage) ───────────────
export function LeadCaptureForm() {
  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — Info */}
        <div>
          <p className="text-brand-yellow text-sm font-semibold uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Tell Us What You Need.{" "}
            <span className="text-gradient">We&apos;ll Handle The Rest.</span>
          </h2>
          <p className="text-brand-gray text-base leading-relaxed mb-8">
            Fill in your details and we&apos;ll send you a quote via WhatsApp within 30 minutes.
            No spam, no calls you didn&apos;t ask for.
          </p>

          {/* Quick contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-4 h-4 text-brand-yellow" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">WhatsApp / Call</p>
                <a href={`tel:${SITE.phone}`} className="text-brand-gray text-sm hover:text-brand-yellow transition-colors cursor-pointer">
                  {SITE.phoneFormatted}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center flex-shrink-0">
                <Send className="w-4 h-4 text-brand-yellow" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">Email</p>
                <a href={`mailto:${SITE.email}`} className="text-brand-gray text-sm hover:text-brand-yellow transition-colors cursor-pointer break-all">
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Form card */}
        <div className="bg-brand-black-card border border-brand-black-border rounded-2xl p-8">
          <LeadFormBody />
        </div>
      </div>
    </SectionWrapper>
  );
}
