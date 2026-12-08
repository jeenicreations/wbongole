"use client";

import { useEffect, useRef, useState } from "react";
import { Film, Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";

export function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [hasSuppliedVideo, setHasSuppliedVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [progress, setProgress] = useState(0);

  // Check honestly if client supplied /videos/office-tour.mp4 exists
  useEffect(() => {
    let cancelled = false;
    fetch("/videos/office-tour.mp4", { method: "HEAD" })
      .then((res) => {
        if (!cancelled && res.ok) {
          setHasSuppliedVideo(true);
        }
      })
      .catch(() => {
        if (!cancelled) setHasSuppliedVideo(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const togglePlay = () => {
    if (!hasSuppliedVideo || !videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const handleScrub = (pct: number) => {
    setProgress(pct);
    if (videoRef.current && Number.isFinite(videoRef.current.duration)) {
      videoRef.current.currentTime = (pct / 100) * videoRef.current.duration;
    }
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section className="relative border-b border-white/10 bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
            WORKSPACE SHOWCASE
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
            EXPERIENCE OUR WORKSPACE
          </h2>
        </motion.div>

        {/* Responsive Black Video Frame with Neon Red Border */}
        <div
          ref={containerRef}
          className="neon-red-border relative mt-12 overflow-hidden rounded-sm bg-black"
        >
          <div className="relative aspect-video w-full bg-black">
            {hasSuppliedVideo ? (
              <video
                ref={videoRef}
                src="/videos/office-tour.mp4"
                poster="/images/worldbuilding-logo-original.png"
                playsInline
                onTimeUpdate={() => {
                  if (videoRef.current && videoRef.current.duration) {
                    setProgress(
                      (videoRef.current.currentTime / videoRef.current.duration) * 100
                    );
                  }
                }}
                onEnded={() => setIsPlaying(false)}
                onClick={togglePlay}
                className="h-full w-full cursor-pointer object-cover"
              />
            ) : (
              /* Honest Replaceable Placeholder when client footage is not yet provided */
              <div className="grid-backdrop relative flex h-full w-full flex-col items-center justify-center bg-black px-6 text-center">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,32,32,0.18),transparent_65%)]" />
                <div className="relative z-10 flex max-w-xl flex-col items-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#FF2020] bg-[#FF2020]/15 shadow-[0_0_24px_rgba(255,32,32,0.45)]">
                    <Film className="h-7 w-7 text-[#FF2020]" />
                  </div>
                  <BrandLogo size="md" neonGlow className="mb-4" />
                  <p className="font-display text-xs uppercase tracking-[0.22em] text-white sm:text-sm">
                    CLIENT OFFICE VIDEO PLACEHOLDER
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                    Supplied office video footage has not been added to this deployment yet. Place
                    an official MP4 recording at{" "}
                    <code className="rounded border border-white/20 bg-white/5 px-1.5 py-0.5 text-white">
                      public/videos/office-tour.mp4
                    </code>{" "}
                    to activate playback here.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Professional Player Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 bg-black/95 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                disabled={!hasSuppliedVideo}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#FF2020]/70 bg-[#FF2020]/15 text-white transition hover:bg-[#FF2020] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <span className="font-display text-[10px] uppercase tracking-[0.2em] text-white/75">
                {hasSuppliedVideo
                  ? isPlaying
                    ? "PLAYING OFFICE TOUR"
                    : "READY TO PLAY"
                  : "AWAITING SUPPLIED OFFICE VIDEO"}
              </span>
            </div>

            {/* Scrubber */}
            <div className="order-last w-full sm:order-none sm:flex-1 sm:px-4">
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                disabled={!hasSuppliedVideo}
                onChange={(e) => handleScrub(Number(e.target.value))}
                aria-label="Video timeline"
                className="h-1 w-full cursor-pointer accent-[#FF2020] disabled:cursor-not-allowed disabled:opacity-40"
              />
            </div>

            {/* Volume + Fullscreen */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleMute}
                disabled={!hasSuppliedVideo}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="cursor-pointer text-white/80 transition hover:text-[#FF2020] disabled:opacity-40"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                disabled={!hasSuppliedVideo}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="h-1 w-20 cursor-pointer accent-[#FF2020] disabled:opacity-40"
              />
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-white/20 text-white/80 transition hover:border-[#FF2020] hover:text-[#FF2020]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
