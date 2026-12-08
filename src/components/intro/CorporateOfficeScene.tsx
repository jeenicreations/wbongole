"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, useTexture } from "@react-three/drei";

export type OfficeCameraPreset =
  | "intro"
  | "exterior"
  | "lobby"
  | "workstations"
  | "meeting";

interface CorporateOfficeSceneProps {
  progressRef?: React.MutableRefObject<number>;
  active?: boolean;
  isMobile?: boolean;
  mode?: "intro" | "showcase";
  preset?: OfficeCameraPreset;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Stylized articulated fictional employee figure (no real identities).
 */
function StylizedEmployee({
  position,
  rotationY = 0,
  seated = true,
  accentSuit = "#161618",
  shirtColor = "#dcdce0",
  phase = 0,
  animating = true,
}: {
  position: [number, number, number];
  rotationY?: number;
  seated?: boolean;
  accentSuit?: string;
  shirtColor?: string;
  phase?: number;
  animating?: boolean;
}) {
  const headRef = useRef<THREE.Group>(null);
  const armsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!animating) return;
    const t = clock.getElapsedTime() + phase;
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.7) * 0.14;
      headRef.current.rotation.x = seated ? 0.12 + Math.sin(t * 1.1) * 0.04 : Math.sin(t * 0.8) * 0.05;
    }
    if (armsRef.current && seated) {
      armsRef.current.position.y = Math.sin(t * 6.5) * 0.012;
    }
  });

  const hipY = seated ? 0.58 : 0.92;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Chair when seated */}
      {seated && (
        <group position={[0, 0, -0.05]}>
          <mesh position={[0, 0.44, 0]}>
            <boxGeometry args={[0.44, 0.06, 0.44]} />
            <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.78, -0.2]}>
            <boxGeometry args={[0.42, 0.62, 0.06]} />
            <meshStandardMaterial color="#151515" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.42, 8]} />
            <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      )}

      {/* Lower body / legs */}
      {seated ? (
        <group position={[0, 0.48, 0.12]}>
          <mesh position={[-0.1, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.065, 0.26, 6, 10]} />
            <meshStandardMaterial color="#101012" roughness={0.7} />
          </mesh>
          <mesh position={[0.1, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.065, 0.26, 6, 10]} />
            <meshStandardMaterial color="#101012" roughness={0.7} />
          </mesh>
          <mesh position={[-0.1, -0.24, 0.22]}>
            <capsuleGeometry args={[0.055, 0.34, 6, 10]} />
            <meshStandardMaterial color="#101012" roughness={0.7} />
          </mesh>
          <mesh position={[0.1, -0.24, 0.22]}>
            <capsuleGeometry args={[0.055, 0.34, 6, 10]} />
            <meshStandardMaterial color="#101012" roughness={0.7} />
          </mesh>
        </group>
      ) : (
        <group position={[0, 0.45, 0]}>
          <mesh position={[-0.1, 0, 0]}>
            <capsuleGeometry args={[0.068, 0.66, 6, 10]} />
            <meshStandardMaterial color="#101012" roughness={0.7} />
          </mesh>
          <mesh position={[0.1, 0, 0]}>
            <capsuleGeometry args={[0.068, 0.66, 6, 10]} />
            <meshStandardMaterial color="#101012" roughness={0.7} />
          </mesh>
        </group>
      )}

      {/* Torso */}
      <mesh position={[0, hipY + 0.26, 0]}>
        <capsuleGeometry args={[0.17, 0.34, 8, 12]} />
        <meshStandardMaterial color={accentSuit} roughness={0.55} metalness={0.15} />
      </mesh>
      {/* Inner collar / shirt accent */}
      <mesh position={[0, hipY + 0.41, 0.09]}>
        <boxGeometry args={[0.14, 0.14, 0.12]} />
        <meshStandardMaterial color={shirtColor} roughness={0.5} />
      </mesh>

      {/* Arms */}
      <group ref={armsRef} position={[0, hipY + 0.36, 0]}>
        <mesh
          position={[-0.22, -0.1, seated ? 0.14 : 0.02]}
          rotation={[seated ? -0.9 : -0.2, 0, 0.12]}
        >
          <capsuleGeometry args={[0.048, 0.32, 6, 8]} />
          <meshStandardMaterial color={accentSuit} roughness={0.55} />
        </mesh>
        <mesh
          position={[0.22, -0.1, seated ? 0.14 : 0.02]}
          rotation={[seated ? -0.9 : -0.2, 0, -0.12]}
        >
          <capsuleGeometry args={[0.048, 0.32, 6, 8]} />
          <meshStandardMaterial color={accentSuit} roughness={0.55} />
        </mesh>
      </group>

      {/* Head */}
      <group ref={headRef} position={[0, hipY + 0.62, 0.02]}>
        <mesh>
          <sphereGeometry args={[0.125, 16, 16]} />
          <meshStandardMaterial color="#c9a892" roughness={0.55} />
        </mesh>
        {/* Hair cap */}
        <mesh position={[0, 0.045, -0.015]}>
          <sphereGeometry args={[0.128, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
          <meshStandardMaterial color="#121214" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Modern glowing workstation desk with dual monitors + chair + seated employee
 */
function WorkstationUnit({
  position,
  rotationY = 0,
  phase = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
  phase?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Desk top */}
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[1.65, 0.05, 0.78]} />
        <meshStandardMaterial color="#121215" roughness={0.25} metalness={0.6} />
      </mesh>
      {/* Red edge strip under desk */}
      <mesh position={[0, 0.72, 0.395]}>
        <boxGeometry args={[1.64, 0.016, 0.01]} />
        <meshBasicMaterial color="#ff2020" />
      </mesh>
      {/* Desk legs */}
      <mesh position={[-0.76, 0.37, 0]}>
        <boxGeometry args={[0.05, 0.74, 0.7]} />
        <meshStandardMaterial color="#1a1a1d" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0.76, 0.37, 0]}>
        <boxGeometry args={[0.05, 0.74, 0.7]} />
        <meshStandardMaterial color="#1a1a1d" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Dual glowing monitors */}
      {[-0.32, 0.32].map((mx, idx) => (
        <group
          key={idx}
          position={[mx, 1.04, -0.18]}
          rotation={[0, idx === 0 ? 0.14 : -0.14, 0]}
        >
          <mesh>
            <boxGeometry args={[0.56, 0.34, 0.025]} />
            <meshStandardMaterial color="#0b0b0d" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.52, 0.3]} />
            <meshBasicMaterial color="#111114" />
          </mesh>
          {/* Futuristic screen UI bars */}
          <mesh position={[-0.08, 0.05, 0.017]}>
            <planeGeometry args={[0.28, 0.04]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          <mesh position={[0.02, -0.04, 0.017]}>
            <planeGeometry args={[0.42, 0.02]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-0.04, -0.09, 0.017]}>
            <planeGeometry args={[0.3, 0.015]} />
            <meshBasicMaterial color="#aaaaaa" />
          </mesh>
          {/* Monitor stand */}
          <mesh position={[0, -0.22, -0.02]}>
            <boxGeometry args={[0.05, 0.16, 0.04]} />
            <meshStandardMaterial color="#202024" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Seated fictional employee */}
      <StylizedEmployee
        position={[0, 0, 0.42]}
        rotationY={Math.PI}
        seated
        phase={phase}
        accentSuit={phase % 2 === 0 ? "#18181b" : "#222226"}
      />
    </group>
  );
}

const PRESET_VIEWS: Record<
  Exclude<OfficeCameraPreset, "intro">,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  exterior: { pos: [8.5, 4.2, 16.5], look: [0, 3.2, 0] },
  lobby: { pos: [0, 2.0, 5.2], look: [0, 2.2, -5.2] },
  workstations: { pos: [-1.2, 2.4, 1.8], look: [-4.6, 1.3, -1.6] },
  meeting: { pos: [1.6, 2.4, 2.2], look: [4.8, 1.5, -2.2] },
};

export function CorporateOfficeScene({
  progressRef,
  active = true,
  isMobile = false,
  mode = "intro",
  preset = "exterior",
}: CorporateOfficeSceneProps) {
  const logoTexture = useTexture("/images/worldbuilding-logo.png");

  const leftDoorRef = useRef<THREE.Mesh>(null);
  const rightDoorRef = useRef<THREE.Mesh>(null);
  const camTarget = useRef(new THREE.Vector3(0, 2.2, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 4, 16));
  const desiredLook = useRef(new THREE.Vector3(0, 2.2, 0));

  useFrame(({ camera, clock }) => {
    if (!active) return;

    if (mode === "intro" && progressRef) {
      const p = progressRef.current;
      // Map global progress 0.68 -> 1.00 into office local t 0 -> 1
      const localT = Math.max(0, Math.min(1, (p - 0.68) / 0.32));

      // Part entrance doors smoothly between localT 0.44 and 0.64
      const doorOpen = easeInOutCubic(Math.max(0, Math.min(1, (localT - 0.42) / 0.22)));
      if (leftDoorRef.current) leftDoorRef.current.position.x = -1.1 - doorOpen * 1.35;
      if (rightDoorRef.current) rightDoorRef.current.position.x = 1.1 + doorOpen * 1.35;

      // Continuous camera flight:
      // 0.00 -> 0.45 (Scene 5: Aerial campus approach toward glowing entrance)
      // 0.45 -> 0.78 (Scene 6: Enter lobby, sweeping view of reception, staff, workstations, meeting room)
      // 0.78 -> 1.00 (Scene 7: Push in toward illuminated WORLD BUILDING logo feature wall)
      if (localT <= 0.45) {
        const s = easeInOutCubic(localT / 0.45);
        desiredPos.current.set(
          THREE.MathUtils.lerp(7.5, 0.0, s),
          THREE.MathUtils.lerp(10.5, 2.1, s),
          THREE.MathUtils.lerp(24.0, 8.6, s)
        );
        desiredLook.current.set(
          0,
          THREE.MathUtils.lerp(4.2, 2.2, s),
          THREE.MathUtils.lerp(-1.0, -3.5, s)
        );
      } else if (localT <= 0.78) {
        const s = easeInOutCubic((localT - 0.45) / 0.33);
        desiredPos.current.set(
          Math.sin(s * Math.PI) * 1.1,
          THREE.MathUtils.lerp(2.1, 2.0, s),
          THREE.MathUtils.lerp(8.6, 1.2, s)
        );
        desiredLook.current.set(
          Math.sin(s * Math.PI * 1.2) * 0.8,
          2.15,
          THREE.MathUtils.lerp(-3.5, -5.6, s)
        );
      } else {
        const s = easeInOutCubic((localT - 0.78) / 0.22);
        desiredPos.current.set(
          0,
          THREE.MathUtils.lerp(2.0, 2.55, s),
          THREE.MathUtils.lerp(1.2, -1.5, s)
        );
        desiredLook.current.set(0, 2.65, -5.9);
      }

      camera.position.copy(desiredPos.current);
      camera.lookAt(desiredLook.current);
    } else if (mode === "showcase" && preset !== "intro") {
      // Smoothly ease between interactive office presets
      const cfg = PRESET_VIEWS[preset];
      const elapsed = clock.getElapsedTime();
      const swayX = Math.sin(elapsed * 0.35) * 0.28;
      const swayY = Math.cos(elapsed * 0.28) * 0.1;

      desiredPos.current.set(cfg.pos[0] + swayX, cfg.pos[1] + swayY, cfg.pos[2]);
      desiredLook.current.set(cfg.look[0], cfg.look[1], cfg.look[2]);

      camera.position.lerp(desiredPos.current, 0.06);
      camTarget.current.lerp(desiredLook.current, 0.06);
      camera.lookAt(camTarget.current);

      // Keep doors open for lobby clarity
      if (leftDoorRef.current) leftDoorRef.current.position.x = -2.35;
      if (rightDoorRef.current) rightDoorRef.current.position.x = 2.35;
    }
  });

  const floorHeight = 3.8;

  return (
    <group visible={active}>
      {/* Evening Architectural Atmosphere */}
      <color attach="background" args={["#030305"]} />
      <fog attach="fog" args={["#030305", 22, 62]} />

      <ambientLight intensity={0.38} color="#ffffff" />
      <directionalLight position={[14, 22, 16]} intensity={1.3} color="#ffffff" />
      <pointLight position={[0, 5.4, 7.5]} intensity={18} distance={20} color="#ff2020" />
      <pointLight position={[0, 3.2, -3.5]} intensity={24} distance={18} color="#ffffff" />
      <pointLight position={[-4.5, 2.8, -1.5]} intensity={14} distance={12} color="#ffffff" />
      <pointLight position={[4.5, 2.8, -1.5]} intensity={14} distance={12} color="#ff3030" />

      {/* Ground Plaza with Reflective Flooring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        {isMobile ? (
          <meshStandardMaterial color="#060608" metalness={0.85} roughness={0.18} />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={32}
            roughness={0.28}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#070709"
            metalness={0.75}
            mirror={0.6}
          />
        )}
      </mesh>

      {/* Plaza Illuminated Walkway Strips */}
      {[-2.4, 2.4].map((x, idx) => (
        <mesh key={idx} position={[x, 0.015, 11]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.08, 13]} />
          <meshBasicMaterial color="#ff2020" />
        </mesh>
      ))}

      {/* Landscaped Architectural Planters Flanking Entrance */}
      {[-5.2, 5.2].map((x, idx) => (
        <group key={idx} position={[x, 0, 7.4]}>
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[3.2, 0.5, 1.5]} />
            <meshStandardMaterial color="#101012" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.51, 0]}>
            <boxGeometry args={[3.22, 0.03, 1.52]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          {/* Minimalist stylized architectural shrubs */}
          {[-0.9, 0, 0.9].map((ox, j) => (
            <mesh key={j} position={[ox, 0.78, 0]}>
              <icosahedronGeometry args={[0.36, 1]} />
              <meshStandardMaterial color="#181b18" roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}

      {/* ===================== CORPORATE BUILDING STRUCTURE ===================== */}
      <group position={[0, 0, 0]}>
        {/* Main Black Architectural Tower Shell (Side & Back Wings) */}
        <mesh position={[-7.2, 7.2, -1.8]}>
          <boxGeometry args={[2.8, 14.4, 10.6]} />
          <meshStandardMaterial color="#09090b" metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[7.2, 7.2, -1.8]}>
          <boxGeometry args={[2.8, 14.4, 10.6]} />
          <meshStandardMaterial color="#09090b" metalness={0.75} roughness={0.25} />
        </mesh>

        {/* Back Lobby Feature Wall */}
        <mesh position={[0, 7.2, -6.2]}>
          <boxGeometry args={[14.4, 14.4, 0.5]} />
          <meshStandardMaterial color="#08080a" metalness={0.5} roughness={0.35} />
        </mesh>

        {/* Roof Crown & Floor Slabs (4 Stories) */}
        {[1, 2, 3, 4].map((level) => (
          <group key={level} position={[0, level * floorHeight, -1.4]}>
            <mesh>
              <boxGeometry args={[13.6, 0.24, 9.6]} />
              <meshStandardMaterial color="#0c0c0f" metalness={0.8} roughness={0.25} />
            </mesh>
            {/* Glowing Red Neon Horizontal Facade Beam */}
            <mesh position={[0, 0, 4.82]}>
              <boxGeometry args={[13.65, 0.06, 0.06]} />
              <meshBasicMaterial color="#ff2020" />
            </mesh>
          </group>
        ))}

        {/* Vertical Neon Red Architectural Pillars */}
        {[-5.85, 5.85].map((px, idx) => (
          <mesh key={idx} position={[px, 7.6, 3.45]}>
            <boxGeometry args={[0.08, 15.2, 0.08]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
        ))}

        {/* Upper Floor Glass Curtain Wall (Floors 2–4) with glowing interior frames */}
        {[1, 2, 3].map((f) => {
          const yBase = f * floorHeight;
          return (
            <group key={f} position={[0, yBase + floorHeight * 0.5, 3.35]}>
              {/* Semi-transparent dark tinted architectural glass */}
              <mesh>
                <planeGeometry args={[11.6, floorHeight - 0.3]} />
                <meshPhysicalMaterial
                  color="#10141c"
                  transparent
                  opacity={0.42}
                  roughness={0.08}
                  metalness={0.2}
                />
              </mesh>
              {/* Visible interior warm/white lighting & stylized employees on upper floors */}
              <pointLight
                position={[0, 0.4, -2.0]}
                intensity={7}
                distance={9}
                color="#ffffff"
              />
              <WorkstationUnit position={[-3.2, -floorHeight * 0.46, -2.2]} phase={f * 1.4} />
              <WorkstationUnit position={[3.2, -floorHeight * 0.46, -2.2]} phase={f * 2.1} />
            </group>
          );
        })}

        {/* Modern Entrance Canopy & Exterior Illuminated WORLD BUILDING Signage */}
        <group position={[0, 3.85, 4.4]}>
          <mesh>
            <boxGeometry args={[6.8, 0.22, 2.2]} />
            <meshStandardMaterial color="#0b0b0e" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.1, 1.11]}>
            <boxGeometry args={[6.82, 0.04, 0.04]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          {/* Exterior Fascia Signboard */}
          <mesh position={[0, 0.65, -0.82]}>
            <boxGeometry args={[5.8, 0.92, 0.16]} />
            <meshStandardMaterial color="#060608" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.65, -0.73]}>
            <planeGeometry args={[5.1, 0.52]} />
            <meshBasicMaterial map={logoTexture} transparent />
          </mesh>
          {/* Red accent underline below facade logo */}
          <mesh position={[0, 0.24, -0.73]}>
            <boxGeometry args={[4.4, 0.025, 0.02]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
        </group>

        {/* Ground Floor Glass Curtain Wall + Parting Glass Entrance Doors */}
        <mesh position={[-4.2, 1.9, 3.35]}>
          <planeGeometry args={[3.5, 3.6]} />
          <meshPhysicalMaterial color="#11151d" transparent opacity={0.32} roughness={0.05} />
        </mesh>
        <mesh position={[4.2, 1.9, 3.35]}>
          <planeGeometry args={[3.5, 3.6]} />
          <meshPhysicalMaterial color="#11151d" transparent opacity={0.32} roughness={0.05} />
        </mesh>
        {/* Sliding Entrance Doors */}
        <mesh ref={leftDoorRef} position={[-1.1, 1.8, 3.38]}>
          <boxGeometry args={[2.15, 3.55, 0.05]} />
          <meshPhysicalMaterial color="#181c24" transparent opacity={0.45} roughness={0.06} />
        </mesh>
        <mesh ref={rightDoorRef} position={[1.1, 1.8, 3.38]}>
          <boxGeometry args={[2.15, 3.55, 0.05]} />
          <meshPhysicalMaterial color="#181c24" transparent opacity={0.45} roughness={0.06} />
        </mesh>

        {/* ===================== GROUND FLOOR INTERIOR LOBBY ===================== */}
        {/* Lobby Feature Wall Illuminated Logo (Scene 7 Target) */}
        <group position={[0, 2.65, -5.88]}>
          {/* Dark architectural backing slab with neon red halo border */}
          <mesh position={[0, 0, -0.04]}>
            <boxGeometry args={[6.4, 1.85, 0.08]} />
            <meshStandardMaterial color="#050507" roughness={0.3} metalness={0.6} />
          </mesh>
          {/* Red neon frame around feature wall */}
          <mesh position={[0, 0.94, 0]}>
            <boxGeometry args={[6.42, 0.03, 0.03]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          <mesh position={[0, -0.94, 0]}>
            <boxGeometry args={[6.42, 0.03, 0.03]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          {/* Real WORLDBUILDING Logo */}
          <mesh position={[0, 0.06, 0.02]}>
            <planeGeometry args={[5.4, 0.56]} />
            <meshBasicMaterial map={logoTexture} transparent />
          </mesh>
        </group>

        {/* Sleek Reception Desk + Reception Staff */}
        <group position={[0, 0, -2.5]}>
          <mesh position={[0, 0.55, 0]}>
            <boxGeometry args={[3.4, 1.1, 0.95]} />
            <meshStandardMaterial color="#0d0d10" metalness={0.65} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.56, 0.49]}>
            <boxGeometry args={[3.1, 0.04, 0.02]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          <mesh position={[0, 1.11, 0]}>
            <boxGeometry args={[3.46, 0.04, 1.0]} />
            <meshStandardMaterial color="#1c1c20" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Reception monitor */}
          <mesh position={[0.4, 1.32, 0.08]}>
            <boxGeometry args={[0.52, 0.3, 0.03]} />
            <meshBasicMaterial color="#1a1a1f" />
          </mesh>
          {/* Receptionist (illustrative fictional figure) */}
          <StylizedEmployee
            position={[0, 0, -0.78]}
            rotationY={0}
            seated={false}
            accentSuit="#18181b"
            shirtColor="#ffffff"
            phase={0.5}
          />
        </group>

        {/* Left Wing: Modern Workstations with Fictional Employees */}
        <WorkstationUnit position={[-4.2, 0, -0.6]} rotationY={Math.PI * 0.48} phase={1.2} />
        <WorkstationUnit position={[-4.2, 0, -3.2]} rotationY={Math.PI * 0.48} phase={2.7} />

        {/* Right Wing: Glass-Walled Meeting Room & Digital Presentation Screen */}
        <group position={[4.3, 0, -1.8]}>
          {/* Glass Partition */}
          <mesh position={[-1.7, 1.85, 0]}>
            <boxGeometry args={[0.04, 3.7, 4.8]} />
            <meshPhysicalMaterial color="#181c24" transparent opacity={0.28} roughness={0.05} />
          </mesh>
          {/* Red neon glass divider strip */}
          <mesh position={[-1.68, 1.4, 0]}>
            <boxGeometry args={[0.02, 0.02, 4.75]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          {/* Conference Table */}
          <mesh position={[0.1, 0.74, 0]}>
            <boxGeometry args={[1.4, 0.06, 2.8]} />
            <meshStandardMaterial color="#141418" metalness={0.7} roughness={0.25} />
          </mesh>
          {/* Digital Wall Display */}
          <mesh position={[1.45, 1.9, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <boxGeometry args={[2.4, 1.3, 0.06]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
          <mesh position={[1.41, 1.9, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.22, 1.14]} />
            <meshBasicMaterial color="#121216" />
          </mesh>
          <mesh position={[1.4, 2.1, -0.25]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[1.2, 0.16]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          <mesh position={[1.4, 1.82, 0.1]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[1.6, 0.06]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          {/* Fictional Team Members in Meeting */}
          <StylizedEmployee
            position={[-0.78, 0, -0.65]}
            rotationY={Math.PI / 2}
            seated
            phase={0.8}
          />
          <StylizedEmployee
            position={[-0.78, 0, 0.65]}
            rotationY={Math.PI / 2}
            seated
            phase={3.1}
          />
          <StylizedEmployee
            position={[0.8, 0, 0.95]}
            rotationY={-Math.PI / 2.3}
            seated={false}
            phase={1.9}
          />
        </group>

        {/* Lobby Digital Info Screens */}
        <group position={[-2.6, 1.85, -5.85]}>
          <mesh>
            <boxGeometry args={[1.5, 2.1, 0.06]} />
            <meshStandardMaterial color="#0a0a0d" />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[1.36, 1.94]} />
            <meshBasicMaterial color="#111114" />
          </mesh>
          <mesh position={[0, 0.52, 0.04]}>
            <planeGeometry args={[0.96, 0.12]} />
            <meshBasicMaterial color="#ff2020" />
          </mesh>
          <mesh position={[0, 0.18, 0.04]}>
            <planeGeometry args={[1.05, 0.06]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, -0.1, 0.04]}>
            <planeGeometry args={[0.85, 0.05]} />
            <meshBasicMaterial color="#888888" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
