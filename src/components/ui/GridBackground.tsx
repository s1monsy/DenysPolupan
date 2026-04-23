interface Props {
  size?: number;
}

export function GridBackground({ size = 60 }: Props) {
  const id = "grid-pattern";

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        maskImage: "radial-gradient(ellipse 120% 110% at 50% 30%, black 50%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 120% 110% at 5% 5%, black 50%, transparent 100%)",
      }}
    >
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
            <path
              d={`M ${size} 0 L 0 0 0 ${size}`}
              fill="none"
              className="stroke-border"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
