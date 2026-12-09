"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { globeCenter, globeMarker, globeSize, projectGlobe } from "@/lib/swarm/globe";
import { useSwarmAnchor } from "@/components/ui/swarm/SwarmProvider";
import { countryLocation, type CountryCode } from "@/lib/locations";
import { CountryFlag } from "./CountryFlag";

interface LocationGlobeProps {
  label: string;
  homeCode: CountryCode;
  visitorCode?: CountryCode;
}

export function LocationGlobe({ label, homeCode, visitorCode }: LocationGlobeProps) {
  const [mask, setMask] = useState<ImageData>();
  const [rotation, setRotation] = useState({ yaw: 0, pitch: 0 });
  const drag = useRef<{ x: number; y: number; id: number }>(null);
  const fallback = useRef<HTMLCanvasElement>(null);
  const origin = useMemo(() => globeCenter(countryLocation(homeCode), visitorCode ? countryLocation(visitorCode) : undefined), [homeCode, visitorCode]);
  const center = useMemo(() => ({ lat: origin.lat + rotation.pitch, lon: origin.lon + rotation.yaw }), [origin, rotation]);
  const points = useMemo(() => mask ? projectGlobe(mask, center) : [], [mask, center]);
  const { anchor, enabled } = useSwarmAnchor("globe", globeSize, globeSize, points);
  const hasProjection = Boolean(mask);
  const markers = [
    { code: homeCode, kind: "owner" },
    ...(visitorCode ? [{ code: visitorCode, kind: "visitor" }] : []),
  ];

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    if (enabled || !hasProjection) return;
    const context = fallback.current?.getContext("2d");
    if (!context) return;
    context.setTransform(2, 0, 0, 2, 0, 0);
    context.clearRect(0, 0, globeSize, globeSize);
    for (const point of points) {
      context.fillStyle = point.color;
      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fill();
    }
  }, [enabled, hasProjection, points]);

  function rotate(x: number, y: number) {
    setRotation(({ yaw, pitch }) => ({
      yaw: (yaw + x) % 360,
      pitch: Math.min(84, Math.max(-84, origin.lat + pitch + y)) - origin.lat,
    }));
  }

  return (
    <div
      className="about-globe"
      data-rotatable={hasProjection}
      role="group"
      aria-label={label}
      tabIndex={hasProjection ? 0 : undefined}
      onKeyDown={(event) => {
        if (!hasProjection || !event.key.startsWith("Arrow")) return;
        event.preventDefault();
        rotate(event.key === "ArrowLeft" ? -12 : event.key === "ArrowRight" ? 12 : 0,
          event.key === "ArrowUp" ? 12 : event.key === "ArrowDown" ? -12 : 0);
      }}
      onPointerDown={(event) => {
        if (!hasProjection || event.button !== 0 || drag.current) return;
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
      {enabled || !hasProjection ? (
        <Image className="swarm-fallback" src="/images/location-globe.png" alt="" width={480} height={480} sizes="(max-width: 720px) 112px, 235px" />
      ) : (
        <canvas ref={fallback} className="about-globe-static" width={globeSize * 2} height={globeSize * 2} aria-hidden="true" />
      )}
      <span className="swarm-anchor swarm-globe" ref={anchor} aria-hidden="true" />
      {hasProjection && (
        <svg className="about-globe-markers" viewBox={`0 0 ${globeSize} ${globeSize}`} aria-hidden="true">
          {markers.map(({ code, kind }) => {
            const marker = globeMarker(center, countryLocation(code));
            if (!marker) return null;
            return (
              <g key={code} data-location={kind} data-country={code}>
                <circle cx={marker.x} cy={marker.y} r={12} />
                <CountryFlag code={code} x={marker.x - 9} y={marker.y - 6} />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
