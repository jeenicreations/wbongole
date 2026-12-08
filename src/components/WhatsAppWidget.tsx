"use client";

import { MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function WhatsAppWidget() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Talk to our team on WhatsApp +91 7901394765"
      className="glass-panel neon-red-border animate-neon-pulse group fixed bottom-4 right-4 z-40 flex items-center gap-3.5 rounded-sm px-4 py-3 text-white transition-transform duration-200 hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FF2020] bg-[#FF2020] text-white shadow-[0_0_16px_rgba(255,32,32,0.7)] transition group-hover:scale-105">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF2020]">
          TALK TO OUR TEAM
        </span>
        <span className="mt-0.5 text-xs font-semibold tracking-wider text-white sm:text-sm">
          {BRAND.phoneDisplay}
        </span>
      </span>
    </a>
  );
}
