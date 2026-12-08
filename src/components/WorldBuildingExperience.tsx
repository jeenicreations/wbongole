"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { OfficeSection } from "@/components/sections/OfficeSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

import { SERVICE_DROPDOWN_OPTIONS } from "@/lib/constants";

export function WorldBuildingExperience() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [selectedService, setSelectedService] = useState<string>(SERVICE_DROPDOWN_OPTIONS[0]);

  const handleIntroComplete = useCallback((targetSection?: string) => {
    setShowIntro(false);
    if (targetSection) {
      setTimeout(() => {
        document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth" });
      }, 280);
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const handleEnquireService = useCallback((serviceFormValue: string) => {
    setSelectedService(serviceFormValue);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <AnimatePresence mode="wait">
        {showIntro && (
          <motion.div
            key={`intro-${introKey}`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
          >
            <CinematicIntro onComplete={handleIntroComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Website Structure (mounted behind intro for smooth immediate transition) */}
      <Navbar onReplayIntro={handleReplayIntro} />
      <main>
        <HeroSection onReplayIntro={handleReplayIntro} />
        <AboutSection />
        <ServicesSection onEnquireService={handleEnquireService} />
        <PortfolioSection onEnquireProject={handleEnquireService} />
        <WhyChooseSection />
        <ProcessSection />
        <OfficeSection />
        <TeamSection />
        <VideoSection />
        <ContactSection selectedService={selectedService} onServiceChange={setSelectedService} />
      </main>
      <Footer />
      {!showIntro && <WhatsAppWidget />}
    </div>
  );
}
