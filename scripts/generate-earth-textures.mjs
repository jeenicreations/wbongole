import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { PNG } from "pngjs";
import * as topojson from "topojson-client";

const require = createRequire(import.meta.url);
const countries50m = require("world-atlas/countries-50m.json");
const land50m = require("world-atlas/land-50m.json");

const outTexturesDir = path.join(process.cwd(), "public", "textures");
const outDataDir = path.join(process.cwd(), "src", "data");
fs.mkdirSync(outTexturesDir, { recursive: true });
fs.mkdirSync(outDataDir, { recursive: true });

const countriesGeo = topojson.feature(countries50m, countries50m.objects.countries);
const landGeo = topojson.feature(land50m, land50m.objects.land);

// Extract India polygon (ISO numeric 356) for crisp 3D border glow
const indiaFeature = countriesGeo.features.find(
  (f) => String(f.id) === "356" || f.properties?.name === "India"
);
if (indiaFeature) {
  fs.writeFileSync(
    path.join(outDataDir, "india-border.json"),
    JSON.stringify(indiaFeature.geometry),
    "utf8"
  );
  console.log("Saved src/data/india-border.json");
}

// Fast deterministic 2D value/FBM noise
function hash2(ix, iy) {
  let n = ix * 374761393 + iy * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

function smoothNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, octaves = 5) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.04;
    amp *= 0.5;
  }
  return val;
}

// Spherical tileable noise helper using 3D->2D seamless mapping on longitude
function sphereNoise(lonRad, latRad, scale, octaves = 5) {
  const x = Math.cos(latRad) * Math.cos(lonRad) * scale + 100;
  const y = Math.cos(latRad) * Math.sin(lonRad) * scale + 100;
  const z = Math.sin(latRad) * scale + 100;
  return (fbm(x + z * 0.7, y - z * 0.5, octaves) + fbm(y * 1.1 - x * 0.4, z * 1.3, octaves)) * 0.5;
}

// Collect all polygon rings for scanline rasterization
const rings = [];
function collectCoords(geom) {
  if (!geom) return;
  if (geom.type === "Polygon") {
    for (const ring of geom.coordinates) rings.push(ring);
  } else if (geom.type === "MultiPolygon") {
    for (const poly of geom.coordinates) {
      for (const ring of poly) rings.push(ring);
    }
  } else if (geom.type === "GeometryCollection") {
    for (const g of geom.geometries) collectCoords(g);
  }
}
for (const feat of landGeo.features) {
  collectCoords(feat.geometry);
}

const W = 2048;
const H = 1024;
const landMask = new Uint8Array(W * H);

// Scanline rasterize per-ring in equirectangular projection (with clean antimeridian shift)
console.log("Rasterizing", rings.length, "land rings at", W, "x", H, "...");
for (let r = 0; r < rings.length; r++) {
  const ring = rings[r];
  let hasAntimeridianJump = false;
  let minLat = 90,
    maxLat = -90;
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    if (i > 0 && Math.abs(lon - ring[i - 1][0]) > 180) {
      hasAntimeridianJump = true;
    }
  }
  // Unwrap ring longitudes continuously around its starting longitude
  const unwrapped = new Array(ring.length);
  let prevLon = ring[0][0];
  unwrapped[0] = [prevLon, ring[0][1]];
  for (let i = 1; i < ring.length; i++) {
    let lon = ring[i][0];
    while (lon - prevLon > 180) lon -= 360;
    while (lon - prevLon < -180) lon += 360;
    unwrapped[i] = [lon, ring[i][1]];
    prevLon = lon;
  }
  const yStart = Math.max(0, Math.floor(((90 - maxLat) / 180) * H) - 1);
  const yEnd = Math.min(H - 1, Math.ceil(((90 - minLat) / 180) * H) + 1);
  for (let y = yStart; y <= yEnd; y++) {
    const lat = 90 - ((y + 0.5) / H) * 180;
    const xs = [];
    for (let i = 0, j = unwrapped.length - 1; i < unwrapped.length; j = i++) {
      const [lon1, lat1] = unwrapped[i];
      const [lon2, lat2] = unwrapped[j];
      if ((lat1 > lat) !== (lat2 > lat)) {
        const intersectLon = lon1 + ((lat - lat1) * (lon2 - lon1)) / (lat2 - lat1);
        xs.push(((intersectLon + 180) / 360) * W);
      }
    }
    if (xs.length < 2 || xs.length % 2 !== 0) continue;
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      // Skip degenerate horizontal fill if ring had an unclosed antimeridian seam
      if (hasAntimeridianJump && xs[k + 1] - xs[k] > W * 0.45) continue;
      const startX = Math.floor(xs[k]);
      const endX = Math.ceil(xs[k + 1]);
      for (let x = startX; x <= endX; x++) {
        const wx = ((x % W) + W) % W;
        landMask[y * W + wx] ^= 1;
      }
    }
  }
}

// Compute simple coastal distance approximation (for continental shelf & coastlines)
const coastDist = new Uint8Array(W * H);
coastDist.fill(255);
for (let y = 1; y < H - 1; y++) {
  for (let x = 1; x < W - 1; x++) {
    const idx = y * W + x;
    const v = landMask[idx];
    if (
      v !== landMask[idx - 1] ||
      v !== landMask[idx + 1] ||
      v !== landMask[idx - W] ||
      v !== landMask[idx + W]
    ) {
      coastDist[idx] = 0;
    }
  }
}
// 2-pass blur propagation for coastal shelf shading (up to 10px)
for (let pass = 0; pass < 8; pass++) {
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const idx = y * W + x;
      const m = Math.min(
        coastDist[idx],
        coastDist[idx - 1] + 1,
        coastDist[idx + 1] + 1,
        coastDist[idx - W] + 1,
        coastDist[idx + W] + 1
      );
      coastDist[idx] = m;
    }
  }
  for (let y = H - 2; y >= 1; y--) {
    for (let x = W - 2; x >= 1; x--) {
      const idx = y * W + x;
      const m = Math.min(
        coastDist[idx],
        coastDist[idx - 1] + 1,
        coastDist[idx + 1] + 1,
        coastDist[idx - W] + 1,
        coastDist[idx + W] + 1
      );
      coastDist[idx] = m;
    }
  }
}

const dayPng = new PNG({ width: W, height: H });
const specW = 1024;
const specH = 512;
const specPng = new PNG({ width: specW, height: specH });
const cloudPng = new PNG({ width: specW, height: specH });
const bumpPng = new PNG({ width: specW, height: specH });

function clamp(v, min = 0, max = 255) {
  return v < min ? min : v > max ? max : Math.round(v);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

console.log("Generating realistic Earth day, specular, bump & cloud textures...");
for (let y = 0; y < H; y++) {
  const latDeg = 90 - ((y + 0.5) / H) * 180;
  const latRad = (latDeg * Math.PI) / 180;
  const absLat = Math.abs(latDeg);

  for (let x = 0; x < W; x++) {
    const lonDeg = ((x + 0.5) / W) * 360 - 180;
    const lonRad = (lonDeg * Math.PI) / 180;
    const idx = y * W + x;
    const pIdx = idx << 2;

    const isLand = landMask[idx] === 1;
    const cd = coastDist[idx];
    const n1 = sphereNoise(lonRad, latRad, 4.5, 5);
    const n2 = sphereNoise(lonRad, latRad, 14.0, 4);

    let r = 0,
      g = 0,
      b = 0;

    if (!isLand) {
      // Deep realistic ocean + turquoise-cerulean shallow coastal shelves + polar sea ice
      const shelf = Math.max(0, 1 - cd / 12);
      const oceanNoise = (n1 - 0.5) * 16 + (n2 - 0.5) * 8;
      r = lerp(8, 22, shelf) + oceanNoise * 0.4;
      g = lerp(28, 78, shelf) + oceanNoise * 0.6;
      b = lerp(68, 132, shelf) + oceanNoise;

      if (absLat > 78 + (n1 - 0.5) * 8) {
        const iceT = Math.min(1, (absLat - 76) / 10);
        r = lerp(r, 215, iceT);
        g = lerp(g, 226, iceT);
        b = lerp(b, 236, iceT);
      }
    } else {
      // Realistic Earth land biomes: polar ice, boreal/temperate green, arid desert/savanna, tropical rainforest, alpine relief
      const elev = n1 * 0.65 + n2 * 0.35;
      const aridBelt = Math.exp(-Math.pow((absLat - 25) / 12, 2));
      const tropicBelt = Math.exp(-Math.pow(absLat / 16, 2));
      const polarFactor = Math.max(0, (absLat - 66 + (n1 - 0.5) * 8) / 18);

      // Base temperate earth green-olive
      r = lerp(38, 86, n2);
      g = lerp(74, 112, n1);
      b = lerp(42, 62, n2);

      // Tropical lush vegetation (e.g., Southern India, Amazon, SE Asia)
      const lush = Math.max(0, tropicBelt * (0.4 + n1 * 0.8));
      r = lerp(r, 28, lush * 0.55);
      g = lerp(g, 88, lush * 0.55);
      b = lerp(b, 36, lush * 0.55);

      // Arid desert / ochre / sandstone (Sahara, Arabia, Rajasthan/Thar, Australia)
      const desertWeight = Math.max(0, aridBelt * (1 - Math.abs(n1 - 0.45) * 1.15)) * (n2 > 0.34 ? 0.95 : 0.55);
      r = lerp(r, 178, desertWeight * 0.78);
      g = lerp(g, 146, desertWeight * 0.78);
      b = lerp(b, 98, desertWeight * 0.78);

      // Mountain ridges & alpine caps
      if (elev > 0.65) {
        const mt = Math.min(1, (elev - 0.65) / 0.24);
        r = lerp(r, 168, mt * 0.68);
        g = lerp(g, 162, mt * 0.68);
        b = lerp(b, 154, mt * 0.68);
      }

      // Polar ice caps
      if (polarFactor > 0) {
        const pf = Math.min(1, polarFactor);
        r = lerp(r, 232, pf);
        g = lerp(g, 238, pf);
        b = lerp(b, 244, pf);
      }

      // Crisp subtle coastal highlight
      if (cd <= 1) {
        r += 10;
        g += 12;
        b += 10;
      }
    }

    dayPng.data[pIdx] = clamp(r);
    dayPng.data[pIdx + 1] = clamp(g);
    dayPng.data[pIdx + 2] = clamp(b);
    dayPng.data[pIdx + 3] = 255;

    if (x % 2 === 0 && y % 2 === 0) {
      const sx = x >> 1;
      const sy = y >> 1;
      const sIdx = (sy * specW + sx) << 2;
      // Specular: ocean reflects sun, land is matte
      const specVal = isLand ? 16 : 210;
      specPng.data[sIdx] = specVal;
      specPng.data[sIdx + 1] = specVal;
      specPng.data[sIdx + 2] = specVal;
      specPng.data[sIdx + 3] = 255;

      // Bump: land elevation relief
      const bumpVal = isLand ? clamp(128 + (n1 * 0.5 + n2 * 0.5) * 120) : 90;
      bumpPng.data[sIdx] = bumpVal;
      bumpPng.data[sIdx + 1] = bumpVal;
      bumpPng.data[sIdx + 2] = bumpVal;
      bumpPng.data[sIdx + 3] = 255;

      // Swirling clouds
      const c1 = sphereNoise(lonRad + 0.8, latRad, 3.8, 5);
      const c2 = sphereNoise(lonRad - 0.3, latRad * 1.15, 9.5, 4);
      const cloudDensity = Math.max(0, (c1 * 0.65 + c2 * 0.35 - 0.48) * 3.1);
      const alpha = clamp(cloudDensity * 230);
      cloudPng.data[sIdx] = 250;
      cloudPng.data[sIdx + 1] = 252;
      cloudPng.data[sIdx + 2] = 255;
      cloudPng.data[sIdx + 3] = alpha;
    }
  }
}

fs.writeFileSync(path.join(outTexturesDir, "earth-day.png"), PNG.sync.write(dayPng));
fs.writeFileSync(path.join(outTexturesDir, "earth-specular.png"), PNG.sync.write(specPng));
fs.writeFileSync(path.join(outTexturesDir, "earth-bump.png"), PNG.sync.write(bumpPng));
fs.writeFileSync(path.join(outTexturesDir, "earth-clouds.png"), PNG.sync.write(cloudPng));
console.log("Generated all Earth textures in public/textures/");
