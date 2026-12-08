"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";
import { BRAND, SERVICE_DROPDOWN_OPTIONS } from "@/lib/constants";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (val: string) => void;
}

interface FieldErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  description?: string;
}

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const formOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    formOpenedAtRef.current = Date.now();
  }, []);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const service = selectedService;

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    const cleanedPhone = phone.replace(/[\s\-().]/g, "");
    if (!/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
      errors.phone = "Please enter a valid mobile number (10 to 15 digits).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!(SERVICE_DROPDOWN_OPTIONS as readonly string[]).includes(service)) {
      errors.service = "Please select a service.";
    }
    if (description.trim().length < 10) {
      errors.description = "Please describe your project (at least 10 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerMessage("");

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setServerMessage("Please correct the highlighted fields below.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          description: description.trim(),
          companyWebsite,
          formOpenedAt: formOpenedAtRef.current,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerMessage(
          data.error ||
            "Unable to submit your enquiry right now. Please try again or contact us on WhatsApp."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you! Your enquiry has been received by WORLD BUILDING. Our team will respond shortly."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setDescription("");
      setFieldErrors({});
      formOpenedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your enquiry. Please check your connection or message us on WhatsApp (+91 7901394765)."
      );
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.address.fullFormatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-b border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
            CONTACT US
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            LET&apos;S BUILD SOMETHING POWERFUL TOGETHER.
          </h2>
          <p className="mt-4 text-base text-white/75">
            Have a project in mind? Contact WORLD BUILDING and discuss your requirements.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="neon-red-border rounded-sm bg-black p-6 sm:p-9"
            >
              {/* Honeypot anti-spam trap */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="font-display block text-[10px] uppercase tracking-[0.2em] text-white/85"
                  >
                    FULL NAME <span className="text-[#FF2020]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-sm border border-white/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FF2020]"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-[#FF2020]">{fieldErrors.fullName}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="font-display block text-[10px] uppercase tracking-[0.2em] text-white/85"
                  >
                    PHONE NUMBER <span className="text-[#FF2020]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-sm border border-white/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FF2020]"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-[#FF2020]">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="font-display block text-[10px] uppercase tracking-[0.2em] text-white/85"
                  >
                    EMAIL ADDRESS <span className="text-[#FF2020]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-sm border border-white/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FF2020]"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#FF2020]">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Select a Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="font-display block text-[10px] uppercase tracking-[0.2em] text-white/85"
                  >
                    SELECT A SERVICE <span className="text-[#FF2020]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={service}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-white/20 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-[#FF2020]"
                  >
                    {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-black text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.service && (
                    <p className="mt-1.5 text-xs text-[#FF2020]">{fieldErrors.service}</p>
                  )}
                </div>
              </div>

              {/* Project Description */}
              <div className="mt-6">
                <label
                  htmlFor="description"
                  className="font-display block text-[10px] uppercase tracking-[0.2em] text-white/85"
                >
                  PROJECT DESCRIPTION <span className="text-[#FF2020]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your business goals, timeline, and required digital solution..."
                  className="mt-2 w-full resize-y rounded-sm border border-white/20 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FF2020]"
                />
                {fieldErrors.description && (
                  <p className="mt-1.5 text-xs text-[#FF2020]">{fieldErrors.description}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status === "error" && serverMessage && (
                <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#FF2020] bg-[#FF2020]/10 p-4 text-sm text-white">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" />
                  <span>{serverMessage}</span>
                </div>
              )}

              {status === "success" && serverMessage && (
                <div className="mt-6 flex items-start gap-3 rounded-sm border border-white/40 bg-white/10 p-4 text-sm text-white">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" />
                  <span>{serverMessage}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="neon-red-glow inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#FF2020] bg-[#FF2020] px-7 py-4 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      SUBMITTING...
                    </>
                  ) : (
                    <>
                      SUBMIT ENQUIRY
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/75 transition hover:text-[#FF2020]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF2020]" />
                  OR CHAT ON WHATSAPP
                </a>
              </div>
            </form>
          </div>

          {/* Right: Official Business Address & Google Maps Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-sm border border-white/15 bg-black p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-[#FF2020]" />
                  <span className="font-display text-xs uppercase tracking-[0.22em] text-[#FF2020]">
                    OFFICIAL BUSINESS ADDRESS
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold tracking-wider text-white">
                  {BRAND.address.company}
                </h3>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-white/10 py-5 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">
                      Building No./Flat No.
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.building}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">
                      Road/Street
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.street}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">
                      Locality
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.locality}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">City</dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.city}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">
                      District
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.district}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">State</dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.state}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">
                      PIN Code
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.pinCode}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-white/45">
                      Country
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address.country}</dd>
                  </div>
                </dl>

                {/* Direct Phone / WhatsApp */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-[#FF2020]"
                  >
                    <Phone className="h-4 w-4 text-[#FF2020]" />
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#FF2020] hover:underline"
                  >
                    WHATSAPP DIRECT <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Action Buttons: Get Directions & Copy Address */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#FF2020] bg-[#FF2020]/15 px-3 py-2.5 font-display text-[10px] uppercase tracking-[0.14em] text-white transition hover:bg-[#FF2020]"
                  >
                    GET DIRECTIONS
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/[0.03] px-3 py-2.5 font-display text-[10px] uppercase tracking-[0.14em] text-white transition hover:border-white"
                  >
                    {copied ? (
                      <>
                        COPIED <Check className="h-3.5 w-3.5 text-[#FF2020]" />
                      </>
                    ) : (
                      <>
                        COPY ADDRESS <Copy className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-6">
                <div className="overflow-hidden rounded-sm border border-white/20">
                  <iframe
                    title="WORLD BUILDING Location Search Map - Ongole, Andhra Pradesh"
                    src={BRAND.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-52 w-full grayscale invert contrast-125"
                  />
                </div>
                <p className="mt-2 text-[11px] leading-snug text-white/50">
                  Location search view for Pandaripuram, Ongole (523001). Building-level map pin
                  placement is not independently verified.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
