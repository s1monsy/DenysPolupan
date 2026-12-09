"use client";

import { useEffect, useState } from "react";
import type { SwarmPoint } from "@/lib/swarm/engine";
import { useSwarmAnchor } from "./SwarmProvider";

const settings = {
  stack: { width: 780, height: 220, fontSize: 110, step: 6, color: "#cbd5f5" },
  clock: { width: 350, height: 122, fontSize: 105, step: 4, color: "#d9ee7e" },
};

interface SwarmTextProps {
  text: string;
  kind: keyof typeof settings;
}

export function SwarmText({ text, kind }: SwarmTextProps) {
  const { width, height, fontSize, step, color } = settings[kind];
  const [points, setPoints] = useState<SwarmPoint[]>([]);
  const { anchor, enabled } = useSwarmAnchor(kind, width, height, points);

  useEffect(() => {
    if (!text || !enabled) return;
    let active = true;
    void document.fonts.ready.then(() => {
      if (!active) return;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      const family = getComputedStyle(document.body).fontFamily;
      context.font = `750 ${fontSize}px ${family}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(text, width / 2, height / 2, width - 32);
      const pixels = context.getImageData(0, 0, width, height).data;
      const next: SwarmPoint[] = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (pixels[(y * width + x) * 4 + 3] > 120) next.push({ x, y, radius: step * 0.31, color });
        }
      }
      setPoints(next);
    });
    return () => { active = false; };
  }, [enabled, text, width, height, fontSize, step, color]);

  return <span ref={anchor} className={`swarm-anchor swarm-${kind}`} aria-hidden="true" />;
}
