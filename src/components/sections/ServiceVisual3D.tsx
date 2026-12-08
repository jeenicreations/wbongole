"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { ServiceId } from "@/lib/constants";

function DigitalMarketing3D() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.45) * 0.28 - 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Analytics Dashboard */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[3.1, 1.85, 0.08]} />
        <meshStandardMaterial color="#0b0b0e" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.1, 0.048]}>
        <planeGeometry args={[2.9, 1.65]} />
        <meshBasicMaterial color="#060608" />
      </mesh>
      {/* Red Header Strip */}
      <mesh position={[0, 0.78, 0.055]}>
        <planeGeometry args={[2.7, 0.16]} />
        <meshBasicMaterial color="#ff2020" />
      </mesh>
      {/* Rising 3D Bar Chart */}
      {[-0.95, -0.55, -0.15, 0.25, 0.65, 1.05].map((x, idx) => {
        const h = 0.28 + idx * 0.14;
        return (
          <mesh key={idx} position={[x, -0.45 + h / 2, 0.15]}>
            <boxGeometry args={[0.2, h, 0.14]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#ff2020" : "#ffffff"}
              emissive={idx % 2 === 0 ? "#ff2020" : "#222222"}
              emissiveIntensity={0.6}
            />
          </mesh>
        );
      })}
      {/* Floating Social & Ad Panels */}
      <Float speed={2} floatIntensity={0.4}>
        <group position={[-1.75, 0.85, 0.55]} rotation={[0, 0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.72, 0.72, 0.06]} />
            <meshStandardMaterial color="#121216" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.036]}>
            <ringGeometry args={[0.14, 0.21, 24]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
        </group>
      </Float>
      <Float speed={1.7} floatIntensity={0.45}>
        <group position={[1.75, 0.7, 0.5]} rotation={[0, -0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.88, 0.54, 0.06]} />
            <meshStandardMaterial color="#121216" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.08, 0.036]}>
            <planeGeometry args={[0.64, 0.08]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, -0.08, 0.036]}>
            <planeGeometry args={[0.45, 0.06]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function Seo3D() {
  const groupRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    if (lensRef.current) {
      lensRef.current.position.x = Math.sin(t * 1.1) * 0.5;
      lensRef.current.position.y = Math.cos(t * 0.9) * 0.25 + 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Search Interface Frame */}
      <mesh position={[0, 0, -0.15]}>
        <boxGeometry args={[3.0, 2.0, 0.08]} />
        <meshStandardMaterial color="#0b0b0e" metalness={0.8} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[2.8, 1.8]} />
        <meshBasicMaterial color="#070709" />
      </mesh>
      {/* Search Bar */}
      <mesh position={[0, 0.58, -0.04]}>
        <boxGeometry args={[2.3, 0.24, 0.05]} />
        <meshStandardMaterial color="#16161a" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.92, 0.58, -0.01]}>
        <boxGeometry args={[0.35, 0.16, 0.02]} />
        <meshBasicMaterial color="#ff2020" />
      </mesh>
      {/* Ranked Result Rows */}
      {[0.14, -0.22, -0.58].map((y, idx) => (
        <group key={idx} position={[0, y, -0.04]}>
          <mesh>
            <boxGeometry args={[2.3, 0.22, 0.04]} />
            <meshStandardMaterial color="#121216" />
          </mesh>
          <mesh position={[-0.95, 0, 0.025]}>
            <planeGeometry args={[0.16, 0.14]} />
            <meshBasicMaterial color={idx === 0 ? "#ff2020" : "#ffffff"} />
          </mesh>
          <mesh position={[0.1, 0, 0.025]}>
            <planeGeometry args={[1.6, 0.04]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.7 - idx * 0.18} />
          </mesh>
        </group>
      ))}
      {/* Orbiting Search Magnifier / Index Ring */}
      <group ref={lensRef} position={[0, 0.15, 0.45]}>
        <mesh>
          <torusGeometry args={[0.52, 0.045, 16, 48]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>
        <mesh position={[0.45, -0.45, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.08, 0.46, 0.06]} />
          <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function WebsiteDevelopment3D() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.45) * 0.28 - 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Laptop Base */}
      <mesh position={[0, 0, 0.35]}>
        <boxGeometry args={[2.4, 0.07, 1.55]} />
        <meshStandardMaterial color="#111115" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Laptop Screen */}
      <group position={[0, 0.04, -0.4]} rotation={[-0.2, 0, 0]}>
        <mesh position={[0, 0.78, 0]}>
          <boxGeometry args={[2.4, 1.52, 0.05]} />
          <meshStandardMaterial color="#0c0c10" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.78, 0.03]}>
          <planeGeometry args={[2.22, 1.36]} />
          <meshBasicMaterial color="#070709" />
        </mesh>
        {/* Website Hero Wireframe */}
        <mesh position={[0, 1.24, 0.036]}>
          <planeGeometry args={[2.0, 0.12]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>
        <mesh position={[-0.48, 0.78, 0.036]}>
          <planeGeometry args={[0.96, 0.56]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
        </mesh>
        <mesh position={[0.52, 0.78, 0.036]}>
          <planeGeometry args={[0.84, 0.56]} />
          <meshBasicMaterial color="#ff2020" transparent opacity={0.35} />
        </mesh>
      </group>
      {/* Floating Responsive Mobile Preview */}
      <Float speed={2.1} floatIntensity={0.35}>
        <group position={[1.6, 0.72, 0.45]} rotation={[0, -0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.58, 1.08, 0.05]} />
            <meshStandardMaterial color="#16161a" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.5, 0.96]} />
            <meshBasicMaterial color="#0b0b0e" />
          </mesh>
          <mesh position={[0, 0.3, 0.034]}>
            <planeGeometry args={[0.42, 0.18]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function AppDevelopment3D() {
  const phoneRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (phoneRef.current) {
      phoneRef.current.rotation.y = Math.sin(t * 0.5) * 0.35 - 0.15;
      phoneRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
  });

  return (
    <group ref={phoneRef}>
      {/* Sleek Smartphone Chassis */}
      <mesh>
        <boxGeometry args={[1.18, 2.34, 0.12]} />
        <meshStandardMaterial color="#121216" metalness={0.88} roughness={0.18} />
      </mesh>
      {/* Neon Red Perimeter Accent */}
      <mesh position={[0, 0, 0.062]}>
        <boxGeometry args={[1.12, 2.26, 0.01]} />
        <meshBasicMaterial color="#ff2020" wireframe />
      </mesh>
      {/* Display */}
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[1.04, 2.16]} />
        <meshBasicMaterial color="#070709" />
      </mesh>
      {/* Floating UI Layers popping forward in Z */}
      <Float speed={2.2} floatIntensity={0.25}>
        <mesh position={[0, 0.62, 0.22]}>
          <boxGeometry args={[0.88, 0.44, 0.03]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>
      </Float>
      <Float speed={1.9} floatIntensity={0.2}>
        <mesh position={[-0.18, 0.05, 0.18]}>
          <boxGeometry args={[0.44, 0.44, 0.03]} />
          <meshStandardMaterial color="#1b1b20" />
        </mesh>
      </Float>
      <Float speed={2.4} floatIntensity={0.22}>
        <mesh position={[0.26, 0.05, 0.26]}>
          <boxGeometry args={[0.42, 0.44, 0.03]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </Float>
      <mesh position={[0, -0.6, 0.14]}>
        <boxGeometry args={[0.84, 0.38, 0.03]} />
        <meshStandardMaterial color="#17171c" />
      </mesh>
    </group>
  );
}

function SoftwareDevelopment3D() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.5;
      coreRef.current.rotation.y = t * 0.7;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dual Curved Workstation Screens */}
      <group position={[-0.88, 0.15, -0.1]} rotation={[0, 0.28, 0]}>
        <mesh>
          <boxGeometry args={[1.65, 1.25, 0.06]} />
          <meshStandardMaterial color="#101014" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[1.52, 1.12]} />
          <meshBasicMaterial color="#070709" />
        </mesh>
        {/* Code-inspired horizontal lines */}
        {[-0.36, -0.18, 0, 0.18, 0.36].map((y, idx) => (
          <mesh key={idx} position={[-0.2 + (idx % 2) * 0.15, y, 0.042]}>
            <planeGeometry args={[0.85 - (idx % 3) * 0.18, 0.05]} />
            <meshBasicMaterial color={idx === 2 ? "#ff2020" : "#ffffff"} />
          </mesh>
        ))}
      </group>

      <group position={[0.92, 0.15, -0.1]} rotation={[0, -0.28, 0]}>
        <mesh>
          <boxGeometry args={[1.65, 1.25, 0.06]} />
          <meshStandardMaterial color="#101014" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[1.52, 1.12]} />
          <meshBasicMaterial color="#070709" />
        </mesh>
        {/* CRM / Dashboard Modules */}
        <mesh position={[0, 0.32, 0.042]}>
          <planeGeometry args={[1.32, 0.24]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>
        <mesh position={[-0.35, -0.18, 0.042]}>
          <planeGeometry args={[0.58, 0.52]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
        </mesh>
        <mesh position={[0.35, -0.18, 0.042]}>
          <planeGeometry args={[0.58, 0.52]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.32} />
        </mesh>
      </group>

      {/* Central Spinning Software Architecture Cube */}
      <mesh ref={coreRef} position={[0, 0.15, 0.8]}>
        <boxGeometry args={[0.56, 0.56, 0.56]} />
        <meshBasicMaterial color="#ff2020" wireframe />
      </mesh>
    </group>
  );
}

export function ServiceVisual3D({ serviceId }: { serviceId: ServiceId }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 8, 6]} intensity={1.4} color="#ffffff" />
      <pointLight position={[0, 2, 4]} intensity={12} distance={14} color="#ff2020" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      {serviceId === "digital-marketing" && <DigitalMarketing3D />}
      {serviceId === "seo" && <Seo3D />}
      {serviceId === "website-development" && <WebsiteDevelopment3D />}
      {serviceId === "app-development" && <AppDevelopment3D />}
      {serviceId === "software-development" && <SoftwareDevelopment3D />}
    </>
  );
}
