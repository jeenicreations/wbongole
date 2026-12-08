"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Cpu, Lightbulb, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { LazyCanvas } from "@/components/3d/LazyCanvas";

function AboutLaptopScene() {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.45) * 0.35 - 0.25;
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.08;
    }
    if (ringARef.current) ringARef.current.rotation.z = t * 0.45;
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.32;
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 8, 6]} intensity={1.5} color="#ffffff" />
      <pointLight position={[0, 1.5, 3]} intensity={14} distance={12} color="#ff2020" />

      <group ref={rootRef} position={[0, -0.35, 0]}>
        {/* Red Neon Orbiting Rings */}
        <mesh ref={ringARef} position={[0, 0.7, -0.2]} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[2.15, 0.016, 12, 84]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>
        <mesh ref={ringBRef} position={[0, 0.7, -0.2]} rotation={[-Math.PI / 3, -0.3, 0]}>
          <torusGeometry args={[2.5, 0.01, 12, 84]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
        </mesh>

        {/* Premium 3D Laptop Base */}
        <mesh position={[0, 0, 0.35]}>
          <boxGeometry args={[2.25, 0.07, 1.48]} />
          <meshStandardMaterial color="#111114" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.04, 0.25]}>
          <boxGeometry args={[1.9, 0.012, 0.78]} />
          <meshStandardMaterial color="#050507" roughness={0.5} />
        </mesh>
        {/* Trackpad red accent border */}
        <mesh position={[0, 0.041, 0.84]}>
          <boxGeometry args={[0.62, 0.01, 0.34]} />
          <meshBasicMaterial color="#ff2020" wireframe />
        </mesh>

        {/* Laptop Display Lid */}
        <group position={[0, 0.04, -0.38]} rotation={[-0.24, 0, 0]}>
          <mesh position={[0, 0.72, 0]}>
            <boxGeometry args={[2.25, 1.44, 0.05]} />
            <meshStandardMaterial color="#0d0d10" metalness={0.88} roughness={0.18} />
          </mesh>
          {/* Glowing Screen */}
          <mesh position={[0, 0.72, 0.03]}>
            <planeGeometry args={[2.08, 1.28]} />
            <meshBasicMaterial color="#08080a" />
          </mesh>
          {/* Red Top Header Bar */}
          <mesh position={[0, 1.18, 0.035]}>
            <planeGeometry args={[1.86, 0.14]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          {/* Screen UI Blocks */}
          <mesh position={[-0.45, 0.72, 0.035]}>
            <planeGeometry args={[0.92, 0.56]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
          </mesh>
          <mesh position={[0.48, 0.85, 0.035]}>
            <planeGeometry args={[0.78, 0.28]} />
            <meshBasicMaterial color="#ff2020" transparent opacity={0.45} />
          </mesh>
          <mesh position={[0.48, 0.48, 0.035]}>
            <planeGeometry args={[0.78, 0.24]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
          </mesh>
        </group>

        {/* Floating Digital Screens & Tech Polyhedra */}
        <Float speed={2.2} floatIntensity={0.45}>
          <group position={[-1.65, 1.35, 0.5]} rotation={[0, 0.4, 0]}>
            <mesh>
              <planeGeometry args={[0.78, 0.52]} />
              <meshBasicMaterial color="#0b0b0e" transparent opacity={0.92} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0.14, 0.01]}>
              <planeGeometry args={[0.58, 0.06]} />
              <meshBasicMaterial color="#ff2020" />
            </mesh>
            <mesh position={[0, -0.02, 0.01]}>
              <planeGeometry args={[0.58, 0.03]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        </Float>

        <Float speed={1.9} floatIntensity={0.5}>
          <group position={[1.7, 1.25, 0.35]} rotation={[0, -0.45, 0]}>
            <mesh>
              <octahedronGeometry args={[0.24, 0]} />
              <meshBasicMaterial color="#ff2020" wireframe />
            </mesh>
          </group>
        </Float>
      </group>
    </>
  );
}

const ABOUT_CARDS = [
  {
    title: "INNOVATION",
    description: "Forward-thinking digital architectures built around emerging web and software capabilities.",
    icon: Lightbulb,
  },
  {
    title: "CREATIVITY",
    description: "Distinctive design languages and compelling brand visuals engineered to stand apart.",
    icon: Sparkles,
  },
  {
    title: "TECHNOLOGY",
    description: "Modern full-stack engineering delivering resilient websites, mobile apps, and custom tools.",
    icon: Cpu,
  },
  {
    title: "DIGITAL GROWTH",
    description: "Focused marketing and search visibility frameworks structured for sustainable expansion.",
    icon: TrendingUp,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Text + Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <p className="font-display text-xs uppercase tracking-[0.28em] text-[#FF2020]">
              ABOUT WORLD BUILDING
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold uppercase leading-tight tracking-wide text-white sm:text-4xl lg:text-5xl">
              WE BUILD MORE THAN DIGITAL SOLUTIONS.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/80">
              <p>
                WORLD BUILDING is a digital marketing and technology company focused on helping
                businesses grow through innovative digital strategies, search engine optimization,
                website development, application development and custom software solutions.
              </p>
              <p>
                Our mission is to help businesses establish a powerful digital presence and achieve
                sustainable growth through technology.
              </p>
            </div>

            {/* 4 Feature Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {ABOUT_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-panel group relative overflow-hidden rounded-sm p-5 transition duration-300 hover:border-[#FF2020]/70 hover:shadow-[0_0_24px_rgba(255,32,32,0.18)]"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#FF2020]/50 bg-[#FF2020]/10 text-[#FF2020]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-[10px] tracking-[0.2em] text-white/35">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold tracking-[0.14em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/70">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right 3D Laptop & Floating Tech Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="neon-red-border relative overflow-hidden rounded-sm bg-black p-2">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,32,32,0.14),transparent_70%)]" />
              <LazyCanvas
                camera={{ position: [0, 1.35, 5.1], fov: 42 }}
                minHeight="420px"
                fallbackLabel="3D TECHNOLOGY CORE"
              >
                <AboutLaptopScene />
              </LazyCanvas>
              <div className="border-t border-white/10 px-4 py-3 text-center">
                <span className="font-display text-[10px] tracking-[0.24em] text-white/70">
                  INTERACTIVE 3D STUDIO ARCHITECTURE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
