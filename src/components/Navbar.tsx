"use client";

import { useEffect, useState } from "react";
import { Menu, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { BrandLogo } from "@/components/BrandLogo";

interface NavbarProps {
  onReplayIntro: () => void;
}

export function Navbar({ onReplayIntro }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/15 bg-black/85 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
          : "border-b border-white/10 bg-black/60 backdrop-blur-lg"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Left: WORLD BUILDING Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("home");
          }}
          className="flex shrink-0 items-center transition hover:opacity-90"
          aria-label="WORLD BUILDING Home"
        >
          <BrandLogo size="sm" priority className="w-[140px] sm:w-[175px]" />
        </a>

        {/* Center: Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative inline-flex items-center px-3 py-2 font-display text-[11px] tracking-[0.16em] transition-colors ${
                    isActive ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] bg-[#FF2020] shadow-[0_0_10px_#FF2020]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Replay Intro + GET IN TOUCH */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 3D Earth-to-Office Intro"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/20 px-3 py-2 font-display text-[10px] tracking-[0.16em] text-white/75 transition hover:border-[#FF2020] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#FF2020]" />
            <span>3D INTRO</span>
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("contact");
            }}
            className="inline-flex items-center rounded-sm border border-[#FF2020] bg-[#FF2020] px-4 py-2 font-display text-[10px] tracking-[0.18em] text-white shadow-[0_0_18px_rgba(255,32,32,0.4)] transition hover:bg-black hover:shadow-[0_0_24px_rgba(255,32,32,0.65)]"
          >
            GET IN TOUCH
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onReplayIntro}
            aria-label="Replay 3D Intro"
            className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-white/20 p-2 text-white/80 transition hover:border-[#FF2020] hover:text-[#FF2020]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-white/20 p-2 text-white transition hover:border-[#FF2020]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-white/15 bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`flex items-center justify-between rounded-sm px-3 py-3 font-display text-xs tracking-[0.18em] transition ${
                      isActive
                        ? "border-l-2 border-[#FF2020] bg-white/5 text-white"
                        : "text-white/75 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020] shadow-[0_0_8px_#FF2020]" />
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("contact");
                }}
                className="mt-3 inline-flex items-center justify-center rounded-sm border border-[#FF2020] bg-[#FF2020] px-4 py-3 font-display text-xs tracking-[0.18em] text-white"
              >
                GET IN TOUCH
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
