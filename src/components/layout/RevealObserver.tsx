"use client";
import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -20px 0px" },
    );

    const observe = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.visible)").forEach((el) => {
        observer.observe(el);
      });
    };

    observe();
    // Re-run after paint in case SSR content isn't ready yet
    const id = setTimeout(observe, 100);

    return () => {
      clearTimeout(id);
      observer.disconnect();
    };
  }, []);

  return null;
}
