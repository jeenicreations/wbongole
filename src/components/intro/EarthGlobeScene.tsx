"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Stars, Html, useTexture } from "@react-three/drei";
import { BRAND } from "@/lib/constants";
import { latLonToVector3 } from "@/lib/geo";
import indiaGeometry from "@/data/india-border.json";

const EARTH_RADIUS = 2.6;

interface EarthGlobeSceneProps {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  active: boolean;
}

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  uniform float uIntensity;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float rim = pow(max(0.0, 0.72 - dot(vNormal, viewDir)), 3.2);
    vec3 blueGlow = vec3(0.18, 0.56, 1.0);
    gl_FragColor = vec4(blueGlow, rim * 0.95 * uIntensity);
  }
`;

function extractBorderLines(geom: typeof indiaGeometry, radius: number): THREE.Vector3[][] {
  const lines: THREE.Vector3[][] = [];
  const pushRing = (ring: number[][]) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < ring.length; i++) {
      const [lon, lat] = ring[i];
      pts.push(latLonToVector3(lat, lon, radius));
    }
    if (pts.length > 2) lines.push(pts);
  };

  if (geom.type === "Polygon") {
    for (const ring of geom.coordinates as unknown as number[][][]) {
      pushRing(ring);
    }
  } else if (geom.type === "MultiPolygon") {
    for (const poly of geom.coordinates as unknown as number[][][][]) {
      for (const ring of poly) {
        pushRing(ring);
      }
    }
  }
  return lines;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function EarthGlobeScene({ progressRef, isMobile, active }: EarthGlobeSceneProps) {
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const pulseApRef = useRef<THREE.Mesh>(null);
  const pulseOngoleRef = useRef<THREE.Mesh>(null);
  const indiaLabelRef = useRef<HTMLDivElement>(null);
  const apLabelRef = useRef<HTMLDivElement>(null);
  const ongoleLabelRef = useRef<HTMLDivElement>(null);
  const atmosphereMatRef = useRef<THREE.ShaderMaterial>(null);
  const indiaGroupRef = useRef<THREE.Group>(null);

  const [dayMap, specMap, bumpMap, cloudMap] = useTexture([
    "/textures/earth-day.png",
    "/textures/earth-specular.png",
    "/textures/earth-bump.png",
    "/textures/earth-clouds.png",
  ]);

  const atmosphereUniforms = useMemo(
    () => ({
      uIntensity: { value: 1.0 },
    }),
    []
  );

  const indiaLineObjects = useMemo(() => {
    const rings = extractBorderLines(indiaGeometry, EARTH_RADIUS + 0.008);
    const lines = rings.map((pts) => {
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: "#ff2020",
        transparent: true,
        opacity: 0.75,
      });
      return new THREE.Line(geo, mat);
    });
    return lines;
  }, []);

  const indiaPos = useMemo(
    () => latLonToVector3(BRAND.geo.india.lat, BRAND.geo.india.lon, EARTH_RADIUS + 0.02),
    []
  );
  const apPos = useMemo(
    () =>
      latLonToVector3(
        BRAND.geo.andhraPradesh.lat,
        BRAND.geo.andhraPradesh.lon,
        EARTH_RADIUS + 0.015
      ),
    []
  );
  const ongolePos = useMemo(
    () => latLonToVector3(BRAND.geo.ongole.lat, BRAND.geo.ongole.lon, EARTH_RADIUS + 0.012),
    []
  );

  // Align beacon rings flat to surface tangent
  const apQuat = useMemo(() => {
    const n = apPos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  }, [apPos]);

  const ongoleQuat = useMemo(() => {
    const n = ongolePos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  }, [ongolePos]);

  const sunPos = useMemo(() => latLonToVector3(24, 48, 22), []);

  useFrame(({ camera, clock }) => {
    if (!active) return;

    const p = progressRef.current;
    const elapsed = clock.getElapsedTime();

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = elapsed * 0.009;
    }

    // Pulse surface rings
    if (pulseApRef.current) {
      const s = 1 + 0.35 * Math.sin(elapsed * 3.2);
      pulseApRef.current.scale.set(s, s, 1);
    }
    if (pulseOngoleRef.current) {
      const s = 1 + 0.42 * Math.sin(elapsed * 4.5);
      pulseOngoleRef.current.scale.set(s, s, 1);
    }

    // Continuous spherical trajectory:
    // Segment 1 (0.00 -> 0.24): Space overview -> approaching India
    // Segment 2 (0.24 -> 0.42): Zoom into India
    // Segment 3 (0.42 -> 0.56): Andhra Pradesh
    // Segment 4 (0.56 -> 0.70): Ongole
    let lat = 14;
    let lon = 28;
    let dist = 9.4;
    let lookOffsetLat = 0;
    let lookOffsetLon = 0;

    if (p <= 0.24) {
      const t = easeInOutCubic(p / 0.24);
      lat = lerp(12, 21.5, t);
      lon = lerp(22, 72, t);
      dist = lerp(9.4, 5.2, t);
      lookOffsetLat = lerp(-2, 0, t);
      lookOffsetLon = lerp(-6, 0, t);
    } else if (p <= 0.42) {
      const t = easeInOutCubic((p - 0.24) / 0.18);
      lat = lerp(21.5, BRAND.geo.india.lat, t);
      lon = lerp(72, BRAND.geo.india.lon, t);
      dist = lerp(5.2, 3.78, t);
    } else if (p <= 0.56) {
      const t = easeInOutCubic((p - 0.42) / 0.14);
      lat = lerp(BRAND.geo.india.lat, BRAND.geo.andhraPradesh.lat, t);
      lon = lerp(BRAND.geo.india.lon, BRAND.geo.andhraPradesh.lon, t);
      dist = lerp(3.78, 3.16, t);
    } else {
      const t = easeInOutCubic(Math.min(1, (p - 0.56) / 0.14));
      lat = lerp(BRAND.geo.andhraPradesh.lat, BRAND.geo.ongole.lat, t);
      lon = lerp(BRAND.geo.andhraPradesh.lon, BRAND.geo.ongole.lon, t);
      dist = lerp(3.16, EARTH_RADIUS + 0.16, t);
    }

    const camTargetPos = latLonToVector3(lat, lon, dist);
    const lookPos = latLonToVector3(lat + lookOffsetLat, lon + lookOffsetLon, EARTH_RADIUS * 0.2);

    camera.position.copy(camTargetPos);
    camera.up.set(0, 1, 0);
    camera.lookAt(lookPos);

    // Fade India border & labels smoothly based on scene phase
    const indiaOpacity = smoothstep(0.18, 0.26, p) * (1 - smoothstep(0.55, 0.64, p));
    if (indiaGroupRef.current) {
      const targetLineOpacity = 0.85 * smoothstep(0.16, 0.26, p);
      for (const child of indiaGroupRef.current.children) {
        const line = child as THREE.Line;
        const mat = line.material as THREE.LineBasicMaterial;
        if (mat) mat.opacity = targetLineOpacity;
      }
    }
    if (indiaLabelRef.current) {
      indiaLabelRef.current.style.opacity = String(indiaOpacity);
    }
    const apOpacity = smoothstep(0.36, 0.44, p) * (1 - smoothstep(0.6, 0.67, p));
    if (apLabelRef.current) {
      apLabelRef.current.style.opacity = String(apOpacity);
    }
    const ongoleOpacity = smoothstep(0.51, 0.58, p) * (1 - smoothstep(0.67, 0.72, p));
    if (ongoleLabelRef.current) {
      ongoleLabelRef.current.style.opacity = String(ongoleOpacity);
    }

    // Dim atmosphere slightly as we dive past clouds
    if (atmosphereMatRef.current) {
      atmosphereMatRef.current.uniforms.uIntensity.value = 1 - smoothstep(0.62, 0.71, p) * 0.6;
    }
  });

  const segments = isMobile ? 44 : 72;

  return (
    <group visible={active}>
      {/* Deep Space Stars */}
      <Stars
        radius={80}
        depth={45}
        count={isMobile ? 1200 : 3200}
        factor={3.5}
        saturation={0}
        fade
        speed={0.4}
      />

      {/* Realistic Sunlight & Space Fill */}
      <ambientLight intensity={0.28} color="#d8e6ff" />
      <directionalLight position={sunPos} intensity={2.6} color="#fff7eb" />
      <directionalLight position={[-12, -8, 10]} intensity={0.35} color="#4070b0" />

      <group ref={earthGroupRef}>
        {/* Planet Earth */}
        <mesh>
          <sphereGeometry args={[EARTH_RADIUS, segments, segments]} />
          <meshPhongMaterial
            map={dayMap}
            specularMap={specMap}
            specular={new THREE.Color("#6aa2e8")}
            shininess={22}
            bumpMap={bumpMap}
            bumpScale={0.035}
          />
        </mesh>

        {/* Cloud Layer */}
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[EARTH_RADIUS + 0.032, segments, segments]} />
          <meshLambertMaterial
            map={cloudMap}
            transparent
            opacity={0.78}
            depthWrite={false}
          />
        </mesh>

        {/* Natural Blue Atmosphere Halo */}
        <mesh>
          <sphereGeometry args={[EARTH_RADIUS + 0.15, segments, segments]} />
          <shaderMaterial
            ref={atmosphereMatRef}
            vertexShader={ATMOSPHERE_VERTEX}
            fragmentShader={ATMOSPHERE_FRAGMENT}
            uniforms={atmosphereUniforms}
            transparent
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* India Vector Geographic Border */}
        <group ref={indiaGroupRef}>
          {indiaLineObjects.map((lineObj, i) => (
            <primitive key={i} object={lineObj} />
          ))}
        </group>

        {/* Scene 2 Marker: INDIA */}
        <group position={indiaPos}>
          <mesh>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <Html center distanceFactor={6} style={{ pointerEvents: "none" }}>
            <div
              ref={indiaLabelRef}
              style={{ opacity: 0, transition: "opacity 0.25s ease" }}
              className="pointer-events-none flex items-center gap-2 whitespace-nowrap rounded border border-white/40 bg-black/80 px-2.5 py-1 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020] shadow-[0_0_8px_#FF2020]" />
              <span className="font-display text-[10px] tracking-[0.25em] text-white">
                INDIA
              </span>
            </div>
          </Html>
        </group>

        {/* Scene 3 Marker: ANDHRA PRADESH */}
        <group position={apPos} quaternion={apQuat}>
          <mesh ref={pulseApRef}>
            <ringGeometry args={[0.025, 0.036, 32]} />
            <meshBasicMaterial
              color="#ff2020"
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
            />
          </mesh>
          <Html center distanceFactor={3.5} style={{ pointerEvents: "none" }}>
            <div
              ref={apLabelRef}
              style={{ opacity: 0, transition: "opacity 0.25s ease" }}
              className="pointer-events-none flex items-center gap-2 whitespace-nowrap rounded border border-[#FF2020]/70 bg-black/85 px-2.5 py-1 backdrop-blur-md shadow-[0_0_16px_rgba(255,32,32,0.35)]"
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-[#FF2020]" />
              <span className="font-display text-[10px] tracking-[0.2em] text-white">
                ANDHRA PRADESH
              </span>
            </div>
          </Html>
        </group>

        {/* Scene 4 Marker: ONGOLE */}
        <group position={ongolePos} quaternion={ongoleQuat}>
          <mesh>
            <circleGeometry args={[0.007, 24]} />
            <meshBasicMaterial color="#ff2020" side={THREE.DoubleSide} />
          </mesh>
          <mesh ref={pulseOngoleRef}>
            <ringGeometry args={[0.011, 0.017, 32]} />
            <meshBasicMaterial
              color="#ff2020"
              side={THREE.DoubleSide}
              transparent
              opacity={0.95}
            />
          </mesh>
          <Html center distanceFactor={2.2} style={{ pointerEvents: "none" }}>
            <div
              ref={ongoleLabelRef}
              style={{ opacity: 0, transition: "opacity 0.2s ease" }}
              className="pointer-events-none flex flex-col items-center whitespace-nowrap rounded border border-[#FF2020] bg-black/90 px-3.5 py-2 backdrop-blur-md shadow-[0_0_24px_rgba(255,32,32,0.5)]"
            >
              <span className="font-display text-xs font-bold tracking-[0.26em] text-[#FF2020]">
                ONGOLE
              </span>
              <span className="mt-0.5 text-[9px] font-semibold tracking-[0.22em] text-white">
                ANDHRA PRADESH, INDIA
              </span>
            </div>
          </Html>
        </group>
      </group>
    </group>
  );
}
