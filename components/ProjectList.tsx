import { projects } from "@/data/projects";
import ProjectFilter from "./ProjectFilter";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icons";

export default function ProjectList() {
  return (
    <section id="work" className="content-wrap py-16 md:py-36">
      <Reveal>
        <SectionHeading
          action={
            <a
              href="https://github.com/fiqihbadrian?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1 text-[14px] text-accent transition-colors duration-200 hover:text-accent-hover"
            >
              <Icon name="github" className="h-[15px] w-[15px]" /> See all on GitHub
            </a>
          }
          icon="projects"
        >
          Projects
        </SectionHeading>
      </Reveal>

      <ProjectFilter projects={projects} />
    </section>
  );
}
