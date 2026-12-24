import Link from "next/link";
import FlickerWord from "./FlickerWord";
import Contributions from "./Contributions";
import HeroStage from "./HeroStage";
import SocialIcons from "./SocialIcons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="content-wrap relative isolate pt-10 pb-20 md:pt-14 md:pb-28"
    >

      {/*
        Column-reverse so the avatar leads on narrow screens, where a photo
        above the headline reads better than a photo squeezed to the side.
        The two-column split only starts at lg, where there is room for the
        headline at its full size next to the avatar.
      */}
      <div className="flex flex-col-reverse gap-10 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
        <div className="min-w-0 lg:max-w-[30rem]">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-muted">
            <span
              aria-hidden
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
            />
            Open to any project
          </span>

          <h1 className="max-w-[24ch] text-[32px] leading-[1.12] font-semibold text-ink md:text-[48px] lg:text-[54px]">
            Hi, I&apos;m Fiqih&nbsp;Badrian.
            <br />
            I build{" "}
            <FlickerWord text="useful software" />.
          </h1>

          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-muted md:text-[18px]">
            From web apps and cross-platform mobile to desktop tools and AI
            experiments — whatever the project needs, I&apos;m ready to pick it
            up and ship it properly.
          </p>

          {/*
            The social list is a single flex item, so when the row runs out of
            width it wraps as one block instead of dropping icons one by one.
          */}
          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-[10px] bg-accent px-5 py-3 text-[14px] font-semibold text-bg transition-colors duration-250 hover:bg-accent-hover"
            >
              Start a project
              <span
                aria-hidden
                className="inline-block animate-arrow-x"
              >
                →
              </span>
            </a>

            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface px-5 py-3 text-[14px] font-medium text-ink transition-colors duration-250 hover:bg-surface-hover hover:border-accent/40"
            >
              View my work
              <span
                aria-hidden
                className="inline-block animate-arrow-x text-accent"
              >
                →
              </span>
            </Link>

            <SocialIcons />
          </div>
        </div>

        <div className="flex justify-center lg:justify-end lg:pr-6">
          <HeroStage />
        </div>
      </div>

      <Contributions />
    </section>
  );
}
