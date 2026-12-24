// The range behind the project list, grouped by where the software runs.
// Slugs point at entries in data/projects.ts, and every project appears in
// exactly one area, so this section can never drift from the list above it.
//
// The project list reuses these groups as its filters, so the two sections
// cannot end up describing the same work in two different ways. `slug` is the
// filter value, `label` the short form that fits on a chip, and `title` the
// heading this section prints.
export type BuildArea = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  projects: string[];
};

export const buildAreas: BuildArea[] = [
  {
    slug: "web",
    title: "Web applications",
    label: "Web",
    summary:
      "Browser apps with their own logic — interactive tools, real-time features, and AI-powered workflows.",
    projects: ["soalin-quiz", "azxchat", "live-coding-lab"],
  },
  {
    slug: "apps",
    title: "Mobile apps",
    label: "Apps",
    summary:
      "Cross-platform mobile apps for Android and iOS, from interactive UI to state-heavy tools.",
    projects: ["flutter-rubik3d"],
  },
  {
    slug: "tools",
    title: "Desktop and plugin tools",
    label: "Tools",
    summary:
      "Software that runs on the machine — desktop apps, editor plugins, and automation scripts.",
    projects: ["markdown-viewer", "fast-bian"],
  },
  {
    slug: "experiments",
    title: "Experiments",
    label: "Experiments",
    summary:
      "Smaller builds to test one idea — AI experiments, data tooling, and prototypes.",
    projects: ["ai-content-forensics", "python-game-loncat"],
  },
];
