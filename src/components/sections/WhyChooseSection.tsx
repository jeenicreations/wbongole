"use client";

import { Cpu, Headset, Layers, ShieldCheck, Sparkles, Target } from "lucide-react";
import { motion } from "framer-motion";
import { WHY_CHOOSE_ITEMS } from "@/lib/constants";

const ICON_MAP = {
  target: Target,
  cpu: Cpu,
  sparkles: Sparkles,
  shield: ShieldCheck,
  headset: Headset,
  layers: Layers,
};

export function WhyChooseSection() {
  return (
    <section className="relative border-b border-white/10 bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
            THE WORLD BUILDING STANDARD
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            WHY WORLD BUILDING?
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconType];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-sm border border-white/15 bg-black p-7 transition duration-300 hover:border-[#FF2020] hover:shadow-[0_0_28px_rgba(255,32,32,0.22)]"
              >
                {/* Animated Red Border Beam */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/5">
                  <div className="animate-border-scan h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF2020] to-transparent" />
                </div>

                {/* Isometric 3D-Styled Icon Pedestal */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-sm border border-[#FF2020]/60 bg-[#FF2020]/10 shadow-[4px_4px_0_rgba(255,32,32,0.3)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-[6px_6px_0_rgba(255,32,32,0.6)]">
                    <Icon className="h-5 w-5 text-[#FF2020]" />
                  </div>
                  <span className="font-display text-xs tracking-[0.22em] text-white/30">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
