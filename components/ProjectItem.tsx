import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { projectCoverSrc } from "@/data/projects";
import Icon from "./Icons";
import { buildAreas } from "@/data/buildAreas";

// Accent per build area, matching the generated cover art.
const AREA_STYLE: Record<string, string> = {
  web: "border-[#6ab7ff]/30 text-[#6ab7ff]",
  apps: "border-[#5ee2a0]/30 text-[#5ee2a0]",
  tools: "border-[#ffb457]/30 text-[#ffb457]",
  experiments: "border-[#c792ff]/30 text-[#c792ff]",
};

export default function ProjectItem({
  project,
  flip = false,
}: {
  project: Project;
  flip?: boolean;
}) {
  const { live, repo } = project.links ?? {};
  const area = buildAreas.find((a) => a.projects.includes(project.slug));

  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-white/25 md:flex-row ${
        flip ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="overflow-hidden bg-black md:w-[46%]">
        <Image
          src={projectCoverSrc(project)}
          alt=""
          width={1200}
          height={630}
          sizes="(min-width: 768px) 46vw, 100vw"
          className="aspect-[1200/630] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative flex flex-1 flex-col p-6 md:p-8">
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[120px] font-bold leading-none text-white/[0.04]"
        >
          {project.number}
        </span>

        <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-[12px] text-muted tabular-nums">
            {project.number}
          </span>
          {area && (
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                AREA_STYLE[area.slug] ?? "border-line text-muted"
              }`}
            >
              {area.label}
            </span>
          )}
          {project.featured && (
            <span className="text-[12px] font-medium text-accent">Featured</span>
          )}
        </div>

        <h3 className="mt-2 font-display text-[19px] font-semibold text-ink md:text-[22px]">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          {project.tagline}
        </p>
        <p className="mt-3 text-[13px] text-muted/80">
          {project.stack.join(" · ")}
        </p>

        {(live || repo) && (
          <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] text-accent transition-colors duration-200 hover:text-accent-hover"
              >
                <Icon name="external" className="h-3 w-3" /> Live demo
              </a>
            )}
            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] text-accent transition-colors duration-200 hover:text-accent-hover"
              >
                <Icon name="github" className="h-[14px] w-[14px]" /> Repository
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
