"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

export function ExperienceDot() {
  const dot = useRef<HTMLSpanElement>(null);
  const entered = useInView(dot, { once: true, amount: "all" });

  return <span ref={dot} className="about-timeline-dot" data-entered={entered} />;
}
