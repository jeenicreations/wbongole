"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES } from "@/lib/constants";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="relative bg-black pt-16 pb-28 sm:pb-16">
      {/* Subtle Neon Red Top Divider Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2020] to-transparent shadow-[0_0_14px_#FF2020]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" neonGlow className="mb-4" />
            <p className="font-display text-xs uppercase tracking-[0.2em] text-[#FF2020]">
              {BRAND.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {BRAND.subheadline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-[#FF2020]"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
              OUR SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`#service-${svc.id}`}
                    className="text-sm text-white/70 transition hover:text-[#FF2020]"
                  >
                    {svc.formValue}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
              CONTACT
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-[#FF2020]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FF2020]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition hover:text-[#FF2020]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#FF2020]" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" />
                <span>{BRAND.address.shortFooter}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs tracking-wider text-white/60">
            &copy; WORLD BUILDING. All Rights Reserved.
          </p>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/45">
            ONGOLE • ANDHRA PRADESH • INDIA
          </p>
        </div>
      </div>
    </footer>
  );
}
