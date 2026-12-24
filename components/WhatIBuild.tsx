import { buildAreas } from "@/data/buildAreas";
import Icon, { type IconName } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const AREA_ICON: Record<string, IconName> = {
  web: "web",
  apps: "apps",
  tools: "tools",
  experiments: "experiments",
};

// Generic capabilities, not project names: this section is about what kind of
// work I can take on, the project list below is where specifics live.
const CAPABILITIES: Record<string, string[]> = {
  web: ["Web apps", "Real-time", "AI integration", "Admin dashboards"],
  apps: ["Cross-platform", "Interactive UI", "Offline-friendly"],
  tools: ["Desktop apps", "Plugins", "Automation"],
  experiments: ["AI & data", "Prototypes", "Small games"],
};

export default function WhatIBuild() {
  return (
    <section className="content-wrap py-16 md:py-36">
      <Reveal>
        <SectionHeading icon="build">What I build</SectionHeading>
        <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-muted md:text-[18px]">
          I work across the stack — from database and API to the interface
          people actually use. Whatever the idea needs, I can build it.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {buildAreas.map((area, i) => (
          <Reveal key={area.title} delay={i * 60} className="h-full">
            <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-white/25 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-accent">
                  <Icon
                    name={AREA_ICON[area.slug] ?? "build"}
                    className="h-[17px] w-[17px]"
                  />
                </span>
                <h3 className="font-display text-[18px] font-semibold text-ink md:text-[20px]">
                  {area.title}
                </h3>
              </div>

              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-muted">
                {area.summary}
              </p>

              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {(CAPABILITIES[area.slug] ?? []).map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-[12px] text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
