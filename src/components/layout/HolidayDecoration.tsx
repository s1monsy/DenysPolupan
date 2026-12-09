"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useMotionValue, useMotionValueEvent, useSpring } from "framer-motion";

const decorations = ["hat", "antlers", "tree"] as const;
type Decoration = (typeof decorations)[number];
const kyivMonth = new Intl.DateTimeFormat("en", { month: "numeric", timeZone: "Europe/Kyiv" });
let pageDecoration: Decoration | undefined;

function getDecoration() {
  const month = Number(kyivMonth.format(Date.now()));
  if (month > 2 && month < 12) return undefined;

  pageDecoration ??= decorations[Math.floor(Math.random() * decorations.length)];
  return pageDecoration;
}

function subscribeToSeason(notify: () => void) {
  const interval = window.setInterval(notify, 60_000);
  document.addEventListener("visibilitychange", notify);
  return () => {
    window.clearInterval(interval);
    document.removeEventListener("visibilitychange", notify);
  };
}

const serverDecoration = () => undefined;

export function HolidayDecoration() {
  const decoration = useSyncExternalStore(subscribeToSeason, getDecoration, serverDecoration);
  const ornament = useRef<HTMLSpanElement>(null);
  const progress = useMotionValue(0);
  const flight = useSpring(progress, { stiffness: 230, damping: 30 });
  const paint = useRef<(value: number) => void>(null);
  useMotionValueEvent(flight, "change", (value) => paint.current?.(value));

  useEffect(() => {
    const element = ornament.current;
    const portrait = document.querySelector<HTMLElement>("[data-holiday-portrait]");
    const dock = document.querySelector<HTMLElement>("[data-holiday-dock]");
    if (!element || !portrait || !dock) return;
    const hero = portrait.closest(".hero");
    if (!hero) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = (value: number) => {
      const from = portrait.getBoundingClientRect();
      const to = dock.getBoundingClientRect();
      const position = Math.max(0, Math.min(1, value));
      const arc = Math.sin(position * Math.PI);
      const scale = Math.min(1.03, Math.max(0.4, from.width / 330));
      const x = from.left + from.width / 2;
      const transform = getComputedStyle(portrait).transform;
      const entranceOffset = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      const y = from.top - entranceOffset - 36 * scale - 6;
      const dockX = to.right + 13;
      const dockY = to.top + to.height * 0.42;
      element.style.setProperty("--holiday-x", `${x + (dockX - x) * position}px`);
      element.style.setProperty("--holiday-y", `${y + (dockY - y) * position - arc * 36}px`);
      element.style.setProperty("--holiday-scale", String(scale + (0.31 - scale) * position));
      element.style.setProperty("--holiday-angle", `${arc * -22}deg`);
      const state = position >= 0.995 ? "header" : position <= 0.005 ? "portrait" : "flight";
      if (element.dataset.position !== state) element.dataset.position = state;
    };

    const update = (immediate = false) => {
      frame = 0;
      const header = dock.closest(".site-header");
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const heroTop = hero.getBoundingClientRect().top;
      const distance = Math.min(260, Math.max(130, hero.clientHeight * 0.36));
      const value = Math.max(0, Math.min(1, (headerBottom - heroTop - 32) / distance));
      const next = reduced.matches ? Number(value >= 0.5) : value;
      progress.set(next);
      if (reduced.matches || immediate) flight.jump(next);
      draw(flight.get());
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(() => update());
    }

    paint.current = draw;
    const observer = new ResizeObserver(schedule);
    observer.observe(portrait);
    observer.observe(dock);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    update(true);

    return () => {
      paint.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [decoration, flight, progress]);

  if (!decoration) return null;

  return (
    <span ref={ornament} className="holiday-decoration" data-decoration={decoration} aria-hidden="true">
      {decoration === "hat" ? (
        <svg viewBox="0 0 100 100" fill="none">
          <path d="M20 64C22 43 31 22 53 18c15-3 29 6 33 19-8-3-16-3-21 3l9 20-54 4Z" fill="#e14349" stroke="#95253b" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M27 62c11-9 32-13 47-9l4 13c-18-3-35 0-52 9l-3-8a5 5 0 0 1 4-5Z" fill="#fff9eb" stroke="#d8d7ed" strokeWidth="2" />
          <circle cx="87" cy="39" r="8" fill="#fff9eb" stroke="#d8d7ed" strokeWidth="2" />
        </svg>
      ) : decoration === "antlers" ? (
        <svg viewBox="0 0 100 100" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <defs><path id="holiday-antlers" d="M39 69C33 60 31 53 30 44c-1-8-2-14-6-21m7 27C20 48 12 40 11 29m14 18c-1-6 0-12 3-17m33 39c6-9 8-16 9-25 1-8 2-14 6-21m-7 27c11-2 19-10 20-21M75 47c1-6 0-12-3-17" /></defs>
          <use href="#holiday-antlers" stroke="#513034" strokeWidth="8" />
          <use href="#holiday-antlers" stroke="#e3a46a" strokeWidth="4.5" />
          <path d="M37 69q13-10 26 0" stroke="#9c553e" strokeWidth="5" />
        </svg>
      ) : (
        <svg viewBox="0 0 100 100" fill="none" strokeLinejoin="round">
          <rect x="45" y="69" width="10" height="15" rx="2" fill="#ae673c" stroke="#754634" strokeWidth="2" />
          <path d="M50 22 34 46h7L26 64h10L23 77h54L64 64h10L59 46h7L50 22Z" fill="#237457" stroke="#124d47" strokeWidth="2.5" />
          <path d="M50 12l2.3 5 5.5.7-4 3.9.9 5.5-4.7-2.6-4.9 2.6 1-5.5-4-3.9 5.5-.7L50 12Z" fill="#f7d477" stroke="#bb8748" strokeWidth="1.5" />
          <circle cx="47" cy="44" r="3" fill="#f7d477" />
          <circle cx="60" cy="57" r="3.5" fill="#f4a2aa" />
          <circle cx="41" cy="65" r="3" fill="#b9ddf7" />
          <circle cx="55" cy="70" r="3" fill="#f7d477" />
        </svg>
      )}
    </span>
  );
}
