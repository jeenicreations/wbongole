"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "power2.out",
            duration: 1.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        ".process-step-card",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.14,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
            HOW WE WORK
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            OUR WORK PROCESS.
          </h2>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative mt-16">
          {/* Glowing Horizontal Connecting Line (Desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-[2px] bg-white/10 lg:block">
            <div
              ref={lineRef}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-gradient-to-r from-[#FF2020] via-[#FF2020] to-white/80 shadow-[0_0_16px_#FF2020]"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="process-step-card group relative flex flex-col"
              >
                {/* Animated Step Node */}
                <div className="relative z-10 mb-6 flex items-center gap-3 lg:justify-start">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FF2020] bg-black font-display text-xs font-bold tracking-widest text-white shadow-[0_0_20px_rgba(255,32,32,0.45)] transition duration-300 group-hover:scale-110 group-hover:bg-[#FF2020]">
                    {item.step}
                  </div>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-[#FF2020]/70 to-transparent lg:hidden" />
                </div>

                <div className="glass-panel flex-1 rounded-sm p-6 transition duration-300 group-hover:border-[#FF2020]/75 group-hover:shadow-[0_0_24px_rgba(255,32,32,0.18)]">
                  <span className="font-display text-[10px] tracking-[0.24em] text-[#FF2020]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display mt-2 text-base font-bold uppercase tracking-wider text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
