import { ChevronIcon } from "@/components/ui/icons";

interface ShowMoreButtonProps {
  expanded: boolean;
  onToggle: () => void;
  showMoreLabel: string;
  showLessLabel: string;
}

export function ShowMoreButton({ expanded, onToggle, showMoreLabel, showLessLabel }: ShowMoreButtonProps) {
  return (
    <button
      onClick={onToggle}
      className="inline-flex items-center gap-2 px-7 py-3 border border-border rounded-sm bg-transparent text-sm text-fg-muted hover:border-accent hover:text-accent transition-colors duration-200"
    >
      {expanded ? showLessLabel : showMoreLabel}
      <ChevronIcon size={16} open={expanded} />
    </button>
  );
}
