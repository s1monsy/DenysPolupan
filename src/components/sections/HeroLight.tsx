"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export function HeroLight() {
  const light = useRef<HTMLSpanElement>(null);
  const visible = useInView(light, { once: true });

  useEffect(() => {
    const element = light.current;
    const section = element?.closest<HTMLElement>(".hero");
    if (!element || !section) return;
    const canFollow = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");

    function move(event: PointerEvent) {
      if (!canFollow.matches || !section || !element || event.pointerType === "touch") return;
      const bounds = section.getBoundingClientRect();
      element.style.setProperty("--light-x", `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * 50}px`);
      element.style.setProperty("--light-y", `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height * 39}px`);
    }

    function reset() {
      element?.style.removeProperty("--light-x");
      element?.style.removeProperty("--light-y");
    }

    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", reset);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
    };
  }, []);

  return <span ref={light} className="hero-light" data-entered={visible} aria-hidden="true" />;
}
