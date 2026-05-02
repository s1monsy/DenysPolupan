import Image from "next/image";
import type { Project } from "@/lib/types/project";
import { ArrowUpRightIcon } from "@/components/ui/icons";

interface ProjectCardProps {
  project: Project;
  githubLabel: string;
  liveLabel: string;
}

export function ProjectCard({ project, githubLabel, liveLabel }: ProjectCardProps) {
  return (
    <div className="flex flex-col bg-bg border border-border rounded-lg gap-5 transition-transform duration-200 hover:scale-[1.02] hover:border-accent">
      <div className="flex items-center gap-1.5 px-4 pt-4">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex-1 h-5 bg-border/50 rounded-sm" />
      </div>
      <div className="relative aspect-video bg-accent/10 mx-[5px] rounded-sm overflow-hidden">
        {project.imageUrl && (
          <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
        )}
      </div>
      <div className="flex flex-col gap-3 lg:gap-4 p-4 lg:p-8">
        <div className="flex items-start sm:items-center justify-between">
          <h3 className="font-medium text-xl lg:text-2xl -tracking-tighter leading-tight lg:leading-10">
            {project.title}
          </h3>
          <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-[10px]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                className="flex items-center justify-center border border-border rounded-sm px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-[12px] text-fg-muted hover:text-accent hover:border-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                {githubLabel}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="bg-accent gap-1 flex items-center justify-center rounded-sm px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-[12px] text-white hover:-translate-y-1 transition-transform duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                {liveLabel}
                <ArrowUpRightIcon size={12} />
              </a>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-fg-muted leading-6">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="text-xs text-accent px-2 py-1 bg-accent-light rounded-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
