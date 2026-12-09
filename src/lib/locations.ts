import locations from "@/data/locations.json";

export type CountryCode = keyof typeof locations.countries;

export function countryLocation(code: CountryCode) {
  return locations.countries[code];
}

export function countryFromTimeZone(zone: string): CountryCode | undefined {
  if (!Object.hasOwn(locations.zones, zone)) return;
  return locations.zones[zone as keyof typeof locations.zones] as CountryCode;
}

export function countryFlag(code: CountryCode) {
  const { cols, cellWidth, cellHeight, width, height } = locations.sprite;
  const index = countryLocation(code).flag;
  return {
    viewBox: `${index % cols * cellWidth} ${Math.floor(index / cols) * cellHeight} ${cellWidth} ${cellHeight}`,
    width,
    height,
  };
}
