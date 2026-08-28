"use client";

import { useState } from "react";
import type { Experience } from "@/lib/types/experience";
import { ExperienceCard } from "./ExperienceCard";
import { ShowMoreButton } from "@/components/ui/ShowMoreButton";

const INITIAL_COUNT = 4;

interface ExperienceGridProps {
  experience: Experience[];
  currentLabel: string;
  showMoreLabel: string;
  showLessLabel: string;
}

export function ExperienceGrid({ experience, currentLabel, showMoreLabel, showLessLabel }: ExperienceGridProps) {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? experience : experience.slice(0, INITIAL_COUNT);
  const hasMore = experience.length > INITIAL_COUNT;

  return (
    <div className="flex flex-col gap-8 lg:gap-[50px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visible.map((item, i) => (
          <div key={item.id} className={visible.length % 2 !== 0 && i === visible.length - 1 ? "h-full lg:col-span-2 lg:w-1/2 lg:mx-auto" : "h-full"}>
            <ExperienceCard experience={item} currentLabel={currentLabel} />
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
