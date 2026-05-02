"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".reveal.visible").forEach((el) => {
      el.classList.remove("visible");
    });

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
    const id = setTimeout(observe, 100);

    return () => {
      clearTimeout(id);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
