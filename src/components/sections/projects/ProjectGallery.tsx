"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/types/project";

const filters = ["all", "commercial", "pet"] as const;
type Filter = (typeof filters)[number];

interface ProjectGalleryProps {
  projects: Project[];
}

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string>();
  const [pendingAnchor, setPendingAnchor] = useState<string>();
  const swipe = useRef<{ x: number; y: number } | null>(null);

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

  const visible = projects.filter((project) => filter === "all" || project.category === filter);
  const selected = visible.find((project) => project.id === selectedId) ?? visible[0];
  if (!selected) return null;
  const position = visible.indexOf(selected);

  function selectAdjacent(direction: number) {
    const next = visible[(position + direction + visible.length) % visible.length];
    setSelectedId(next.id);
  }

  return (
    <>
      <div className="projects-filter" role="group" aria-label={t("filter")}>
        {filters.filter((value) => value === "all" || projects.some((project) => project.category === value)).map((value) => (
          <button key={value} type="button" aria-pressed={value === filter} onClick={() => {
            const linkedProject = projects.find((project) => `#${project.id}` === window.location.hash);
            if (linkedProject && value !== "all" && linkedProject.category !== value) {
              window.history.replaceState(null, "", "#projects");
            }
            setFilter(value);
          }}>
            {t(value)}
          </button>
        ))}
      </div>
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
              <AnimatePresence initial={false}>
                <motion.div
                  key={selected.id}
                  className="projects-picture"
                  initial={{ opacity: 0.5, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.26 }}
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
          <div className="projects-thumbnails" role="group" aria-label={t("gallery")}>
            {visible.map((project) => (
              <button key={project.id} type="button" aria-pressed={project.id === selected.id} onClick={() => setSelectedId(project.id)}>
                {project.imageUrl && (
                  <span className="projects-thumbnail">
                    <Image src={project.imageUrl} alt="" fill sizes="(max-width: 899px) 33vw, 20vw" />
                  </span>
                )}
                <span>{project.title}</span>
              </button>
            ))}
          </div>
        </aside>
        <div>
          {visible.map((project) => (
            <article key={project.id} id={project.id} className="projects-card">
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
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
