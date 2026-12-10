"use client";

import { useEffect, useState } from "react";
import type { SwarmPoint } from "@/lib/swarm/engine";
import { loadSwarmSkillIcon } from "@/lib/swarm/skill-icon";
import { useSwarmAnchor } from "./SwarmProvider";

const settings = {
  stack: { width: 780, height: 220, fontSize: 110, step: 6 },
  clock: { width: 350, height: 122, fontSize: 105, step: 4 },
};

interface SwarmTextProps {
  text: string;
  kind: keyof typeof settings;
  icon?: string;
}

const iconSize = 96;
const iconGap = 26;
const iconStep = 4;

export function SwarmText({ text, kind, icon }: SwarmTextProps) {
  const { width, height, fontSize, step } = settings[kind];
  const [points, setPoints] = useState<SwarmPoint[]>([]);
  const { anchor, enabled } = useSwarmAnchor(kind, width, height, points);

  useEffect(() => {
    const element = anchor.current;
    if (!text || !enabled || !element) return;
    let active = true;
    void Promise.all([document.fonts.ready, icon ? loadSwarmSkillIcon(icon) : null]).then(([, image]) => {
      if (!active) return;
      if (icon && !image) {
        setPoints([]);
        return;
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      const family = getComputedStyle(document.body).fontFamily;
      const color = getComputedStyle(element).color;
      context.font = `750 ${fontSize}px ${family}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      const iconOffset = image ? iconSize + iconGap : 0;
      const maxTextWidth = width - 32 - iconOffset;
      const textWidth = Math.min(context.measureText(text).width, maxTextWidth);
      const start = (width - iconOffset - textWidth) / 2;
      const iconRight = image ? start + iconSize : 0;

      if (image) context.drawImage(image, start, (height - iconSize) / 2, iconSize, iconSize);
      context.fillText(text, (width + iconOffset) / 2, height / 2, maxTextWidth);
      const pixels = context.getImageData(0, 0, width, height).data;
      const next: SwarmPoint[] = [];

      function sample(from: number, to: number, spacing: number) {
        for (let y = 0; y < height; y += spacing) {
          for (let x = from; x < to; x += spacing) {
            if (pixels[(y * width + x) * 4 + 3] > 120) next.push({ x, y, radius: spacing * 0.31, color });
          }
        }
      }

      if (image) sample(Math.floor(start), Math.ceil(iconRight), iconStep);
      sample(Math.ceil(iconRight), width, step);
      setPoints(next);
    });
    return () => { active = false; };
  }, [anchor, enabled, text, width, height, fontSize, step, icon]);

  return <span ref={anchor} className={`swarm-anchor swarm-${kind}`} aria-hidden="true" />;
}
