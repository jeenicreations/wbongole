"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, X, CheckCircle2 } from "lucide-react";
import {
  DEMO_PROJECTS,
  DemoProject,
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
} from "@/lib/constants";

function MockupPreview({ variant }: { variant: DemoProject["mockupVariant"] }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/15 bg-black p-4">
      <div className="grid-backdrop absolute inset-0 opacity-35" />
      <div className="relative flex h-full w-full flex-col rounded-sm border border-white/20 bg-black/90 p-3">
        {/* Top Mock Window Controls */}
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF2020]" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="font-display text-[8px] tracking-[0.2em] text-white/50">
            CONCEPT INTERFACE
          </span>
        </div>

        {variant === "web" && (
          <div className="grid flex-1 grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col justify-between rounded-sm border border-white/10 bg-white/[0.03] p-2.5">
              <div className="h-2.5 w-3/4 bg-[#FF2020]" />
              <div className="space-y-1.5">
                <div className="h-2 w-full bg-white/75" />
                <div className="h-2 w-2/3 bg-white/35" />
              </div>
              <div className="h-5 w-20 rounded-sm border border-[#FF2020] bg-[#FF2020]/20" />
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-sm border border-[#FF2020]/45 bg-[#FF2020]/10" />
              <div className="h-1/3 rounded-sm border border-white/15 bg-white/5" />
            </div>
          </div>
        )}

        {variant === "marketing" && (
          <div className="flex flex-1 flex-col justify-between gap-2">
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-sm border border-white/15 bg-white/[0.03] p-2"
                >
                  <div className="h-1.5 w-8 bg-[#FF2020]" />
                  <div className="mt-2 h-3 w-full bg-white/60" />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-2 rounded-sm border border-white/10 p-2.5">
              {[35, 58, 45, 76, 62, 88].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm ${i % 2 === 0 ? "bg-[#FF2020]" : "bg-white/75"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {variant === "seo" && (
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex items-center justify-between rounded-sm border border-[#FF2020]/50 px-2.5 py-1.5">
              <div className="h-2 w-1/2 bg-white/70" />
              <div className="h-2.5 w-10 bg-[#FF2020]" />
            </div>
            {[85, 70, 56].map((w, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-sm border border-white/10 bg-white/[0.03] px-2.5 py-2"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF2020]" />
                <div className="h-2 bg-white/70" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        )}

        {variant === "app" && (
          <div className="flex flex-1 items-center justify-center gap-4">
            <div className="flex h-full w-24 flex-col justify-between rounded-md border border-[#FF2020]/70 bg-black p-2">
              <div className="h-6 rounded-sm bg-[#FF2020]" />
              <div className="space-y-1.5">
                <div className="h-2 w-full bg-white/70" />
                <div className="h-2 w-2/3 bg-white/35" />
              </div>
              <div className="grid grid-cols-3 gap-1">
                <div className="h-3 bg-white/25" />
                <div className="h-3 bg-[#FF2020]" />
                <div className="h-3 bg-white/25" />
              </div>
            </div>
            <div className="flex h-4/5 w-24 flex-col justify-between rounded-md border border-white/25 bg-white/[0.03] p-2">
              <div className="h-2 w-10 bg-[#FF2020]" />
              <div className="h-10 rounded-sm border border-white/15 bg-white/5" />
              <div className="h-3 rounded-sm bg-white/60" />
            </div>
          </div>
        )}

        {variant === "software" && (
          <div className="grid flex-1 grid-cols-12 gap-2">
            <div className="col-span-3 flex flex-col gap-1.5 rounded-sm border border-white/10 bg-white/[0.03] p-1.5">
              <div className="h-2 bg-[#FF2020]" />
              <div className="h-2 bg-white/40" />
              <div className="h-2 bg-white/25" />
              <div className="h-2 bg-white/25" />
            </div>
            <div className="col-span-9 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="h-8 rounded-sm border border-[#FF2020]/45 bg-[#FF2020]/10" />
                <div className="h-8 rounded-sm border border-white/15 bg-white/5" />
              </div>
              <div className="flex-1 rounded-sm border border-white/15 bg-white/[0.02] p-2">
                <div className="space-y-1.5">
                  <div className="h-2 w-full bg-white/50" />
                  <div className="h-2 w-4/5 bg-white/30" />
                  <div className="h-2 w-3/5 bg-[#FF2020]/80" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface PortfolioSectionProps {
  onEnquireProject: (serviceFormValue: string) => void;
}

export function PortfolioSection({ onEnquireProject }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("All");
  const [activeProject, setActiveProject] = useState<DemoProject | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.category === selectedCategory);

  const mapCategoryToService = (category: DemoProject["category"]): string => {
    if (category === "Websites") return "Website Development";
    if (category === "Applications") return "App Development";
    if (category === "Software") return "Software Development";
    return category;
  };

  return (
    <section
      id="our-work"
      className="relative border-b border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
              OUR WORK
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
              DIGITAL IDEAS. POWERFUL EXECUTION.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/70">
              Explore our conceptual interface showcases below. All items shown are{" "}
              <span className="font-semibold text-white">DEMO PROJECTS</span> illustrating design
              and engineering capabilities.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-sm border px-3.5 py-2 font-display text-[10px] uppercase tracking-[0.16em] transition ${
                    active
                      ? "border-[#FF2020] bg-[#FF2020] text-white shadow-[0_0_16px_rgba(255,32,32,0.45)]"
                      : "border-white/20 bg-black text-white/75 hover:border-[#FF2020] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="group flex flex-col overflow-hidden rounded-sm border border-white/15 bg-black transition duration-300 hover:border-[#FF2020] hover:shadow-[0_0_28px_rgba(255,32,32,0.2)]"
              >
                <MockupPreview variant={project.mockupVariant} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-[#FF2020]/60 bg-[#FF2020]/15 px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.2em] text-[#FF2020]">
                      {project.badge}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-white/55">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-bold tracking-wider text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/70">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-sm border border-white/15 px-2 py-0.5 text-[10px] text-white/75"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/[0.03] px-4 py-3 font-display text-[10px] uppercase tracking-[0.2em] text-white transition group-hover:border-[#FF2020] group-hover:bg-[#FF2020]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    PREVIEW DEMO CONCEPT
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="neon-red-border relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm bg-black p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 cursor-pointer rounded-sm border border-white/20 p-2 text-white/75 transition hover:border-[#FF2020] hover:text-[#FF2020]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-sm border border-[#FF2020] bg-[#FF2020]/15 px-2.5 py-1 font-display text-[9px] tracking-[0.2em] text-[#FF2020]">
                  {activeProject.badge}
                </span>
                <span className="text-xs uppercase tracking-widest text-white/60">
                  {activeProject.category}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-wider text-white">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {activeProject.summary}
              </p>

              <div className="mt-6 overflow-hidden rounded-sm border border-white/15">
                <MockupPreview variant={activeProject.mockupVariant} />
              </div>

              <div className="mt-6">
                <p className="font-display text-[10px] uppercase tracking-[0.22em] text-[#FF2020]">
                  CONCEPT HIGHLIGHTS
                </p>
                <ul className="mt-3 space-y-2">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-white/20 px-2.5 py-1 text-xs text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const service = mapCategoryToService(activeProject.category);
                    setActiveProject(null);
                    onEnquireProject(service);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#FF2020] bg-[#FF2020] px-5 py-2.5 font-display text-[10px] uppercase tracking-[0.18em] text-white transition hover:bg-black"
                >
                  DISCUSS A SIMILAR PROJECT <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
