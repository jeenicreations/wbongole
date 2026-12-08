"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, RotateCcw, SkipForward, Sparkles } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { BrandLogo } from "@/components/BrandLogo";
import { EarthGlobeScene } from "./EarthGlobeScene";
import { CorporateOfficeScene } from "./CorporateOfficeScene";

interface CinematicIntroProps {
  onComplete: (targetSection?: string) => void;
  onReplayReady?: () => void;
}

type StageInfo = {
  index: string;
  title: string;
  subtitle: string;
};

function getStageInfo(p: number): StageInfo {
  if (p < 0.22) {
    return {
      index: "01",
      title: "PLANET EARTH",
      subtitle: "DEEP SPACE ORBITAL VIEW",
    };
  }
  if (p < 0.42) {
    return {
      index: "02",
      title: "INDIA",
      subtitle: "ENTERING SOUTH ASIA CORRIDOR",
    };
  }
  if (p < 0.55) {
    return {
      index: "03",
      title: "ANDHRA PRADESH",
      subtitle: "EASTERN COASTLINE APPROACH",
    };
  }
  if (p < 0.68) {
    return {
      index: "04",
      title: "ONGOLE",
      subtitle: "ANDHRA PRADESH, INDIA — CITY REFERENCE",
    };
  }
  if (p < 0.84) {
    return {
      index: "05",
      title: "WORLD BUILDING CAMPUS",
      subtitle: "3D ARCHITECTURAL CONCEPT VISUALIZATION",
    };
  }
  if (p < 0.94) {
    return {
      index: "06",
      title: "INSIDE THE STUDIO",
      subtitle: "CONCEPT LOBBY & DIGITAL WORKSPACES",
    };
  }
  return {
    index: "07",
    title: "WORLD BUILDING",
    subtitle: "BUILDING THE DIGITAL FUTURE.",
  };
}

function checkWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const progressRef = useRef(0);
  const timelineRef = useRef<gsap.core.Tween | null>(null);

  const [progress, setProgress] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const [showRevealCard, setShowRevealCard] = useState(false);

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 768px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const raf = requestAnimationFrame(() => {
      setIsMobile(mobileMq.matches);
      setReducedMotion(motionMq.matches);
      setWebglOk(checkWebGLAvailable());
    });

    const handleMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const handleMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    mobileMq.addEventListener("change", handleMobile);
    motionMq.addEventListener("change", handleMotion);
    return () => {
      cancelAnimationFrame(raf);
      mobileMq.removeEventListener("change", handleMobile);
      motionMq.removeEventListener("change", handleMotion);
    };
  }, []);

  const finishIntro = useCallback(
    (sectionId?: string) => {
      timelineRef.current?.kill();
      onComplete(sectionId);
    },
    [onComplete]
  );

  // Start GSAP continuous timeline once WebGL scene mounts & is ready
  useEffect(() => {
    if (!sceneReady || reducedMotion || !webglOk) return;

    const state = { val: 0 };
    progressRef.current = 0;

    const tween = gsap.to(state, {
      val: 1,
      duration: isMobile ? 14.5 : 17.5,
      ease: "none",
      onUpdate: () => {
        progressRef.current = state.val;
        setProgress(state.val);
        if (state.val >= 0.94) {
          setShowRevealCard(true);
        }
      },
      onComplete: () => {
        progressRef.current = 1;
        setProgress(1);
        setShowRevealCard(true);
      },
    });

    timelineRef.current = tween;
    return () => {
      tween.kill();
    };
  }, [sceneReady, reducedMotion, webglOk, isMobile]);

  const handleRestartSequence = () => {
    setShowRevealCard(false);
    setReducedMotion(false);
    progressRef.current = 0;
    setProgress(0);
    timelineRef.current?.kill();

    const state = { val: 0 };
    const tween = gsap.to(state, {
      val: 1,
      duration: isMobile ? 14.5 : 17.5,
      ease: "none",
      onUpdate: () => {
        progressRef.current = state.val;
        setProgress(state.val);
        if (state.val >= 0.94) setShowRevealCard(true);
      },
      onComplete: () => {
        progressRef.current = 1;
        setProgress(1);
        setShowRevealCard(true);
      },
    });
    timelineRef.current = tween;
  };

  // Determine which sub-scene is visible inside the shared WebGL Canvas
  const showEarth = progress < 0.72;
  const showOffice = progress >= 0.66;

  // Atmospheric cloud-dive transition veil between Scene 4 (Ongole) and Scene 5 (Office)
  const transitionFlashOpacity =
    progress >= 0.65 && progress <= 0.73
      ? Math.sin(((progress - 0.65) / 0.08) * Math.PI)
      : 0;

  // Initial dark-screen fade-in for Scene 1
  const spaceFadeOpacity = progress < 0.06 ? 1 - progress / 0.06 : 0;

  const stage = getStageInfo(progress);

  // Fallback experience for reduced-motion or unsupported WebGL
  if (reducedMotion || !webglOk) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-6 text-center">
        <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 max-w-3xl">
          <p className="font-extended mb-4 text-[10px] uppercase tracking-[0.3em] text-[#FF2020]">
            ONGOLE • ANDHRA PRADESH • INDIA
          </p>
          <BrandLogo size="xl" neonGlow animateReveal priority className="mx-auto mb-8" />
          <h1 className="font-display text-2xl font-bold uppercase tracking-wider text-white sm:text-4xl">
            {BRAND.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {BRAND.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => finishIntro("services")}
              className="neon-red-glow inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#FF2020] bg-[#FF2020] px-6 py-3.5 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black hover:text-white"
            >
              EXPLORE OUR SERVICES <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => finishIntro("contact")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-white/40 bg-black/80 px-6 py-3.5 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:border-[#FF2020] hover:text-[#FF2020]"
            >
              GET IN TOUCH
            </button>
            {webglOk && (
              <button
                type="button"
                onClick={handleRestartSequence}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-white/20 px-4 py-3.5 text-xs uppercase tracking-widest text-white/75 transition hover:border-white hover:text-white"
              >
                <Play className="h-3.5 w-3.5 text-[#FF2020]" /> PLAY 3D INTRO
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black">
      {/* Shared WebGL Canvas */}
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ fov: 46, near: 0.04, far: 180, position: [0, 1.5, 9.4] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={() => {
          setSceneReady(true);
        }}
      >
        <Suspense fallback={null}>
          <EarthGlobeScene progressRef={progressRef} isMobile={isMobile} active={showEarth} />
          <CorporateOfficeScene
            progressRef={progressRef}
            isMobile={isMobile}
            active={showOffice}
            mode="intro"
          />
        </Suspense>
      </Canvas>

      {/* Initial Dark Space Fade-In */}
      {spaceFadeOpacity > 0 && (
        <div
          className="pointer-events-none absolute inset-0 bg-black"
          style={{ opacity: spaceFadeOpacity }}
        />
      )}

      {/* Atmospheric Transition Veil (Ongole -> Office Campus) */}
      {transitionFlashOpacity > 0 && (
        <div
          className="pointer-events-none absolute inset-0 bg-black"
          style={{ opacity: transitionFlashOpacity * 0.92 }}
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,32,32,0.35),transparent_65%)]"
            style={{ opacity: transitionFlashOpacity }}
          />
        </div>
      )}

      {/* Loading Indicator Overlay */}
      <AnimatePresence>
        {!sceneReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black px-6"
          >
            <BrandLogo size="lg" neonGlow priority className="mb-6" />
            <div className="h-0.5 w-56 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-1/2 animate-pulse bg-[#FF2020]" />
            </div>
            <p className="font-display mt-4 text-[10px] uppercase tracking-[0.3em] text-white/70">
              INITIALIZING 3D SPACE TELEMETRY...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top HUD Bar: Stage Telemetry + Accessibility / Skip Controls */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4 sm:p-7">
        <div className="glass-panel pointer-events-auto rounded-sm px-3.5 py-2.5 sm:px-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#FF2020] shadow-[0_0_10px_#FF2020]" />
            <span className="font-display text-[10px] tracking-[0.24em] text-[#FF2020]">
              SCENE {stage.index} / 07
            </span>
          </div>
          <p className="font-display mt-1 text-xs font-bold tracking-[0.18em] text-white sm:text-sm">
            {stage.title}
          </p>
          <p className="mt-0.5 text-[10px] tracking-[0.16em] text-white/70">
            {stage.subtitle}
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setReducedMotion(true)}
            className="hidden cursor-pointer rounded-sm border border-white/25 bg-black/75 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur-md transition hover:border-white hover:text-white sm:inline-flex"
          >
            REDUCED MOTION
          </button>
          <button
            type="button"
            onClick={() => finishIntro()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#FF2020]/70 bg-black/80 px-4 py-2 font-display text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:border-[#FF2020] hover:bg-[#FF2020] hover:text-white"
          >
            SKIP INTRO <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scene 4 Highlight Banner: ONGOLE */}
      <AnimatePresence>
        {progress >= 0.54 && progress < 0.68 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute bottom-20 left-1/2 z-20 -translate-x-1/2 text-center"
          >
            <div className="neon-red-border glass-panel rounded-sm px-6 py-3.5">
              <p className="font-display text-lg font-bold tracking-[0.32em] text-[#FF2020] sm:text-2xl">
                ONGOLE
              </p>
              <p className="font-display mt-1 text-[10px] tracking-[0.28em] text-white sm:text-xs">
                ANDHRA PRADESH, INDIA
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 5/6 Concept Office Disclaimer */}
      <AnimatePresence>
        {progress >= 0.69 && progress < 0.94 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-14 left-4 z-20 sm:left-7"
          >
            <div className="glass-panel inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-[10px] tracking-[0.14em] text-white/75">
              <Sparkles className="h-3 w-3 text-[#FF2020]" />
              <span>AI-GENERATED 3D CONCEPT OFFICE & ILLUSTRATIVE TEAM</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 7: Main Website Reveal Overlay */}
      <AnimatePresence>
        {showRevealCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/72 px-6 text-center backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <BrandLogo size="xl" neonGlow animateReveal priority className="mx-auto mb-7" />

              <h1 className="font-display text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-4xl md:text-5xl">
                {BRAND.tagline}
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {BRAND.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => finishIntro("services")}
                  className="neon-red-glow inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#FF2020] bg-[#FF2020] px-7 py-3.5 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black"
                >
                  EXPLORE OUR SERVICES <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => finishIntro("contact")}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-white/50 bg-black/80 px-7 py-3.5 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:border-[#FF2020] hover:text-[#FF2020]"
                >
                  GET IN TOUCH
                </button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => finishIntro()}
                  className="cursor-pointer text-xs uppercase tracking-[0.22em] text-white/75 underline decoration-[#FF2020] underline-offset-4 transition hover:text-white"
                >
                  ENTER WEBSITE
                </button>
                <button
                  type="button"
                  onClick={handleRestartSequence}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-[#FF2020]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> REPLAY
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Cinematic Progress Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6">
        <div className="mx-auto flex max-w-4xl items-center gap-4">
          <span className="font-display text-[10px] tracking-[0.2em] text-white/65">
            {Math.round(progress * 100)}%
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
            <div
              className="h-full bg-[#FF2020] shadow-[0_0_12px_#FF2020]"
              style={{ width: `${Math.min(100, progress * 100)}%` }}
            />
          </div>
          <span className="hidden font-display text-[10px] tracking-[0.2em] text-white/65 sm:inline">
            SPACE → ONGOLE → STUDIO
          </span>
        </div>
      </div>
    </div>
  );
}
