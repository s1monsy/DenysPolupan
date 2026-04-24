interface Props {
  size?: number;
  direction?: "up" | "down" | "left" | "right";
}

const rotateMap = {
  up: "-rotate-90",
  down: "rotate-90",
  left: "rotate-180",
  right: "rotate-0",
};

export function ArrowIcon({ size = 16, direction = "right" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={rotateMap[direction]}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
