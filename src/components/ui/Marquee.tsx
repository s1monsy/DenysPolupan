"use client";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
}: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      {/* w-max = ширина обох копій разом; -50% = ширина однієї копії → безшовний loop */}
      <div
        className={cn(
          "flex w-max",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        <div className="flex">{children}</div>
        <div className="flex" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
