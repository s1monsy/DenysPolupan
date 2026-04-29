interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="flex items-end gap-5 justify-center lg:justify-start">
      <h2 className="reveal font-light text-section">{title}</h2>
      <div className="hidden lg:block flex-1 h-px bg-border mb-3" />
    </div>
  );
}
