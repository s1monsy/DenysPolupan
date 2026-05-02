"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  size?: string;
}

export function SectionHeading({ title, size = "text-section" }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="flex items-center gap-5 justify-center sm:justify-start">
      <motion.div
        className="hidden sm:block flex-1 h-px bg-border origin-right"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <h2 className={cn("reveal font-normal shrink-0", size)}>{title}</h2>
      <motion.div
        className="hidden sm:block flex-1 h-px bg-border origin-left"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </div>
  );
}
