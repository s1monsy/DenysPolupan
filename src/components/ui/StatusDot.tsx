interface StatusDotProps {
  label: string;
}

export function StatusDot({ label }: StatusDotProps) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-accent shrink-0">
      <span className="relative flex items-center justify-center w-2.5 h-2.5">
        <span className="absolute w-full h-full rounded-full bg-accent/20" />
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
      </span>
      {label}
    </span>
  );
}
