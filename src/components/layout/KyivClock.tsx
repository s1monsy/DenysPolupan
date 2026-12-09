"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Kyiv",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

function readTime() {
  return formatter.format(Date.now());
}

function readServerTime() {
  return null;
}

export function KyivClock() {
  const time = useSyncExternalStore(subscribe, readTime, readServerTime);

  return <time aria-labelledby="footer-clock-label" dateTime={time ?? undefined}>{time ?? "–:–"}</time>;
}
