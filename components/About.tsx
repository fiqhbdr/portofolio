import { buildAreas } from "@/data/buildAreas";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import Reveal from "./Reveal";
import ScrollRevealText from "./ScrollRevealText";
import SectionHeading from "./SectionHeading";

const STATS = [
  { value: String(projects.length), label: "Projects shipped" },
  { value: String(buildAreas.length), label: "Focus areas" },
  { value: String(certificates.length), label: "Certificates" },
];

export default function About() {
  return (
    <section id="about" className="content-wrap py-16 md:py-36">
      <Reveal>
        <SectionHeading icon="about">About</SectionHeading>

        <ScrollRevealText
          text="I like turning ideas into useful software."
          className="mt-8 max-w-[26ch] text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink md:text-[30px]"
        />

        <div className="mt-7 max-w-[62ch] space-y-4 text-[16px] leading-relaxed text-muted md:text-[18px]">
          <p>
            I work across web applications, mobile tools, developer utilities,
            and experiments with AI and data. I care about making things
            useful, practical, and actually working.
          </p>
          <p>
            I currently work as a full stack developer at Gendaga.com, building
            a news and education portal from the database up.
          </p>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-8 md:gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="font-display text-[32px] font-semibold tracking-[-0.03em] text-ink md:text-[48px]">
                  {value}
                </span>
                <span className="mt-1 block text-[13px] text-muted md:text-[14px]">
                  {label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
