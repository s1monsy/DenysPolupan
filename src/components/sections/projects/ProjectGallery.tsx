"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/types/project";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const filters = ["all", "commercial", "pet"] as const;
type Filter = (typeof filters)[number];

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48, scale: 0.97 }),
  present: { opacity: 1, x: 0, scale: 1 },
  leave: (direction: number) => ({ opacity: 0, x: direction * -30, scale: 1.03 }),
};

interface ProjectGalleryProps {
  projects: Project[];
}

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string>();
  const [pendingAnchor, setPendingAnchor] = useState<string>();
  const [direction, setDirection] = useState(1);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const visible = useMemo(() => projects.filter((project) => filter === "all" || project.category === filter), [projects, filter]);

  useEffect(() => {
    function selectFromHash() {
      const id = window.location.hash.slice(1);
      if (!projects.some((project) => project.id === id)) return;

      setSelectedId(id);
      if (!document.getElementById(id)) {
        setFilter("all");
        setPendingAnchor(id);
      }
    }

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [projects]);

  useEffect(() => {
    if (!pendingAnchor) return;
    document.getElementById(pendingAnchor)?.scrollIntoView();
    const frame = requestAnimationFrame(() => setPendingAnchor(undefined));
    return () => cancelAnimationFrame(frame);
  }, [pendingAnchor]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)");
    if (!visible.length) return;
    const headings = visible.map((project) => document.getElementById(project.id)?.querySelector("h3"));
    let previous = 0;
    let frame = 0;

    function sync() {
      frame = 0;
      const index = Math.max(0, headings.findLastIndex((heading) => heading && heading.getBoundingClientRect().top <= 145));
      if (index === previous || !desktop.matches) return;
      setDirection(index > previous ? 1 : -1);
      setSelectedId(visible[index].id);
      previous = index;
    }

    function schedule() {
      if (desktop.matches && !frame) frame = requestAnimationFrame(sync);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    desktop.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      desktop.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [visible]);

  const selected = visible.find((project) => project.id === selectedId) ?? visible[0];
  if (!selected) return null;
  const position = visible.indexOf(selected);

  function selectAdjacent(step: number) {
    const next = visible[(position + step + visible.length) % visible.length];
    setDirection(step);
    setSelectedId(next.id);
  }

  function selectFilter(value: string) {
    const next = filters.find((item) => item === value);
    if (!next) return;
    const linkedProject = projects.find((project) => `#${project.id}` === window.location.hash);
    if (linkedProject && next !== "all" && linkedProject.category !== next) {
      window.history.replaceState(null, "", "#projects");
    }
    setFilter(next);
  }

  return (
    <>
      <ToggleGroup type="single" value={filter} onValueChange={selectFilter} className="projects-filter" aria-label={t("filter")}>
        {filters.filter((value) => value === "all" || projects.some((project) => project.category === value)).map((value) => (
          <ToggleGroupItem key={value} value={value}>
            {value === filter && <motion.span className="projects-filter-indicator" layoutId="studio-project-filter" aria-hidden="true" />}
            {t(value)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="projects-grid">
        <aside className="projects-stage" aria-label={t("gallery")}>
          {selected.imageUrl && (
            <div
              className="projects-preview"
              onPointerDown={(event) => {
                if (event.pointerType === "touch") swipe.current = { x: event.clientX, y: event.clientY };
              }}
              onPointerCancel={() => { swipe.current = null; }}
              onPointerUp={(event) => {
                const start = swipe.current;
                swipe.current = null;
                if (!start) return;
                const x = event.clientX - start.x;
                const y = event.clientY - start.y;
                if (Math.abs(x) >= 55 && Math.abs(x) > Math.abs(y)) selectAdjacent(x < 0 ? 1 : -1);
              }}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={selected.id}
                  className="projects-picture"
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="present"
                  exit="leave"
                  transition={{ duration: 0.36, ease: [0.2, 0.75, 0.25, 1] }}
                >
                  <Image src={selected.imageUrl} alt={selected.title} fill sizes="(max-width: 899px) 100vw, 60vw" />
                </motion.div>
              </AnimatePresence>
            </div>
          )}
          <div className="projects-caption">
            <strong aria-live="polite">{selected.title}</strong>
            <a href={`#${selected.id}`}>{t("read")}</a>
          </div>
          <ToggleGroup type="single" value={selected.id} className="projects-thumbnails" aria-label={t("gallery")}
            onValueChange={(id) => {
              if (!id) return;
              setDirection(visible.findIndex((project) => project.id === id) >= position ? 1 : -1);
              setSelectedId(id);
            }}>
            {visible.map((project) => (
              <ToggleGroupItem key={project.id} value={project.id}>
                {project.imageUrl && (
                  <span className="projects-thumbnail">
                    <Image src={project.imageUrl} alt="" fill sizes="(max-width: 899px) 33vw, 20vw" />
                  </span>
                )}
                <span>{project.title}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </aside>
        <div>
          {visible.map((project) => (
            <Card key={project.id} asChild className="projects-card"><article id={project.id}>
              <h3>{project.title}</h3>
              <p>{t(`items.${project.id}.description`)}</p>
              <div className="projects-links">
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">{t("github")}</a>}
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">{t("live")}</a>}
              </div>
              <details className="projects-details">
                <summary>{t("stack")}</summary>
                <ul>
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </details>
            </article></Card>
          ))}
        </div>
      </div>
    </>
  );
}
