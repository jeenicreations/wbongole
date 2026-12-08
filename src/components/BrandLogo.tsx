"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  neonGlow?: boolean;
  animateReveal?: boolean;
  priority?: boolean;
}

const SIZE_MAP = {
  sm: { width: 170, height: 18 },
  md: { width: 220, height: 23 },
  lg: { width: 340, height: 35 },
  xl: { width: 520, height: 53 },
};

export function BrandLogo({
  className = "",
  size = "md",
  neonGlow = false,
  animateReveal = false,
  priority = false,
}: BrandLogoProps) {
  const dims = SIZE_MAP[size];

  const imgElement = (
    <Image
      src="/images/worldbuilding-logo.png"
      alt="WORLD BUILDING"
      width={dims.width}
      height={dims.height}
      priority={priority}
      className={`h-auto w-auto select-none object-contain ${
        neonGlow
          ? "drop-shadow-[0_0_12px_rgba(255,32,32,0.75)] drop-shadow-[0_0_24px_rgba(255,255,255,0.35)]"
          : "drop-shadow-[0_0_8px_rgba(255,255,255,0.22)]"
      }`}
      style={{ maxWidth: "100%" }}
    />
  );

  if (!animateReveal) {
    return <span className={`inline-flex items-center ${className}`}>{imgElement}</span>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, filter: "brightness(0.4) blur(6px)" }}
      animate={{ opacity: 1, scale: 1, filter: "brightness(1) blur(0px)" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <motion.div
        initial={{ opacity: 0.9, scaleX: 0.2 }}
        animate={{ opacity: 0, scaleX: 1.35 }}
        transition={{ duration: 1.25, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#FF2020]/30 blur-2xl"
      />
      {imgElement}
    </motion.div>
  );
}
