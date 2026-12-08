"use client";

import { motion } from "framer-motion";
import { Code2, Laptop, MessageSquare, Users } from "lucide-react";

const TEAM_SCENES = [
  {
    code: "ZONE 01",
    title: "SOFTWARE & WEB ENGINEERING",
    description:
      "Illustrative fictional studio scene showing collaborative engineering workstations focused on web platforms and custom software.",
    icon: Code2,
  },
  {
    code: "ZONE 02",
    title: "DIGITAL STRATEGY & SEO DESK",
    description:
      "Concept collaborative environment focused on campaign planning, search visibility analysis, and structured marketing execution.",
    icon: Laptop,
  },
  {
    code: "ZONE 03",
    title: "CREATIVE BRAINSTORMING",
    description:
      "Illustrative design studio discussions centering on interface architecture, mobile UX flows, and modern visual identity.",
    icon: Users,
  },
  {
    code: "ZONE 04",
    title: "MEETING & CLIENT ALIGNMENT",
    description:
      "Glass-walled conference environment designed for clear project reviews, roadmap alignment, and technical architecture walkthroughs.",
    icon: MessageSquare,
  },
];

export function TeamSection() {
  return (
    <section className="relative border-b border-white/10 bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
            OUR TEAM
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            PEOPLE BEHIND THE DIGITAL FUTURE.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
            A collaborative digital technology environment uniting strategy, design, marketing,
            and engineering. Visual scenes represent illustrative studio concepts rather than
            named individual staff profiles.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TEAM_SCENES.map((scene, idx) => {
            const Icon = scene.icon;
            return (
              <motion.div
                key={scene.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-sm border border-white/15 bg-black p-7 transition duration-300 hover:border-[#FF2020] hover:shadow-[0_0_24px_rgba(255,32,32,0.2)]"
              >
                {/* Futuristic Illustrative Studio Silhouette Banner */}
                <div className="relative mb-6 flex h-44 items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-black">
                  <div className="grid-backdrop absolute inset-0 opacity-45" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,32,32,0.18),transparent_68%)]" />

                  {/* Stylized Vector Studio Desk & Collaborative Figures */}
                  <svg
                    viewBox="0 0 320 140"
                    className="relative z-10 h-32 w-full max-w-[290px]"
                    aria-hidden="true"
                  >
                    <line x1="20" y1="115" x2="300" y2="115" stroke="#FF2020" strokeWidth="1.5" />
                    {/* Left Monitor & Figure */}
                    <rect
                      x="55"
                      y="64"
                      width="62"
                      height="36"
                      rx="2"
                      fill="#09090b"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                    <rect x="64" y="72" width="32" height="5" fill="#FF2020" />
                    <rect x="64" y="82" width="44" height="3" fill="#FFFFFF" fillOpacity="0.6" />
                    <circle cx="40" cy="60" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
                    <path
                      d="M24 115 C24 88 56 88 56 115"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                    />
                    {/* Right Monitor & Figure */}
                    <rect
                      x="185"
                      y="58"
                      width="72"
                      height="42"
                      rx="2"
                      fill="#09090b"
                      stroke="#FF2020"
                      strokeWidth="1.2"
                    />
                    <rect x="195" y="68" width="48" height="4" fill="#FFFFFF" />
                    <rect x="195" y="78" width="34" height="4" fill="#FF2020" />
                    <circle cx="276" cy="56" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
                    <path
                      d="M260 115 C260 86 292 86 292 115"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                    />
                    {/* Collaboration Signal Arc */}
                    <path
                      d="M124 76 Q155 44 180 72"
                      fill="none"
                      stroke="#FF2020"
                      strokeDasharray="4 4"
                      strokeWidth="1.3"
                    />
                  </svg>

                  <span className="absolute right-3 top-3 rounded-sm border border-white/20 bg-black/85 px-2 py-0.5 font-display text-[9px] tracking-[0.2em] text-white/70">
                    ILLUSTRATIVE CONCEPT
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-display text-[10px] tracking-[0.24em] text-[#FF2020]">
                    {scene.code}
                  </span>
                  <Icon className="h-4 w-4 text-[#FF2020]" />
                </div>

                <h3 className="font-display mt-2 text-lg font-bold uppercase tracking-wider text-white">
                  {scene.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {scene.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
