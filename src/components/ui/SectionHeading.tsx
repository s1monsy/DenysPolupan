interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="flex items-end gap-5">
      <h2 className="reveal leading-20 font-light text-6xl">{title}</h2>
      <div className="flex-1 h-px bg-border mb-3" />
    </div>
  );
}
