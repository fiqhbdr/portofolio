import Icon from "./Icons";
import Reveal from "./Reveal";

export default function GithubCTA() {
  return (
    <section className="content-wrap py-16 md:py-24">
      <Reveal>
        <a
          href="https://github.com/fiqihbadrian"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-4 rounded-xl border border-line bg-surface px-8 py-10 transition-colors duration-200 hover:border-white/25 md:flex-row md:items-center md:justify-between md:px-12 md:py-12"
        >
          <p className="max-w-[24ch] text-[20px] leading-snug tracking-[-0.02em] text-ink md:text-[26px]">
            More experiments, code, and projects.
          </p>
          <span className="flex items-center gap-2 text-[15px] font-medium text-accent">
            <Icon name="github" className="h-[17px] w-[17px]" /> View GitHub
            <span
              aria-hidden
              className="transition-transform duration-250 group-hover:translate-x-1"
            >
              ↗
            </span>
          </span>
        </a>
      </Reveal>
    </section>
  );
}
