import { certificates } from "@/data/certificates";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certificates() {
  return (
    <section className="content-wrap py-16 md:py-36">
      <Reveal>
        <SectionHeading
          icon="certificates"
          action={
            <a
              href="https://www.linkedin.com/in/fiqih-badrian-27b73b286/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1 text-[14px] text-accent transition-colors duration-200 hover:text-accent-hover"
            >
              <Icon name="linkedin" className="h-[15px] w-[15px]" /> See all on LinkedIn
            </a>
          }
        >
          Certificates
        </SectionHeading>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {certificates.map((cert, i) => (
          <Reveal key={cert.slug} delay={i * 50} className="h-full">
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-start gap-4 rounded-xl border border-line bg-surface p-5 transition-colors duration-200 hover:border-white/25 md:p-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-bg text-accent">
                <Icon name="certificates" className="h-[16px] w-[16px]" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[12px] text-muted">{cert.org}</p>
                  <span className="text-[12px] text-muted tabular-nums">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-[16px] font-semibold leading-snug text-ink md:text-[17px]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-[12px] text-muted/80">
                  {cert.tags.join(" · ")}
                </p>
              </div>

              <span
                aria-hidden
                className="shrink-0 text-[13px] text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
              >
                <Icon name="external" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
