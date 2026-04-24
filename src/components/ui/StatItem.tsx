interface StatItemProps {
  value: string;
  label: string;
}

export function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="text-center">
      <dt className="text-[40px] text-accent font-light leading-10">{value}</dt>
      <dd className="text-sm text-fg-muted leading-4">{label}</dd>
    </div>
  );
}
