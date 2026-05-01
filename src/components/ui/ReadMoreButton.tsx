import { forwardRef } from "react";

interface ReadMoreButtonProps {
  expanded: boolean;
  onToggle: () => void;
  moreLabel: string;
  lessLabel: string;
}

export const ReadMoreButton = forwardRef<HTMLButtonElement, ReadMoreButtonProps>(
  ({ expanded, onToggle, moreLabel, lessLabel }, ref) => {
    return (
      <button
        ref={ref}
        onClick={onToggle}
        className="lg:hidden self-center text-sm text-accent border border-accent rounded-sm px-4 py-2 transition-colors hover:bg-accent hover:text-white"
      >
        {expanded ? lessLabel : moreLabel}
      </button>
    );
  }
);

ReadMoreButton.displayName = "ReadMoreButton";
