import { experiences } from "@/data/experience";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section className="content-wrap py-16 md:py-36">
      <Reveal>
        <SectionHeading icon="experience">Experience</SectionHeading>
      </Reveal>

      <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
        {experiences.map((item, i) => (
          <Reveal key={item.slug} delay={i * 60}>
            <div className="grid gap-3 border-b border-line px-6 py-8 transition-colors duration-200 last:border-b-0 hover:bg-surface-hover md:grid-cols-[110px_1fr] md:gap-8 md:px-8 md:py-9">
              <span className="text-[13px] text-muted tabular-nums">
                {item.period}
              </span>

              <div className="min-w-0">
                <h3 className="font-display text-[19px] font-semibold text-ink md:text-[21px]">
                  {item.role}
                </h3>
                <p className="mt-1 text-[15px] text-accent">
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent-hover"
                    >
                      {item.company}
                    </a>
                  ) : (
                    item.company
                  )}
                </p>
                <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted">
                  {item.description}
                </p>
                <p className="mt-3 text-[13px] text-muted/80">
                  {item.stack.join(" · ")}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
