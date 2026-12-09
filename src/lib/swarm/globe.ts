import type { SwarmPoint } from "./engine";

export const globeSize = 240;
const radius = 104;
const midpoint = globeSize / 2;
const radians = Math.PI / 180;
export interface GlobeLocation {
  lat: number;
  lon: number;
}
const cells: { x: number; y: number; east: number; north: number; depth: number }[] = [];

for (let y = 17, row = 0; y < 224; y += 4, row++) {
  for (let x = 17 + row % 2 * 2; x < 224; x += 4) {
    const east = (x - midpoint) / radius;
    const north = (midpoint - y) / radius;
    const depth = Math.sqrt(1 - east * east - north * north);
    if (depth > 0) cells.push({ x, y, east, north, depth });
  }
}

export function globeCenter(home: GlobeLocation, visitor?: GlobeLocation): GlobeLocation {
  if (!visitor) return home;

  const homeLat = home.lat * radians;
  const visitorLat = visitor.lat * radians;
  const offset = (visitor.lon - home.lon) * radians;
  const x = Math.cos(homeLat) + Math.cos(visitorLat) * Math.cos(offset);
  const y = Math.cos(visitorLat) * Math.sin(offset);
  const z = Math.sin(homeLat) + Math.sin(visitorLat);
  if (Math.hypot(x, y, z) < 0.000001) return home;

  return { lat: Math.atan2(z, Math.hypot(x, y)) / radians, lon: home.lon + Math.atan2(y, x) / radians };
}

export function globeMarker(center: GlobeLocation, location: GlobeLocation) {
  const latitude = center.lat * radians;
  const locationLat = location.lat * radians;
  const offset = (location.lon - center.lon) * radians;
  const sin = Math.sin(latitude);
  const cos = Math.cos(latitude);
  const front = sin * Math.sin(locationLat) + cos * Math.cos(locationLat) * Math.cos(offset);
  if (front <= 0) return null;

  const east = Math.cos(locationLat) * Math.sin(offset);
  const north = cos * Math.sin(locationLat) - sin * Math.cos(locationLat) * Math.cos(offset);
  return { x: midpoint + radius * east, y: midpoint - radius * north };
}

export function projectGlobe(mask: ImageData, center: GlobeLocation): SwarmPoint[] {
  const longitude = center.lon * radians;
  const latitude = center.lat * radians;
  const sin = Math.sin(latitude);
  const cos = Math.cos(latitude);
  return cells.map(({ x, y, east, north, depth }) => {
    const lat = Math.asin(Math.max(-1, Math.min(1, north * cos + depth * sin))) / radians;
    const lon = (longitude + Math.atan2(east, depth * cos - north * sin)) / radians;
    const column = Math.floor((((lon + 180) % 360 + 360) % 360) / 360 * mask.width);
    const row = Math.min(mask.height - 1, Math.floor((90 - lat) / 180 * mask.height));
    const land = mask.data[(row * mask.width + column) * 4 + 3] > 125;

    return {
      x, y,
      radius: land ? 1.33 : 0.8,
      color: land ? `rgba(188,205,255,${0.35 + depth * 0.6})` : `rgba(117,148,232,${0.22 + depth * 0.26})`,
    };
  });
}
