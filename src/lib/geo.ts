import * as THREE from "three";

/**
 * Converts geographic latitude/longitude (in degrees) to 3D Cartesian coordinates
 * aligned exactly with Three.js SphereGeometry equirectangular UV mapping.
 */
export function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const latRad = THREE.MathUtils.degToRad(lat);
  const lonRad = THREE.MathUtils.degToRad(lon);
  const x = radius * Math.cos(latRad) * Math.cos(lonRad);
  const y = radius * Math.sin(latRad);
  const z = -radius * Math.cos(latRad) * Math.sin(lonRad);
  return new THREE.Vector3(x, y, z);
}

/**
 * Returns surface normal at (lat, lon)
 */
export function latLonNormal(lat: number, lon: number): THREE.Vector3 {
  return latLonToVector3(lat, lon, 1).normalize();
}
