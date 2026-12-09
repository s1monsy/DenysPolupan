"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { globeSize, projectGlobe } from "@/lib/swarm/globe";
import { useSwarmAnchor } from "@/components/ui/swarm/SwarmProvider";

export function LocationGlobe({ label }: { label: string }) {
  const [mask, setMask] = useState<ImageData>();
  const [rotation, setRotation] = useState({ yaw: 0, pitch: 0 });
  const drag = useRef<{ x: number; y: number; id: number }>(null);
  const points = useMemo(() => mask ? projectGlobe(mask, rotation.yaw, rotation.pitch) : [], [mask, rotation]);
  const { anchor, enabled } = useSwarmAnchor("globe", globeSize, globeSize, points);

  useEffect(() => {
    if (!enabled) return;
    const image = new window.Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(image, 0, 0);
      setMask(context.getImageData(0, 0, canvas.width, canvas.height));
    };
    image.src = "/images/globe-land-mask.png";
    return () => { image.onload = null; };
  }, [enabled]);

  function rotate(x: number, y: number) {
    setRotation(({ yaw, pitch }) => ({ yaw: (yaw + x) % 360, pitch: Math.min(33, Math.max(-134, pitch + y)) }));
  }

  return (
    <div
      className="about-globe"
      role="group"
      aria-label={label}
      tabIndex={enabled && mask ? 0 : undefined}
      onKeyDown={(event) => {
        if (!enabled || !mask || !event.key.startsWith("Arrow")) return;
        event.preventDefault();
        rotate(event.key === "ArrowLeft" ? -12 : event.key === "ArrowRight" ? 12 : 0,
          event.key === "ArrowUp" ? 12 : event.key === "ArrowDown" ? -12 : 0);
      }}
      onPointerDown={(event) => {
        if (!enabled || !mask || event.button !== 0) return;
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const previous = drag.current;
        if (previous?.id !== event.pointerId) return;
        const scale = 145 / event.currentTarget.clientWidth;
        rotate((previous.x - event.clientX) * scale, (event.clientY - previous.y) * scale);
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }}
      onLostPointerCapture={() => { drag.current = null; }}
    >
      <Image className="swarm-fallback" src="/images/location-globe.png" alt="" width={480} height={480} sizes="(max-width: 720px) 112px, 235px" />
      <span className="swarm-anchor swarm-globe" ref={anchor} aria-hidden="true" />
    </div>
  );
}
