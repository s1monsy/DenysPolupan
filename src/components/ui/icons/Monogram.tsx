interface MonogramProps {
  width?: number;
  height?: number;
  fill?: string;
}

const monogram = [
  "1111000011110",
  "1000100010001",
  "1000100010001",
  "1000100011110",
  "1000100010000",
  "1111000010000",
];

export function Monogram({ width, height, fill = "currentColor" }: MonogramProps) {
  return (
    <svg viewBox="0 0 60 34" width={width} height={height} fill={fill} aria-hidden="true">
      {monogram.flatMap((row, y) =>
        [...row].map((dot, x) =>
          dot === "1" ? (
            <circle key={y * row.length + x} cx={6 + x * 4} cy={7 + y * 4} r={1.5} />
          ) : null,
        ),
      )}
    </svg>
  );
}
