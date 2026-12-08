"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import { ArrowRight, Play, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { LazyCanvas } from "@/components/3d/LazyCanvas";

function HeroBuildingAndTechScene() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 18 - 9;
      arr[i * 3 + 1] = (Math.sin(i * 78.233) * 19341.123 % 1) * 10 - 5;
      arr[i * 3 + 2] = (Math.sin(i * 45.164) * 28491.77 % 1) * 14 - 7;
    }
    return arr;
  }, []);

  useFrame(({ pointer, clock, camera }) => {
    const t = clock.getElapsedTime();
    // Subtle mouse parallax camera motion
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.75 + 2.2, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.4 + 2.3, 0.04);
    camera.lookAt(1.6, 1.4, 0);

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.16) * 0.14 - 0.32;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.25;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.18;
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[8, 12, 8]} intensity={1.4} color="#ffffff" />
      <pointLight position={[2.6, 3.2, 4.5]} intensity={18} distance={16} color="#ff2020" />
      <pointLight position={[-4, 1.5, 3]} intensity={8} distance={14} color="#ffffff" />

      {/* Subtle Digital Particle Field */}
      <Points positions={particlePositions} stride={3}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.032}
          sizeAttenuation
          depthWrite={false}
          opacity={0.45}
        />
      </Points>

      {/* Architectural Corporate Office Silhouette positioned on right half */}
      <group ref={groupRef} position={[3.2, -1.35, -0.8]}>
        {/* Reflective dark plinth */}
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[6.8, 0.12, 5.2]} />
          <meshStandardMaterial color="#09090c" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.02, 2.61]}>
          <boxGeometry args={[6.82, 0.025, 0.02]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>

        {/* Main Glass & Black Steel Corporate Tower */}
        <mesh position={[0, 2.8, 0]}>
          <boxGeometry args={[3.4, 5.6, 2.6]} />
          <meshStandardMaterial color="#07070a" metalness={0.85} roughness={0.18} />
        </mesh>
        {/* Side Tech Wing */}
        <mesh position={[-2.1, 1.8, 0.2]}>
          <boxGeometry args={[1.6, 3.6, 2.1]} />
          <meshStandardMaterial color="#0a0a0e" metalness={0.8} roughness={0.25} />
        </mesh>

        {/* Red Neon Architectural Horizontal Strips */}
        {[0.8, 1.9, 3.0, 4.1, 5.2].map((y, idx) => (
          <group key={idx}>
            <mesh position={[0, y, 1.32]}>
              <boxGeometry args={[3.44, 0.035, 0.03]} />
              <meshBasicMaterial color="#ff2020" />
            </mesh>
            {/* Glowing Interior Floor Band */}
            <mesh position={[0, y - 0.45, 1.31]}>
              <planeGeometry args={[2.9, 0.34]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
            </mesh>
          </group>
        ))}

        {/* Vertical Neon Edge Rails */}
        {[-1.72, 1.72].map((x, idx) => (
          <mesh key={idx} position={[x, 2.8, 1.32]}>
            <boxGeometry args={[0.04, 5.6, 0.04]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
        ))}

        {/* Entrance Canopy */}
        <mesh position={[0, 0.9, 1.75]}>
          <boxGeometry args={[2.4, 0.08, 0.9]} />
          <meshStandardMaterial color="#121216" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.87, 2.21]}>
          <boxGeometry args={[2.42, 0.025, 0.02]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>

        {/* Orbiting Neon Rings & Floating Geometric Tech Elements */}
        <mesh ref={ring1Ref} position={[0, 2.8, 0]} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[3.15, 0.014, 12, 96]} />
          <meshBasicMaterial color="#ff2020" transparent opacity={0.65} />
        </mesh>
        <mesh ref={ring2Ref} position={[0, 2.8, 0]} rotation={[-Math.PI / 3, -0.4, 0]}>
          <torusGeometry args={[3.6, 0.01, 12, 96]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
        </mesh>

        <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.7}>
          <mesh position={[-3.3, 4.4, 1.2]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshBasicMaterial color="#ff2020" wireframe />
          </mesh>
        </Float>
        <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.6}>
          <mesh position={[2.8, 4.9, 0.9]}>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.45} />
          </mesh>
        </Float>
      </group>
    </>
  );
}

interface HeroSectionProps {
  onReplayIntro: () => void;
}

export function HeroSection({ onReplayIntro }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/10 bg-black pt-20"
    >
      {/* 3D Hero Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
        <LazyCanvas
          camera={{ position: [2.2, 2.3, 8.2], fov: 44 }}
          minHeight="100vh"
          fallbackLabel="3D CORPORATE ARCHITECTURE"
        >
          <HeroBuildingAndTechScene />
        </LazyCanvas>
      </div>

      {/* Atmospheric Vignette for Crisp Typography Legibility */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black via-black/80 to-black/25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-black to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-sm border border-white/20 bg-black/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#FF2020] shadow-[0_0_10px_#FF2020]" />
            <span className="font-display text-[10px] uppercase tracking-[0.24em] text-white/85">
              DIGITAL MARKETING & SOFTWARE DEVELOPMENT
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold uppercase leading-[1.08] tracking-[0.06em] sm:text-6xl lg:text-[4.25rem]">
            <span className="text-hollow-white block">BUILDING THE</span>
            <span className="text-hollow-red mt-1 block">DIGITAL FUTURE.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {BRAND.heroDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("services")}
              className="neon-red-glow inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#FF2020] bg-[#FF2020] px-7 py-4 font-display text-xs uppercase tracking-[0.18em] text-white transition hover:bg-black"
            >
              EXPLORE OUR SERVICES <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-white/40 bg-black/75 px-7 py-4 font-display text-xs uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:border-[#FF2020] hover:text-[#FF2020]"
            >
              <MessageSquare className="h-4 w-4 text-[#FF2020]" />
              LET&apos;S TALK
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-white/15 bg-black/60 px-5 py-4 font-display text-[10px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-md transition hover:border-white hover:text-white"
            >
              <Play className="h-3.5 w-3.5 text-[#FF2020]" />
              REPLAY 3D INTRO
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
