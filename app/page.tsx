import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectList from "@/components/ProjectList";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import WhatIBuild from "@/components/WhatIBuild";
import GithubCTA from "@/components/GithubCTA";
import Contact from "@/components/Contact";
import MobileCta from "@/components/MobileCta";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhatIBuild />
      <ProjectList />
      <Experience />
      <Certificates />
      <GithubCTA />
      <Contact />
      <MobileCta />
    </>
  );
}
