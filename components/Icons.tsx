import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faAward,
  faBriefcase,
  faCircleCheck,
  faFlask,
  faClock,
  faEnvelope,
  faGlobe,
  faFolderOpen,
  faLayerGroup,
  faScrewdriverWrench,
  faLocationDot,
  faMobileScreen,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

const ICONS = {
  about: faUser,
  projects: faFolderOpen,
  experience: faBriefcase,
  certificates: faAward,
  build: faLayerGroup,
  mail: faEnvelope,
  status: faCircleCheck,
  clock: faClock,
  pin: faLocationDot,
  github: faGithub,
  linkedin: faLinkedin,
  instagram: faInstagram,
  external: faArrowUpRightFromSquare,
  web: faGlobe,
  apps: faMobileScreen,
  tools: faScrewdriverWrench,
  experiments: faFlask,
} satisfies Record<string, IconDefinition>;

type IconName = keyof typeof ICONS;

export default function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return <FontAwesomeIcon icon={ICONS[name]} className={className} />;
}

export type { IconName };
