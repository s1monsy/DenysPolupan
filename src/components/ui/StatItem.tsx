"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

interface StatItemProps {
  value: string;
  label: string;
  className?: string;
  animate?: boolean;
}

export function StatItem({ value, label, className, animate: animateProp = true }: StatItemProps) {
  // Split "1+" → target=1, suffix="+"  |  "5" → target=5, suffix=""
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  // Start with final value — safe for SSR, no hydration mismatch
  const [display, setDisplay] = useState(target);
  const [showSuffix, setShowSuffix] = useState(true);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    // Check desktop only on client after hydration
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!animateProp || !isDesktop) return;

    // Reset to 0 to start animation
    setDisplay(0);
    setShowSuffix(false);
  }, [animateProp]);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!animateProp || !isDesktop || !isInView) return;

    const controls = animate(0, target, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
      onComplete: () => setShowSuffix(true),
    });

    return controls.stop;
  }, [isInView, target, animateProp]);

  return (
    <div ref={ref} className={`text-center ${className ?? ""}`}>
      <dt className="text-[40px] text-accent font-light leading-10">
        {display}{showSuffix ? suffix : ""}
      </dt>
      <dd className="text-sm text-fg-muted leading-4">{label}</dd>
    </div>
  );
}
