"use client";

import { useState } from "react";
import type { Project } from "@/lib/types/project";
import { ProjectCard } from "./ProjectCard";
import { ShowMoreButton } from "@/components/ui/ShowMoreButton";

const INITIAL_COUNT = 4;

interface ProjectsGridProps {
  projects: Project[];
  githubLabel: string;
  liveLabel: string;
  showMoreLabel: string;
  showLessLabel: string;
}

export function ProjectsGrid({
  projects,
  githubLabel,
  liveLabel,
  showMoreLabel,
  showLessLabel,
}: ProjectsGridProps) {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? projects : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;

  return (
    <div className="flex flex-col gap-8 lg:gap-[50px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visible.map((project, i) => (
          <div
            key={project.id}
            id={project.id}
            className={`scroll-mt-24 ${visible.length % 2 !== 0 && i === visible.length - 1 ? "lg:col-span-2 lg:w-1/2 lg:mx-auto" : ""}`}
          >
            <ProjectCard
              project={project}
              githubLabel={githubLabel}
              liveLabel={liveLabel}
            />
          </div>
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center">
          <ShowMoreButton
            expanded={expanded}
            onToggle={() => setExpanded(!expanded)}
            showMoreLabel={showMoreLabel}
            showLessLabel={showLessLabel}
          />
        </div>
      )}
    </div>
  );
}
