"use client";

import { useRef } from "react";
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
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ startX: 0, startOffset: 0, isDragging: false });

  function getCurrentOffset(): number {
    const el = trackRef.current;
    if (!el) return 0;
    const matrix = new DOMMatrix(getComputedStyle(el).transform);
    return matrix.m41;
  }

  function handleTouchStart(e: React.TouchEvent) {
    const el = trackRef.current;
    if (!el) return;

    const offset = getCurrentOffset();
    el.style.animationPlayState = "paused";
    // Freeze element at its current visual position via negative delay trick
    const halfWidth = el.scrollWidth / 2;
    const duration = 25000;
    // Convert current pixel offset to equivalent animation-delay so resume is seamless
    const progress = reverse
      ? 1 - (-offset / halfWidth)
      : -offset / halfWidth;
    el.style.animationDelay = `-${progress * duration}ms`;

    dragRef.current = {
      startX: e.touches[0].clientX,
      startOffset: offset,
      isDragging: true,
    };
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (!dragRef.current.isDragging) return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.touches[0].clientX - dragRef.current.startX;
    const halfWidth = el.scrollWidth / 2;
    // Keep offset within one full copy so the loop stays seamless
    let next = ((dragRef.current.startOffset + dx) % halfWidth) - halfWidth;
    if (next > 0) next -= halfWidth;

    el.style.transform = `translateX(${next}px)`;

    // Update delay so resume picks up from the dragged position
    const duration = 25000;
    const progress = reverse ? 1 - (-next / halfWidth) : -next / halfWidth;
    el.style.animationDelay = `-${Math.abs(progress) * duration}ms`;
  }

  function handleTouchEnd() {
    const el = trackRef.current;
    if (!el) return;
    dragRef.current.isDragging = false;
    el.style.transform = "";
    el.style.animationPlayState = "running";
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        ref={trackRef}
        className={cn(
          "flex w-max",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex">{children}</div>
        <div className="flex" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
