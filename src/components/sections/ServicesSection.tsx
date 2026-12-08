"use client";

import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { LazyCanvas } from "@/components/3d/LazyCanvas";
import { ServiceVisual3D } from "./ServiceVisual3D";

interface ServicesSectionProps {
  onEnquireService: (serviceFormValue: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative border-b border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl sm:mb-20"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
            OUR SERVICES
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            ENGINEERED FOR MODERN DIGITAL GROWTH.
          </h2>
        </motion.div>

        {/* Five Separate Premium Service Sections */}
        <div className="space-y-20 sm:space-y-28">
          {SERVICES.map((service, index) => {
            const visualFirst = index % 2 === 1;
            return (
              <motion.article
                key={service.id}
                id={`service-${service.id}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6 }}
                className="neon-red-border relative overflow-hidden rounded-sm bg-black p-6 sm:p-10 lg:p-12"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2020] to-transparent" />

                <div className="grid items-center gap-10 lg:grid-cols-12">
                  {/* Text & Features */}
                  <div className={`lg:col-span-6 ${visualFirst ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs tracking-[0.25em] text-[#FF2020]">
                        SERVICE {service.number}
                      </span>
                      <span className="h-[1px] w-10 bg-[#FF2020]/60" />
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-white/80">
                      {service.description}
                    </p>

                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 rounded-sm border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-white/90"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#FF2020]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => onEnquireService(service.formValue)}
                        className="neon-red-glow inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#FF2020] bg-[#FF2020] px-6 py-3.5 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black"
                      >
                        ENQUIRE NOW <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive 3D Visual */}
                  <div className={`lg:col-span-6 ${visualFirst ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="relative overflow-hidden rounded-sm border border-white/15 bg-black">
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,32,32,0.14),transparent_70%)]" />
                      <LazyCanvas
                        camera={{ position: [0, 0.75, 4.7], fov: 44 }}
                        minHeight="340px"
                        fallbackLabel={service.visualCaption}
                      >
                        <ServiceVisual3D serviceId={service.id} />
                      </LazyCanvas>
                      <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5">
                        <span className="font-display text-[10px] tracking-[0.22em] text-white/65">
                          {service.visualCaption}
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-[#FF2020]">
                          DRAG TO ROTATE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
