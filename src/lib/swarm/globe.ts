import type { SwarmPoint } from "./engine";

export const globeSize = 240;
const radius = 104;
const midpoint = globeSize / 2;
const radians = Math.PI / 180;
const homeLongitude = 30.52 * radians;
const homeLatitude = 50.45 * radians;
const cells: { x: number; y: number; east: number; north: number; depth: number }[] = [];

for (let y = 17, row = 0; y < 224; y += 4, row++) {
  for (let x = 17 + row % 2 * 2; x < 224; x += 4) {
    const east = (x - midpoint) / radius;
    const north = (midpoint - y) / radius;
    const depth = Math.sqrt(1 - east * east - north * north);
    if (depth > 0) cells.push({ x, y, east, north, depth });
  }
}

export function projectGlobe(mask: ImageData, yaw: number, pitch: number): SwarmPoint[] {
  const longitude = homeLongitude + yaw * radians;
  const latitude = homeLatitude + pitch * radians;
  const sin = Math.sin(latitude);
  const cos = Math.cos(latitude);
  const points = cells.map(({ x, y, east, north, depth }) => {
    const lat = Math.asin(north * cos + depth * sin) / radians;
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

  const offset = homeLongitude - longitude;
  const east = Math.cos(homeLatitude) * Math.sin(offset);
  const north = cos * Math.sin(homeLatitude) - sin * Math.cos(homeLatitude) * Math.cos(offset);
  const visible = sin * Math.sin(homeLatitude) + cos * Math.cos(homeLatitude) * Math.cos(offset);
  if (visible > 0) {
    points.push({ x: midpoint + radius * east, y: midpoint - radius * north, radius: 4.5, color: "#d9ee7e" });
  }
  return points;
}
