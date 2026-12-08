"use client";

import { ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, CanvasProps } from "@react-three/fiber";

interface LazyCanvasProps {
  children: ReactNode;
  className?: string;
  camera?: CanvasProps["camera"];
  fallbackLabel?: string;
  minHeight?: string;
}

export function LazyCanvas({
  children,
  className = "",
  camera = { position: [0, 1.5, 5.5], fov: 45 },
  fallbackLabel = "3D DIGITAL MODULE",
  minHeight = "320px",
}: LazyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
      try {
        const c = document.createElement("canvas");
        setWebglOk(
          !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")))
        );
      } catch {
        setWebglOk(false);
      }
    });

    const el = containerRef.current;
    if (!el) return () => cancelAnimationFrame(raf);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ minHeight }}
    >
      {webglOk && inView ? (
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={camera}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      ) : (
        <div className="grid-backdrop flex h-full w-full items-center justify-center border border-white/10 bg-black/80 p-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="h-3 w-3 rounded-full bg-[#FF2020] shadow-[0_0_14px_#FF2020]" />
            <span className="font-display text-[10px] tracking-[0.26em] text-white/60">
              {fallbackLabel}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
