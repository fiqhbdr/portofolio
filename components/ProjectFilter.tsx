"use client";

import { useState } from "react";
import { buildAreas } from "@/data/buildAreas";
import type { Project } from "@/data/projects";
import ProjectItem from "./ProjectItem";
import Reveal from "./Reveal";

const ALL = "all";

const areaOfProject = new Map<string, string>();
for (const area of buildAreas) {
  for (const slug of area.projects) areaOfProject.set(slug, area.slug);
}

const FILTERS = [
  { slug: ALL, label: "All" },
  ...buildAreas.map((area) => ({ slug: area.slug, label: area.label })),
];

export default function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(ALL);

  const shown =
    active === ALL
      ? projects
      : projects.filter((project) => areaOfProject.get(project.slug) === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="mt-10 inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1"
      >
        {FILTERS.map((filter) => {
          const selected = filter.slug === active;

          return (
            <button
              key={filter.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(filter.slug)}
              className={`inline-flex min-h-10 items-center rounded-full px-4 text-[13px] font-medium transition-colors duration-200 md:min-h-0 md:py-2 ${
                selected ? "bg-surface-hover text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {shown.length} of {projects.length} projects shown
      </p>

      <div className="mt-10 flex flex-col gap-5">
        {shown.map((project, i) => (
          /* Sticky stack: each card pins a bit lower than the one before, so
             the next card slides over the previous instead of pushing it. */
          <div
            key={project.slug}
            className="md:sticky"
            style={{ top: `calc(5.5rem + ${i * 14}px)` }}
          >
            <Reveal delay={i * 60}>
              <ProjectItem project={project} flip={i % 2 === 1} />
            </Reveal>
          </div>
        ))}

        {shown.length === 0 && (
          <p className="text-[15px] text-muted">Nothing in this group yet.</p>
        )}
      </div>
    </>
  );
}
