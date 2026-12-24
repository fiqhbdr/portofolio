import Icon, { type IconName } from "./Icons";

const LINKS: { label: string; href: string; icon: IconName }[] = [
  { label: "GitHub", href: "https://github.com/fiqihbadrian", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fiqih-badrian-27b73b286",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/bian_bd",
    icon: "instagram",
  },
];

export default function SocialIcons() {
  return (
    <ul className="flex items-center gap-1">
      {LINKS.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors duration-250 hover:bg-surface hover:text-ink focus-visible:rounded-full"
          >
            <Icon name={icon} className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
