"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { registerSwarm, startSharedSwarm, type SwarmKind, type SwarmPoint, type SwarmRegions } from "@/lib/swarm/engine";

const SwarmContext = createContext<SwarmRegions | null>(null);
const preference = "(prefers-reduced-motion: no-preference)";

function subscribe(notify: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function canAnimate() {
  return window.matchMedia(preference).matches;
}

const neverAnimate = () => false;

export function SwarmProvider({ children }: { children: ReactNode }) {
  const motionAllowed = useSyncExternalStore(subscribe, canAnimate, neverAnimate);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [regions] = useState<SwarmRegions>(() => new Map());

  useEffect(() => {
    const surface = canvas.current;
    if (!motionAllowed || !surface) return;
    return startSharedSwarm(surface, regions);
  }, [motionAllowed, regions]);

  return (
    <MotionConfig reducedMotion="user">
      <SwarmContext.Provider value={motionAllowed ? regions : null}>
        {motionAllowed && <canvas className="shared-swarm" ref={canvas} aria-hidden="true" />}
        {children}
      </SwarmContext.Provider>
    </MotionConfig>
  );
}

export function useSwarmAnchor(kind: SwarmKind, width: number, height: number, points: SwarmPoint[]) {
  const regions = useContext(SwarmContext);
  const anchor = useRef<HTMLSpanElement>(null);
  const registration = useRef<ReturnType<typeof registerSwarm> | null>(null);

  useEffect(() => {
    const element = anchor.current;
    if (!regions || !element) return;
    const region = registerSwarm(regions, element, width, height, kind);
    registration.current = region;
    return () => {
      registration.current = null;
      element.removeAttribute("data-swarm-ready");
      region.destroy();
    };
  }, [regions, kind, width, height]);

  useEffect(() => {
    registration.current?.setTargets(points);
    anchor.current?.toggleAttribute("data-swarm-ready", Boolean(regions && points.length));
  }, [regions, points, width, height, kind]);

  return { anchor, enabled: Boolean(regions) };
}
