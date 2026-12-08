"use client";

import { useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { Building2, DoorOpen, Monitor, Presentation, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { LazyCanvas } from "@/components/3d/LazyCanvas";
import {
  CorporateOfficeScene,
  OfficeCameraPreset,
} from "@/components/intro/CorporateOfficeScene";

const ZONE_BUTTONS: {
  id: Exclude<OfficeCameraPreset, "intro">;
  label: string;
  caption: string;
  icon: typeof Building2;
}[] = [
  {
    id: "exterior",
    label: "EXTERIOR CAMPUS",
    caption: "Black glass tower, neon LED architectural outlines & reflective plaza",
    icon: Building2,
  },
  {
    id: "lobby",
    label: "RECEPTION LOBBY",
    caption: "Illuminated WORLD BUILDING logo wall, reception desk & staff greeting area",
    icon: DoorOpen,
  },
  {
    id: "workstations",
    label: "WORKSTATIONS",
    caption: "Modern dual-monitor workstations with engineering & marketing teams",
    icon: Monitor,
  },
  {
    id: "meeting",
    label: "MEETING ROOM",
    caption: "Glass-walled strategy room with digital presentation displays",
    icon: Presentation,
  },
];

export function OfficeSection() {
  const [activePreset, setActivePreset] =
    useState<Exclude<OfficeCameraPreset, "intro">>("exterior");
  const [freeOrbit, setFreeOrbit] = useState(false);

  return (
    <section
      id="our-office"
      className="relative border-b border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
              OUR OFFICE — 3D ARCHITECTURAL CONCEPT
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
              INSIDE WORLD BUILDING
            </h2>
            <p className="font-display mt-2 text-xs uppercase tracking-[0.22em] text-white/75 sm:text-sm">
              A SPACE FOR IDEAS, INNOVATION AND DIGITAL GROWTH.
            </p>
          </motion.div>

          <div className="inline-flex items-center gap-2 rounded-sm border border-[#FF2020]/50 bg-[#FF2020]/10 px-3.5 py-2 text-[11px] text-white/85">
            <Sparkles className="h-4 w-4 shrink-0 text-[#FF2020]" />
            <span>
              3D Concept Visualization — Fictional architectural concept, not a photograph of the
              registered office.
            </span>
          </div>
        </div>

        {/* Interactive 3D Campus Viewport */}
        <div className="neon-red-border relative mt-10 overflow-hidden rounded-sm bg-black">
          <LazyCanvas
            camera={{ position: [8.5, 4.2, 16.5], fov: 44 }}
            minHeight="480px"
            fallbackLabel="3D CORPORATE OFFICE CONCEPT"
          >
            <CorporateOfficeScene
              mode="showcase"
              preset={activePreset}
              active
            />
            {freeOrbit && <OrbitControls enableDamping maxPolarAngle={Math.PI / 2.05} minDistance={3} maxDistance={28} />}
          </LazyCanvas>

          {/* Overlay Camera Mode Switcher */}
          <div className="border-t border-white/15 bg-black/90 p-4 backdrop-blur-md">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex flex-wrap gap-2">
                {ZONE_BUTTONS.map((zone) => {
                  const Icon = zone.icon;
                  const active = activePreset === zone.id && !freeOrbit;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => {
                        setFreeOrbit(false);
                        setActivePreset(zone.id);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2.5 font-display text-[10px] uppercase tracking-[0.16em] transition ${
                        active
                          ? "border-[#FF2020] bg-[#FF2020] text-white shadow-[0_0_16px_rgba(255,32,32,0.45)]"
                          : "border-white/20 bg-black text-white/80 hover:border-[#FF2020] hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {zone.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setFreeOrbit((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2.5 font-display text-[10px] uppercase tracking-[0.16em] transition ${
                    freeOrbit
                      ? "border-white bg-white text-black"
                      : "border-white/25 bg-black text-white/75 hover:border-white"
                  }`}
                >
                  {freeOrbit ? "FREE ORBIT: ON (DRAG / ZOOM)" : "ENABLE FREE ORBIT"}
                </button>
              </div>

              <p className="text-xs text-white/65">
                {ZONE_BUTTONS.find((z) => z.id === activePreset)?.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
