import { countryFlag, type CountryCode } from "@/lib/locations";

export function CountryFlag({ code, x, y }: { code: CountryCode; x?: number; y?: number }) {
  const { viewBox, width, height } = countryFlag(code);

  return (
    <svg className="location-flag" x={x} y={y} width={18} height={12} viewBox={viewBox} aria-hidden="true">
      <image href="/images/location-flags.png" width={width} height={height} />
    </svg>
  );
}
