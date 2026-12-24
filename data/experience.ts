export type Experience = {
  slug: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  description: string;
  stack: string[];
};

// Work history, most recent first.
export const experiences: Experience[] = [
  {
    slug: "lakon-online",
    role: "Full Stack Developer",
    company: "Lakon.online",
    companyUrl: "https://lakon.online",
    period: "2025",
    description:
      "Built a film streaming platform end to end: a Laravel API with Sanctum auth and database-backed queues, and a Next.js frontend with HLS playback. Ran the API myself on a VPS — nginx in front of a php-fpm pool, Cloudflare Tunnel for HTTPS, Supabase PostgreSQL, Cloudflare R2 for media, Cloudflare Stream for video, plus systemd units and a watchdog for the tunnel.",
    stack: [
      "Laravel",
      "PHP",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sanctum",
      "PostgreSQL",
      "Supabase",
      "Cloudflare R2",
      "Cloudflare Stream",
      "Cloudflare Tunnel",
      "Nginx",
      "PHP-FPM",
      "hls.js",
    ],
  },
  {
    slug: "gendaga",
    role: "Full Stack Developer",
    company: "Gendaga.com",
    companyUrl: "https://gendaga.com",
    period: "2026",
    description:
      "Built and maintained a news and education portal end to end, covering the PostgreSQL schema, the API layer, the admin content workflow, and the public frontend.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Cloudflare R2",
      "Tailwind CSS",
      "Tiptap",
      "Gemini API",
    ],
  },
];
